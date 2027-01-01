import { Entry } from "@/lib/types";
import { useEffect, useState } from "react";
import Result from "./vote-result";
import { createPortal } from "react-dom";

// props
export default function ArchiveDetail({ entry, closeSelf, onPrev, onNext }: {
    entry: Entry, closeSelf: () => void, onPrev?: () => void, onNext?: () => void
  }) {
    // replaces isLoaded
    const [shown, setShown] = useState<Entry | null>(null);
  
    // replaces the image-loading effect
    useEffect(() => {
      const img = new Image();
      img.onload = img.onerror = () => setShown(entry);
      img.src = entry.image_url;
      return () => { img.onload = img.onerror = null; };
    }, [entry]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
          if (event.key === 'Escape') {
            closeSelf();
          }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => {
          window.removeEventListener('keydown', handleKeyDown);
        };
    }, [closeSelf]);

  
    if (!shown) return null;
    const totalVotes = shown.votes.reduce((sum, v) => sum + Number(v), 0);

    if (!shown) return null;
    
    return createPortal(
        <div className="archive-detail">
            <div className="archive-bg" onClick={closeSelf}/>
            <div className="archive-modal">
                <div className="archive-date-sidebar">
                    <div className="archive-nav">
                        <div className={`circle-container`}>
                            <button type="button" onClick={onPrev} disabled={!onPrev}>Older</button>
                            <div className="circle"/>
                        </div>
                        {shown.date}
                        <div className={`circle-container`}>
                        <button type="button" onClick={onNext} disabled={!onNext}>Newer</button>
                            <div className="circle"/>
                        </div>
                    </div>
                    <div 
                        className={`circle-container closer`}
                        onClick={closeSelf}
                    >
                        <div className="logo selected">
                            <img src="/close.svg"/>
                        </div>
                        <div className="logo-q disabled">
                            <img src="/close2.svg"/>
                        </div>
                        <div className="circle"/>
                    </div>
                </div>
                <div>
                    
                    <div className="archive-image-parent">
                        <img src={shown.image_url} alt="Archive Image" loading="eager" className="archive-image" />
                        <div className="archive-image-bg" style={{ backgroundImage: `url(${shown.image_url})` }} />
                    </div>
                    <div className="bottom-row">
                        <div>
                            <div className="archive-title">{shown.image_title}</div>
                            <a className="archive-description">
                            {shown.image_description}
                            </a>
                        </div>

                        <div 
                            className={`circle-container`}
                        >
                            <a target="_blank" rel="noreferrer" href={shown.image_link} className="logo selected">
                            <img src="/detailexpand2.svg"/>
                            </a>
                            <a target="_blank" rel="noreferrer" href={shown.image_link} className="logo-q disabled">
                            <img src="/detailexpand.svg"/>
                            </a>
                            <div className="circle"/>
                        </div>
                    </div>
                    {totalVotes != 0 && <div className="button-holder">
                        {shown.words.map((word, index) => {
                            const percentage = Math.round(Number(shown.votes[index]) / totalVotes * 100);
                            return (
                                <div key={index}>
                                    <div className={`vote-container disabled`} key={word}>
                                        <button
                                            type="button"
                                            className="vote-button blend"
                                            disabled={true}
                                        >
                                            {`${index + 1}. ${word}`}
                                        </button>
                                        {percentage !== undefined && <Result value={percentage} />}
                                    </div>
                                </div>
                            );
                        })}
                    </div>}
                </div>
            </div>
        </div>,
        document.body
    );
}