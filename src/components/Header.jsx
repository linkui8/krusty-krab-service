import { useState } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'motion/react'
import React from 'react'
import './header.css'
import { BrowserRouter, Link, NavLink, Route, Routes } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'


export default function Header() {
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(false);

    useMotionValueEvent(scrollY, "change", (current) => {
        const previous = scrollY.getPrevious() ?? 0;

        if (current > previous && current > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
    });

    const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/projects', label: 'Projects' },
    ];

    return (
        <motion.header
            animate={{ y: hidden ? -100 : 0, opacity: hidden ? 0 : 1 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="fixed inset-x-0 top-0 z-50 bg-[#5a3a1a]/95 backdrop-blur-md border-b-4 border-[#d4a017] shadow-lg">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

            <Link to="/" className="flex items-center gap-1">
                <img src="/logo1.png" alt="Krusty Krab" className="h-18 w-auto drop-shadow-md" />
                <h1 className="font-crusty text-3xl text-yellow-300 drop-shadow-[2px_2px_0_#3a1f0a]">KRUSTY KRAB</h1>
            </Link>

            <div className="flex items-center gap-3">
                <nav className="flex items-center gap-1 rounded-full bg-black/20 px-2 py-1">
                    {navLinks.map(({ to, label }) => (
                <NavLink
                    key={to}
                    to={to}
                    className={({ isActive }) =>
                        `px-4 py-1.5 rounded-full text-sm font-semibold transition-all 
                            ${isActive ? 'bg-yellow-400 text-[#3a1f0a]' : 'text-yellow-100 hover:bg-white/10'}`}>
                    {label}
                </NavLink>
                    ))}
                </nav>
                <ThemeToggle />
            </div>
        </div>
        </motion.header>
    );
}