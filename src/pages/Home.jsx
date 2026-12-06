import React from 'react'
import Header from '../components/Header';
import Block from '../components/Block';
import Bubbles from '../components/Bubbles';
import ProductList from '../components/ProductList';

export default function Home() {
    return (
        <div className="relative min-h-screen flex flex-col bg-krusty-ocean-light overflow-hidden">
      
        <div className="pointer-events-none absolute inset-0 z-0">
            <Bubbles />
        </div>


        <div className="relative z-10 flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 pt-45 flex flex-col items-center gap-12">

                <Block />

                <section className="w-full py-16">
                    <h2 className="font-crusty text-5xl md:text-5xl text-center text-yellow-300 drop-shadow-[3px_3px_0_#3a1f0a]">
                        MENU
                    </h2>
                    <ProductList />
                </section>

            </main>
        </div>
        </div>
  );
}