import { Entry } from "@/lib/types";
import Image from "next/image";

export default function ArchiveBlock({entry}: {entry: Entry}) {
    return (
        <div className="archive-item">
            <Image src={entry.image_url} alt="Daily Image" width={600} height={400} />
            <div className="date">
                {entry.date}
            </div>
            {/* <div>{entry.image_title}</div>
            <a target="_window" href={entry.image_link}>{entry.image_description}</a>
            {entry.words.map((word: string, index: number) => (
                <div key={index}>
                    <p>{word} - Votes: {entry.votes[index]}</p>
                </div>
            ))} */}
        </div>
    )
}