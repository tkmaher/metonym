import Image from "next/image";
import { fetchToday } from "@/lib/actions";
import VoteButtons from "@/components/vote-buttons";
import RevealHolder from "@/components/reveal-holder";
import DateDisplay from "@/components/datedisplay";
import { Suspense } from "react";

export default async function Home() {
  const todayData = await fetchToday();
  

  if (!todayData || todayData.error) {
    return <p>Error: {todayData?.error ?? "Couldn't load today's daily."}</p>;
  }

  return (
    <RevealHolder className="game-holder">
      
      <div className="game-left">
        <Suspense fallback={<span>—</span>}>
          <DateDisplay/>
        </Suspense> 
        <div className="image-wrapper">
          <div id="choice-header" />
          <Image
            className="main-image"
            loading="eager"
            src={todayData.data.image_url}
            alt="Daily Image"
            width={600}
            height={400}
          />
        </div>
        <div className="bottom-row">
          <div>
            <div className="game-title">{todayData.data.image_title}</div>
            <a className="game-description">
              {todayData.data.image_description}
            </a>
          </div>

          <div 
            className={`circle-container`}
          >
            <a target="_blank" rel="noreferrer" href={todayData.data.image_link} className="logo selected">
              <img src="/detailexpand2.svg"/>
            </a>
            <a target="_blank" rel="noreferrer" href={todayData.data.image_link} className="logo-q disabled">
            <img src="/detailexpand.svg"/>
            </a>
            <div className="circle"/>
          </div>
        </div>
      </div>
      <div className="game-right">
        <VoteButtons words={todayData.data.words} />
      </div>
    </RevealHolder>
  );
}