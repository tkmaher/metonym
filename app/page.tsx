import Image from "next/image";
import styles from "./page.module.css";
import { fetchToday } from "@/lib/actions";
import { Suspense } from "react";

export default async function Home() {
  const todayData = await fetchToday();
  const loaded = todayData ? true : false;
  const error = todayData.error ? true : false;
  if (!loaded) {
    return (
      <div>
        <p>Loading...</p>
      </div>
    );
  } 

  if (error) {
    return (
      <div>
        <p>Error: {todayData.error}</p>
      </div>
    );
  }
  return (
    <Suspense>
      <div>
        <Image src={todayData.data.image_url} alt="Daily Image" width={600} height={400} />
        <div>{todayData.data.image_title}</div>
        <a target="_window" href={todayData.data.image_link}>{todayData.data.image_description}</a>
        {todayData.data.words.map((word: string, index: number) => (
          <div key={index}>
            <p>{word} - Votes: {todayData.data.votes[index]}</p>
          </div>
        ))}
      </div>
    </Suspense>
  );
}
