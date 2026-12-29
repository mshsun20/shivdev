"use client";
import React from "react";

export default function Error({ error, reset }) {
  React.useEffect(() => { console.error(error); }, [error]);

  return <div className="mx-auto max-w-2xl px-5 py-24 text-center">
    <h2 className="font-display text-4xl font-bold">Something went wrong.</h2>
    <p className="mt-3 text-muted">Please try again.</p>
    <button onClick={reset} className="mt-6 rounded bg-acid px-5 py-3 font-semibold text-[#181d0c]">Try again</button>
  </div>;
}
