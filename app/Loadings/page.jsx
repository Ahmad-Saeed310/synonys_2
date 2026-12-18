"use client";

import { useState } from "react";
import SynonysLoader from "../src/componentes/ui/Loading/Loading";

export default function Page() {
  const [loaded, setLoaded] = useState(false);

  return (
    <main className="relative min-h-screen bg-white">
      {!loaded && <SynonysLoader onComplete={() => setLoaded(true)} />}

      {/* Your page content */}
      {/* <section className="flex min-h-screen items-center justify-center">
        <h1 className="text-6xl font-bold">Welcome</h1>
      </section> */}
    </main>
  );
}