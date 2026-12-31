"use client";
import { Entry } from "@/lib/types";
import Image from "next/image";
import { useState } from "react";
import ArchiveDetail from "./archive-detail";

export default function ArchiveBlock({entry}: {entry: Entry}) {
    const [showDetails, setShowDetails] = useState(false);
    return (
        <>
            <div 
                className="archive-item" 
                onClick={() => setShowDetails(e => !e)}
            >
                <Image 
                    src={entry.image_url} 
                    alt="Daily Image" 
                    width={600} 
                    height={400} 
                    loading="eager" 
                />
                <div className="date">
                    {entry.date}
                </div>

            </div>
            {showDetails && 
                <ArchiveDetail entry={entry} closeSelf={() => setShowDetails(false)}/>
            }
        </>
    )
}