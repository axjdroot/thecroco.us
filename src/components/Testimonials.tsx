const testimonials = [
    {
        quote:
            "The Croco didn't just redesign our platform — they re-engineered how our users experience our product. Conversion rates jumped 40% in the first month.",
        author: "Marcus Chen",
        role: "CEO, Apex Fintech",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop",
    },
    {
        quote:
            "Their approach to automation saved us 200+ hours per month. The internal tools they built are now the backbone of our operations.",
        author: "Sarah Patel",
        role: "COO, NovaPay",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=800&fit=crop",
    },
    {
        quote:
            "Most agencies deliver mockups. The Croco delivered a complete growth engine — from brand identity to lead generation funnels that actually convert.",
        author: "James Okafor",
        role: "Founder, Bloom Commerce",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=800&fit=crop",
    },
];

export default function Testimonials() {
    return (
        <section className="pt-8 pb-24 md:pb-32">
            <div className="mx-auto max-w-[1520px] px-6 md:px-8">
                <div className="flex flex-col gap-8">
                    {/* Header */}
                    <div className="text-center">
                        <span className="font-mono text-sm text-croco-text">
                            ( _TESTIMONIALS )
                        </span>
                        <h2 className="mt-4 text-5xl font-medium tracking-tight md:text-6xl">
                            What they say.
                        </h2>
                    </div>

                    {/* Testimonial Cards */}
                    <div className="flex flex-col gap-6">
                        {testimonials.map((testimonial, idx) => (
                            <div
                                key={idx}
                                className="grid grid-cols-1 overflow-hidden rounded-3xl border border-croco-border md:grid-cols-2 md:rounded-[32px]"
                                style={{ position: "sticky", top: `${120 + idx * 20}px` }}
                            >
                                {/* Image */}
                                <div className="h-[300px] overflow-hidden md:h-auto md:min-h-[500px] md:rounded-l-[32px]">
                                    <img
                                        src={testimonial.image}
                                        alt={testimonial.author}
                                        className="h-full w-full object-cover"
                                        loading="lazy"
                                    />
                                </div>

                                {/* Content */}
                                <div className="flex flex-col justify-center gap-10 bg-white p-8 md:gap-14 md:p-14">
                                    <blockquote className="text-xl leading-relaxed md:text-2xl lg:text-3xl">
                                        &ldquo;{testimonial.quote}&rdquo;
                                    </blockquote>

                                    <div className="flex items-center gap-4">
                                        <div className="h-12 w-12 overflow-hidden rounded-full">
                                            <img
                                                src={testimonial.image}
                                                alt={testimonial.author}
                                                className="h-full w-full object-cover"
                                            />
                                        </div>
                                        <div>
                                            <div className="font-medium">{testimonial.author}</div>
                                            <div className="font-mono text-sm text-croco-text">
                                                {testimonial.role}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
