import React from 'react'
import Hero from './Hero';

export default function Block() {
  return (
    <div className="w-full max-w-5xl rounded-3xl bg-krusty-sand dark:bg-krusty-wood px-8 md:px-12 py-4 md:py-4 shadow-xl mx-6">
        <div className="grid md:grid-cols-2 gap-8 items-center">

        <div className="text-center md:text-left">
            <h1 className="font-crusty text-4xl md:text-5xl text-krusty-wood dark:text-krusty-sand text-shadow-krusty-wood drop-shadow-[2px_2px_0_#d4a017]">
                THE BEST KRABSBURGER
            </h1>
            <p className="mt-3 text-base md:text-lg text-slate-800 dark:text-krusty-sand font-crusty">
                Secret formula since 1999
            </p>
        </div>

        <div className="flex justify-center items-center">
          <div className="w-full max-w-md h-80 overflow-visible">
            <div className="w-full h-full scale-150 origin-center translate-y-16">
              <Hero />
            </div>
          </div>
        </div>

        </div>
    </div>
  );
}