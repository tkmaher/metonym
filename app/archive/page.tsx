import Image from "next/image";
import { fetchArchive } from "@/lib/actions";
import { Suspense } from "react";
import ArchiveBlock from "@/components/archive-block";
import { Entry } from "@/lib/types";
import RevealHolder from "@/components/reveal-holder";
import ArchiveViewer from "@/components/archive-viewer";

export default async function Home() {
  const archiveData = await fetchArchive();
  const loaded = archiveData ? true : false;
  const error = archiveData.error ? true : false;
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
        <p>Error: {archiveData.error}</p>
      </div>
    );
  }
  return (

    <Suspense>
      <RevealHolder className="archive-holder">
        {archiveData.data.map((entry: Entry) =>
          <ArchiveBlock key={entry.date} entry={entry} />
        )}
      </RevealHolder>
      <ArchiveViewer entries={archiveData.data} />
    </Suspense>
  );
}
