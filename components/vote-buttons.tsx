"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import WinnerText from "./winner-text";
import Result from "./vote-result";

// The browser must call the Worker directly so it sees the visitor's IP.
const API = "https://metonym-worker.tomaszkkmaher.workers.dev/api/vote";
const ID_KEY = "daily-voter-id";
const CHOICE_KEY = "daily-choice";
export const BAR_SECONDS = 0.8;

type Status = { day: string; voted: boolean; choice?: number; percentages?: number[], totalVotes?: number };

function getVoterId() {
  let id = localStorage.getItem(ID_KEY);
  if (!id) localStorage.setItem(ID_KEY, (id = crypto.randomUUID()));
  return id;
}

export default function VoteButtons({ words }: { words: string[] }) {
  const [status, setStatus] = useState<Status | null>(null);
  const [winningWord, setWinningWord] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const disabled = !status || status.voted || pending;

  function save(next: Status) {
    setStatus(next);
    const maxIndex = next.percentages?.reduce(
      (maxIdx, curr, idx, arr) => (curr > arr[maxIdx] ? idx : maxIdx),
      0
    );
    const target = document.getElementById("choice-header");
    if (target && next.choice) {
      target.innerText = `"${words[next.choice - 1]}"`;
      target.style.scale = "1.2";
      target.style.rotate = "9deg";
    }
    setWinningWord(words[maxIndex ?? 0] ?? null);

    if (next.voted) {
      localStorage.setItem(CHOICE_KEY, JSON.stringify({ day: next.day, choice: next.choice }));
    }
  }

  useEffect(() => {
    fetch(`${API}?voterId=${getVoterId()}`, { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error();
        const next: Status = await res.json();
        // A remembered choice keeps the buttons locked even if the server can't match us.
        const saved = JSON.parse(localStorage.getItem(CHOICE_KEY) ?? "null");
        const restore = !next.voted && saved?.day === next.day;
        save(restore ? { ...next, voted: true, choice: saved.choice } : next);
      })
      .catch(() => setError("Couldn't load voting. Refresh to try again."));
  }, []);

  async function vote(wordNumber: number) {
    if (!status || disabled) return;
    setPending(true);
    setError("");
    try {
      const query = new URLSearchParams({
        wordNumber: String(wordNumber),
        day: status.day,
        voterId: getVoterId(),
      });
      const res = await fetch(`${API}?${query}`, { method: "PUT" });
      const body = await res.json();
      // A 409 for "already voted" still carries the results.
      if (!body.voted) throw new Error(body.error);
      save(body);
    } catch (e) {
      setError((e instanceof Error && e.message) || "Your vote didn't go through. Try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <div className="blue-bg">
        <div className="vote-header">
          Which word best describes this image?
        </div>
        <div className="button-holder">
          {words.map((word, index) => {
            const selected = status?.choice === index + 1;
            const percentage = status?.percentages?.[index];

            return (
              <div className={`vote-container ${disabled ? "disabled" : ""}`} key={word}>
                <div className={`circle-container ${selected ? "selected" : ""}`}>
                  <button
                    type="button"
                    className="vote-button blend"
                    onClick={() => vote(index + 1)}
                    disabled={disabled}
                    aria-pressed={selected}
                  >
                    {`${index + 1}. ${word}`}
                  </button>
                  {(selected || !disabled) && <div className="circle" />}
                </div>
                {percentage !== undefined && <Result value={percentage} />}
              </div>
            );
          })}
          {error && <p role="alert">{error}</p>}
        </div>
        <div className="vote-footer">
            {status?.totalVotes ?
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 0.8 }}>
                {status.totalVotes} vote{status.totalVotes !== 1 && "s"}
              </motion.span>
            : <div className="placeholder">placeholder</div>}
        </div>
      </div>
      { status?.choice && winningWord && (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: "100%" }}
          transition={{ delay: BAR_SECONDS, duration: 0.8, ease: "easeOut" }}
          style={{ overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}
        >
          <div className="win-box" style={{ boxSizing: "border-box", flexShrink: 0 }}>
            <WinnerText player={words[status.choice - 1]} winner={winningWord}/>
          </div>
        </motion.div>
      )}
      
    </>
  );
}