export default function Hero() {
    /* Each marquee unit is a pair of two shapes side by side
       Shape 1 (.hero-item-single): border-top-left-radius + border-bottom-right-radius = 80px
       Shape 2 (.v2): border-top-right-radius + border-bottom-left-radius = 80px  */
    const pairs = [
        {
            a: "https://cdn.prod.website-files.com/68f33158cced4a41f89d89a6%2F6903d92be1096c25ee0356a4_hero-marquee-video-01-poster-00001.jpg",
            b: "https://cdn.prod.website-files.com/6904c591abb4bd2b6a67271b/6904ca7a4abbe56dfff89585_hero-marquee-img-02.avif",
        },
        {
            a: "https://cdn.prod.website-files.com/68f33158cced4a41f89d89a6%2F6903da528f19a5a4baf4d58b_hero-marquee-video-03-poster-00001.jpg",
            b: "https://cdn.prod.website-files.com/6904c591abb4bd2b6a67271b/6904ca7a4abbe56dfff89567_hero-marquee-img-04.avif",
        },
        {
            a: "https://cdn.prod.website-files.com/6904c591abb4bd2b6a67271b/6904ca7a4abbe56dfff8956d_hero-marquee-img-05.avif",
            b: "https://cdn.prod.website-files.com/6904c591abb4bd2b6a67271b/6904ca7a4abbe56dfff89573_hero-marquee-img-06.avif",
        },
        {
            a: "https://cdn.prod.website-files.com/6904c591abb4bd2b6a67271b/6904ca7a4abbe56dfff89578_hero-marquee-img-07.avif",
            b: "https://cdn.prod.website-files.com/6904c591abb4bd2b6a67271b/6904ca7a4abbe56dfff8957d_hero-marquee-img-08.avif",
        }
    ];

    return (
        <section className="relative overflow-hidden bg-white pt-20" style={{ height: "100vh" }}>
            <div className="flex h-full flex-col justify-between">
                {/* Top Block */}
                <div className="px-8 pt-12 text-center flex flex-col items-center">
                    <img
                        src="/hero-logo.svg"
                        alt="THE CROCO"
                        className="w-full max-w-[720px] animate-fade-in"
                        width={720}
                        height={292}
                    />
                    <p className="mt-4 text-lg font-medium leading-snug tracking-tight text-croco-black md:text-xl animate-fade-in [animation-delay:200ms] opacity-0">
                        Digital Agency Built for Edge Cases.
                    </p>
                </div>

                {/* Bottom Block */}
                <div className="relative">
                    {/* Info Bar */}
                    <div className="relative px-6 pb-6 md:px-8 animate-slide-up [animation-delay:400ms] opacity-0">
                        <div className="flex items-end justify-between">
                            {/* Location */}
                            <div className="absolute -left-2 top-[-45px] flex origin-left -rotate-90 items-center gap-2.5 md:left-0">
                                <span className="font-mono text-sm text-croco-text">( _01 )</span>
                                <span className="font-mono text-sm text-croco-text">EST.</span>
                                <span className="font-mono text-sm text-croco-text">2024 )</span>
                            </div>

                            {/* Social Links */}
                            <div className="ml-auto flex items-center gap-3">
                                {["Be", "Dr", "Li", "Tw"].map((social) => (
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

                    {/* Marquee — diagonal-rounded shapes */}
                    <div className="relative overflow-hidden animate-slide-up [animation-delay:600ms] opacity-0">
                        <div
                            className="flex animate-marquee"
                            style={{ gap: "10px", height: "520px" }}
                        >
                            {/* Render pairs twice for seamless infinite loop */}
                            {[...pairs, ...pairs].map((pair, idx) => (
                                <div
                                    key={idx}
                                    className="flex flex-none"
                                    style={{ gap: "10px" }}
                                >
                                    {/* Shape A: top-left + bottom-right rounded */}
                                    <div
                                        className="h-full overflow-hidden"
                                        style={{
                                            width: "181px",
                                            borderTopLeftRadius: "80px",
                                            borderBottomRightRadius: "80px",
                                        }}
                                    >
                                        <img
                                            src={pair.a}
                                            alt=""
                                            className="h-full w-full object-cover"
                                            loading="lazy"
                                        />
                                    </div>
                                    {/* Shape B: top-right + bottom-left rounded (v2) */}
                                    <div
                                        className="h-full overflow-hidden"
                                        style={{
                                            width: "181px",
                                            borderTopRightRadius: "80px",
                                            borderBottomLeftRadius: "80px",
                                        }}
                                    >
                                        <img
                                            src={pair.b}
                                            alt=""
                                            className="h-full w-full object-cover"
                                            loading="lazy"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Gradient Masks */}
                        <div
                            className="pointer-events-none absolute inset-0"
                            style={{
                                backgroundImage:
                                    "linear-gradient(90deg, #fff 0%, #fff 2.5%, transparent 12.5%, transparent 87.5%, #fff 97.5%, #fff 100%)",
                            }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
