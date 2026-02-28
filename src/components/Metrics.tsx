const metrics = [
    { value: "$5M+", label: "Revenue Generated" },
    { value: "150+", label: "Clients Served" },
    { value: "40+", label: "Industry Awards" },
    { value: "98%", label: "Client Satisfaction" },
];

export default function Metrics() {
    return (
        <section className="py-8 pb-24 md:pb-32">
            <div className="mx-auto max-w-[1520px] px-6 md:px-8">
                <div className="flex flex-col gap-10">
                    {/* Statement */}
                    <div className="max-w-[800px]">
                        <h2 className="text-4xl font-medium leading-tight tracking-tight md:text-5xl">
                            We don&apos;t just build websites — we engineer digital
                            infrastructure that drives real business outcomes.
                        </h2>
                    </div>

                    {/* Video/Image Block */}
                    <div
                        className="relative flex h-[400px] items-center justify-center overflow-hidden rounded-[40px] bg-cover bg-center md:h-[700px] lg:h-[880px]"
                        style={{
                            backgroundImage:
                                "url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&h=900&fit=crop')",
                        }}
                    >
                        {/* Play Button */}
                        <button
                            className="flex h-24 w-24 items-center justify-center rounded-full bg-white/90 transition-all duration-400 hover:bg-white/70 hover:scale-110 md:h-[120px] md:w-[120px]"
                            aria-label="Play showreel"
                        >
                            <svg
                                className="ml-1 h-8 w-8 text-croco-black md:h-10 md:w-10"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >
                                <path d="M8 5.14v14l11-7-11-7z" />
                            </svg>
                        </button>
                    </div>

                    {/* Metrics Row */}
                    <div className="flex flex-wrap items-start justify-between gap-6 md:flex-nowrap md:gap-4">
                        {metrics.map((metric, idx) => (
                            <div
                                key={idx}
                                className={`flex w-[calc(50%-12px)] flex-col gap-4 md:w-[200px] ${idx < metrics.length - 1
                                        ? "md:border-r md:border-croco-border md:pr-8"
                                        : ""
                                    }`}
                            >
                                <span className="text-4xl font-medium tracking-tight md:text-5xl">
                                    {metric.value}
                                </span>
                                <span className="font-mono text-sm text-croco-text">
                                    {metric.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
