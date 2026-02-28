const projects = [
    {
        title: "Apex Fintech",
        category: "Web Development",
        date: "Jan 2024",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
        logo: "AF",
    },
    {
        title: "Vertex AI Dashboard",
        category: "UI/UX Design",
        date: "Mar 2024",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
        logo: "VX",
    },
    {
        title: "NovaPay Gateway",
        category: "Infrastructure",
        date: "May 2024",
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f2?w=800&h=600&fit=crop",
        logo: "NP",
    },
    {
        title: "Bloom E-Commerce",
        category: "Full-Stack Build",
        date: "Jul 2024",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
        logo: "BL",
    },
    {
        title: "Catalyst SaaS",
        category: "Brand & Web",
        date: "Sep 2024",
        image: "https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=800&h=600&fit=crop",
        logo: "CT",
    },
    {
        title: "Meridian Health",
        category: "Growth Strategy",
        date: "Nov 2024",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop",
        logo: "MH",
    },
];

export default function Projects() {
    return (
        <section id="projects" className="py-8 pb-24 md:pb-32">
            <div className="mx-auto max-w-[1520px] px-6 md:px-8">
                <div className="flex flex-col gap-14">
                    {/* Header */}
                    <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                        <div className="max-w-[350px]">
                            <h2 className="text-5xl font-medium tracking-tight md:text-6xl">
                                Latest
                                <br />
                                Projects.
                            </h2>
                        </div>
                        <div className="flex items-center gap-4 font-mono text-sm text-croco-text">
                            <span>( _FEATURED )</span>
                            <span>2024</span>
                        </div>
                    </div>

                    {/* Project Grid */}
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-6">
                        {projects.map((project, idx) => (
                            <a
                                key={idx}
                                href="#"
                                className="group block text-croco-black"
                            >
                                {/* Image Block */}
                                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl md:rounded-3xl">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        loading="lazy"
                                    />
                                    {/* Logo Overlay */}
                                    <div className="absolute inset-0 flex items-center justify-center bg-croco-black/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                        <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-white/90 backdrop-blur-sm">
                                            <span className="text-2xl font-bold text-croco-black">
                                                {project.logo}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Info */}
                                <div className="mt-4 flex items-center justify-between">
                                    <div className="flex flex-col gap-1">
                                        <h3 className="text-xl font-medium">{project.title}</h3>
                                        <span className="font-mono text-sm text-croco-text">
                                            {project.category}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-0.5 font-mono text-sm text-croco-text">
                                        <span>{project.date}</span>
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
