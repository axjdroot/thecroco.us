const blogPosts = [
    {
        title: "Why Your SaaS Needs a Design System (Not Just a Style Guide)",
        date: "Feb 2024",
        category: "Design",
        image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=400&fit=crop",
    },
    {
        title: "The Architecture Behind High-Converting Landing Pages",
        date: "Jan 2024",
        category: "Growth",
        image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&h=400&fit=crop",
    },
    {
        title: "Automating Client Onboarding: A Technical Deep Dive",
        date: "Dec 2023",
        category: "Operations",
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop",
    },
];

export default function Blog() {
    return (
        <section id="blog" className="py-8 pb-24 md:pb-32">
            <div className="mx-auto max-w-[1520px] px-6 md:px-8">
                <div className="flex flex-col gap-10">
                    {/* Header */}
                    <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                        <div>
                            <span className="font-mono text-sm text-croco-text">
                                ( _INSIGHTS )
                            </span>
                            <h2 className="mt-2 text-4xl font-medium tracking-tight md:text-5xl">
                                Creative
                                <br />
                                dispatch.
                            </h2>
                        </div>
                        <a
                            href="#contact"
                            className="group relative flex items-center gap-4 pb-1 text-lg font-medium"
                        >
                            <span>Let&apos;s Talk</span>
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

                    {/* Blog Grid */}
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
                        {blogPosts.map((post, idx) => (
                            <a
                                key={idx}
                                href="#"
                                className="group block overflow-hidden rounded-2xl border border-croco-border"
                            >
                                {/* Image */}
                                <div className="h-[250px] overflow-hidden md:h-[300px]">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        loading="lazy"
                                    />
                                </div>

                                {/* Info */}
                                <div className="flex flex-col gap-2 px-4 py-5">
                                    <div className="flex items-center gap-2 font-mono text-xs text-croco-text">
                                        <span>{post.category}</span>
                                        <span>·</span>
                                        <span>{post.date}</span>
                                    </div>
                                    <h3 className="max-w-[350px] text-lg font-medium leading-snug">
                                        {post.title}
                                    </h3>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
