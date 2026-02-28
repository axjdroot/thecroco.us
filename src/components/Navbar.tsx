"use client";

import { useState } from "react";

const navLinks = [
    { label: "Home", number: "01", href: "#" },
    { label: "About", number: "02", href: "#about" },
    { label: "Projects", number: "03", href: "#projects" },
    { label: "Services", number: "04", href: "#services" },
    { label: "Blog", number: "05", href: "#blog" },
    { label: "Contact", number: "06", href: "#contact" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <>
            {/* Top Bar */}
            <div className="fixed inset-x-0 top-0 z-50 h-20 bg-white/70 backdrop-blur-xl">
                <div className="relative mx-auto flex h-full max-w-[1520px] items-center justify-between px-8">
                    {/* Logo */}
                    <a href="#" className="flex items-center gap-2">
                        <img
                            src="/logo-small.svg"
                            alt="The Croco"
                            className="h-12 w-12 rounded-xl"
                            width={512}
                            height={512}
                        />
                    </a>
                </div>
            </div>

            {/* Hamburger / Close Button — always on top of everything */}
            <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="fixed top-6 right-8 z-[60] flex h-8 w-8 items-center justify-center"
                aria-label="Toggle Menu"
            >
                {!menuOpen ? (
                    <div className="relative flex h-8 w-8 items-center justify-center">
                        <div className="absolute h-8 w-0.5 rounded-full bg-croco-black" />
                        <div className="absolute h-0.5 w-8 rounded-full bg-croco-black" />
                    </div>
                ) : (
                    <div className="relative flex h-8 w-8 items-center justify-center">
                        <div className="absolute h-8 w-0.5 rounded-full bg-croco-black rotate-45" />
                        <div className="absolute h-8 w-0.5 rounded-full bg-croco-black -rotate-45" />
                    </div>
                )}
            </button>

            {/* Full-screen Mobile Menu */}
            <div
                className={`fixed inset-0 z-[55] bg-white/95 backdrop-blur-2xl transition-all duration-500 ease-in-out ${menuOpen
                    ? "opacity-100 pointer-events-auto"
                    : "opacity-0 pointer-events-none"
                    }`}
            >
                <div className="flex h-full flex-col justify-between px-8 pt-40 pb-12">
                    <nav className="flex flex-col gap-2.5">
                        {navLinks.map((link) => (
                            <a
                                key={link.number}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                className="group relative inline-block pb-2.5"
                            >
                                <div className="flex items-center gap-1">
                                    <span className="pr-2.5 font-mono text-sm text-croco-text">
                                        ( _{link.number} )
                                    </span>
                                    <span className="text-4xl font-medium tracking-tight text-croco-black md:text-6xl">
                                        {link.label}
                                    </span>
                                </div>
                                <div className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-croco-black transition-transform duration-300 group-hover:scale-x-100" />
                            </a>
                        ))}
                    </nav>

                    <div className="flex flex-col gap-8">
                        <a
                            href="mailto:hello@thecroco.agency"
                            className="group relative inline-block w-fit"
                        >
                            <div className="py-2 pb-4 text-base font-medium">
                                hello@thecroco.agency
                            </div>
                            <div className="h-0.5 w-full bg-croco-black" />
                        </a>
                        <div className="flex items-center gap-3">
                            {["Behance", "Dribbble", "LinkedIn", "Twitter"].map((social) => (
                                <a
                                    key={social}
                                    href="#"
                                    className="font-mono text-sm text-croco-black underline decoration-transparent transition-all duration-300 hover:decoration-croco-black"
                                >
                                    {social}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
