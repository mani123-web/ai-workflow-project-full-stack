"use client";

import { useState } from "react";
import PromptBuilder from "@/components/prompts/PromptBuilder";
import PromptList from "@/components/prompts/PromptList";

export default function PromptsPage() {
  const [
    refreshKey,
    setRefreshKey,
  ] = useState(0);

  return (
    <div className="min-h-screen p-2 m-2 bg-sky-50 ">

      <PromptBuilder
        onSaved={() =>
          setRefreshKey(
            (prev) =>
              prev + 1
          )
        }
      />

      <PromptList
        refreshKey={
          refreshKey
        }
      />
      {/*
      <button
  onClick={async () => {
    const res = await fetch("/api/prompts/6a29220d30de37ed76f333aa/stream", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        variables: {
          name: "Manikant Sharma",
          skills: "React",
          experience: "2 Years",
        },
      }),
    });

    const reader = res.body?.getReader();
    const decoder = new TextDecoder();
    let result = "";

    while (true) {
      const { done, value } = await reader!.read();
      if (done) break;
      const chunk = decoder.decode(value);
      console.log("CHUNK:", chunk);
      result += chunk;
    }

    alert(result); // poora response dikhayega
  }}
  className="px-4 py-2 bg-blue-500 text-black rounded"
>
  Test Stream
</button>
 */}

    </div>
  );
}