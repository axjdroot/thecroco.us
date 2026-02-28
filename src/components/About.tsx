const partnerLogos = [
    "Stripe", "Vercel", "Linear", "Notion", "Figma", "Framer", "Webflow", "Supabase",
];

export default function About() {
    return (
        <section id="about" className="py-24 md:py-32">
            <div className="mx-auto max-w-[1520px] px-6 md:px-8">
                {/* About Text */}
                <div className="mx-auto max-w-3xl text-center">
                    <p className="text-lg leading-relaxed text-croco-text md:text-xl">
                        We are <span className="font-medium text-croco-black">The Croco</span> — a
                        premium digital agency that engineers impactful digital experiences.
                        From custom web applications and automation pipelines to lead
                        generation systems and brand design, we build infrastructure that
                        doesn&apos;t just work —{" "}
                        <span className="font-medium text-croco-black">
                            it scales, converts, and commands attention.
                        </span>
                    </p>
                </div>

                {/* Partner Logos Marquee */}
                <div className="relative mt-20 overflow-hidden md:mt-24">
                    <div className="flex animate-marquee items-center">
                        {[...partnerLogos, ...partnerLogos].map((logo, idx) => (
                            <div
                                key={idx}
                                className="flex flex-none items-center justify-center px-8 md:px-12"
                            >
                                <div className="flex h-8 items-center justify-center opacity-40 transition-opacity duration-300 hover:opacity-80">
                                    <span className="text-lg font-medium tracking-wide text-croco-black md:text-xl">
                                        {logo}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Gradient Masks */}
                    <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                            backgroundImage:
                                "linear-gradient(90deg, #fff 0%, transparent 15%, transparent 85%, #fff 100%)",
                        }}
                    />
                </div>
            </div>
        </section>
    );
}
