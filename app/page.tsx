import Image from "next/image";
import { fetchToday } from "@/lib/actions";
import VoteButtons from "@/components/vote-buttons";
import RevealHolder from "@/components/reveal-holder";



export default async function Home() {
  const todayData = await fetchToday();

  if (!todayData || todayData.error) {
    return <p>Error: {todayData?.error ?? "Couldn't load today's daily."}</p>;
  }

  return (
    <RevealHolder>
      <div className="game-left">
        <Image className="main-image" loading="eager" src={todayData.data.image_url} alt="Daily Image" width={600} height={400} />
      </div>
      <div className="game-right">
        <div className="game-title">{todayData.data.image_title}</div>
        <a target="_blank" rel="noreferrer" className="game-description" href={todayData.data.image_link}>
          {todayData.data.image_description}
        </a>
        <VoteButtons words={todayData.data.words} />
      </div>
    </RevealHolder>
  );
}