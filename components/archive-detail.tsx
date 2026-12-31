import { Entry } from "@/lib/types";
import { useEffect, useState } from "react";
import Result from "./vote-result";

export default function ArchiveDetail({ entry, closeSelf }: { entry: Entry, closeSelf: () => void }) {
    const [isLoaded, setIsLoaded] = useState(false);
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

    const totalVotes = entry.votes.reduce((sum, voteCount) => sum + Number(voteCount), 0);

    useEffect(() => {
        setIsLoaded(false);
        const img = new Image();
        img.src = entry.image_url;
        img.onload = () => {
          setIsLoaded(true);
        };
        img.onerror = () => {
          setIsLoaded(true); 
        };
        return () => {
          img.onload = null;
          img.onerror = null;
        };
      }, [entry]);

    if (!isLoaded) return null;
    
    return (
        <div className="archive-detail">
            <div className="archive-bg" onClick={closeSelf}/>
            <div className="archive-modal">
                <div className="archive-date-sidebar">
                    {entry.date}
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
                        <img src={entry.image_url} alt="Archive Image" loading="eager" className="archive-image" />
                        <div className="archive-image-bg" style={{ backgroundImage: `url(${entry.image_url})` }} />
                    </div>
                    <div className="bottom-row">
                        <div>
                            <div className="archive-title">{entry.image_title}</div>
                            <a className="archive-description">
                            {entry.image_description}
                            </a>
                        </div>

                        <div 
                            className={`circle-container`}
                        >
                            <a target="_blank" rel="noreferrer" href={entry.image_link} className="logo selected">
                            <img src="/detailexpand2.svg"/>
                            </a>
                            <a target="_blank" rel="noreferrer" href={entry.image_link} className="logo-q disabled">
                            <img src="/detailexpand.svg"/>
                            </a>
                            <div className="circle"/>
                        </div>
                    </div>
                    {totalVotes != 0 && <div className="button-holder">
                        {entry.words.map((word, index) => {
                            const percentage = Math.round(Number(entry.votes[index]) / totalVotes * 100);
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
        </div>
    );
}