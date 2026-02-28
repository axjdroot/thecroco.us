"use client";

import { useRef } from "react";

const services = [
    {
        number: "001",
        title: "DIGITAL INFRASTRUCTURE",
        description:
            "Custom web applications, APIs, and cloud architectures engineered for performance and scale. From Next.js frontends to serverless backends.",
        color: "#e5daf6",
    },
    {
        number: "002",
        title: "OPERATIONS",
        description:
            "Automation pipelines, internal dashboards, and workflow tooling that eliminate manual work and let your team focus on what matters.",
        color: "#cfffb2",
    },
    {
        number: "003",
        title: "GROWTH",
        description:
            "Lead generation funnels, SEO-optimized landing pages, and conversion-focused strategies that turn traffic into measurable revenue.",
        color: "#ffc9c9",
    },
    {
        number: "004",
        title: "CREATIVE",
        description:
            "Brand identity systems, motion graphics, pitch decks, and visual content that commands attention and builds lasting recognition.",
        color: "#fedca6",
    },
];

export default function Services() {
    const sliderRef = useRef<HTMLDivElement>(null);

    const scroll = (dir: "left" | "right") => {
        if (sliderRef.current) {
            const amount = 460;
            sliderRef.current.scrollBy({
                left: dir === "left" ? -amount : amount,
                behavior: "smooth",
            });
        }
    };

    return (
        <section id="services" className="pt-8 pb-24 md:pb-32">
            <div className="mx-auto max-w-[1520px] px-6 md:px-8">
                <div className="flex flex-col gap-10">
                    {/* Header */}
                    <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                        <h2 className="text-5xl font-medium tracking-tight md:text-6xl">
                            Services.
                        </h2>
                        <a
                            href="#contact"
                            className="group relative flex items-center gap-4 pb-1 text-lg font-medium"
                        >
                            <span>Get in touch</span>
                            <svg
                                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                                viewBox="0 0 16 16"
                                fill="none"
                            >
                                <path
                                    d="M1 8H15M15 8L8 1M15 8L8 15"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            <div className="absolute inset-x-0 bottom-0 h-px bg-croco-black" />
                        </a>
                    </div>

                    {/* Slider */}
                    <div className="relative">
                        <div
                            ref={sliderRef}
                            className="flex snap-x snap-mandatory gap-3 overflow-x-auto scrollbar-hide"
                            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                        >
                            {services.map((service, idx) => (
                                <div
                                    key={idx}
                                    className="w-[85vw] max-w-[450px] flex-none snap-start"
                                >
                                    <div
                                        className="flex h-[500px] flex-col justify-between rounded-[40px] p-8 md:p-10"
                                        style={{ backgroundColor: service.color }}
                                    >
                                        <div className="flex flex-col gap-6">
                                            <span className="font-mono text-sm text-croco-text">
                                                ( {service.number} )
                                            </span>
                                            {/* Icon placeholder */}
                                            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/60">
                                                <svg
                                                    className="h-10 w-10 text-croco-black"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.5"
                                                >
                                                    {idx === 0 && (
                                                        <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                                                    )}
                                                    {idx === 1 && (
                                                        <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" strokeLinecap="round" strokeLinejoin="round" />
                                                    )}
                                                    {idx === 1 && (
                                                        <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" />
                                                    )}
                                                    {idx === 2 && (
                                                        <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" strokeLinecap="round" strokeLinejoin="round" />
                                                    )}
                                                    {idx === 3 && (
                                                        <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" strokeLinecap="round" strokeLinejoin="round" />
                                                    )}
                                                </svg>
                                            </div>
                                        </div>

                                        <div className="flex flex-col gap-3">
                                            <span className="font-mono text-sm font-medium">
                                                {service.title}
                                            </span>
                                            <p className="text-sm leading-relaxed text-croco-text">
                                                {service.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Fade Effect */}
                        <div
                            className="pointer-events-none absolute inset-y-0 right-0 w-24 md:w-32"
                            style={{
                                backgroundImage:
                                    "linear-gradient(90deg, transparent, #fff)",
                            }}
                        />

                        {/* Navigation Arrows */}
                        <button
                            onClick={() => scroll("left")}
                            className="absolute left-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/20 text-white backdrop-blur-sm transition-all hover:bg-black/40"
                            aria-label="Previous service"
                        >
                            <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path
                                    fillRule="evenodd"
                                    d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </button>
                        <button
                            onClick={() => scroll("right")}
                            className="absolute right-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/20 text-white backdrop-blur-sm transition-all hover:bg-black/40"
                            aria-label="Next service"
                        >
                            <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path
                                    fillRule="evenodd"
                                    d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
