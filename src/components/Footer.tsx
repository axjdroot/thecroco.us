"use client";

import { useState, FormEvent } from "react";

export default function Footer() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
    const [errorMsg, setErrorMsg] = useState("");

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setStatus("sending");
        setErrorMsg("");

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || "Something went wrong");
            }

            setStatus("success");
            setFormData({ name: "", email: "", subject: "", message: "" });

            // Reset success message after 5 seconds
            setTimeout(() => setStatus("idle"), 5000);
        } catch (err) {
            setStatus("error");
            setErrorMsg(err instanceof Error ? err.message : "Failed to send message");
        }
    }

    const inputClasses =
        "border-b border-croco-gray bg-transparent py-3 text-base outline-none placeholder:text-croco-text focus:border-croco-black transition-colors w-full";

    return (
        <section id="contact" className="bg-white">
            <div className="mx-auto max-w-[1520px] px-6 md:px-8">
                <div className="flex flex-col gap-48 border-t border-croco-border pt-16 md:gap-64">
                    {/* Top Block */}
                    <div className="flex flex-col gap-24">
                        {/* Logo + Social */}
                        <div className="flex items-center justify-between">
                            <a href="#" className="flex items-center gap-2">
                                <img
                                    src="/logo-small.svg"
                                    alt="The Croco"
                                    className="h-12 w-12 rounded-xl"
                                    width={512}
                                    height={512}
                                />
                            </a>
                            <div className="flex items-center gap-3">
                                {["Behance", "Dribbble", "LinkedIn", "Twitter"].map(
                                    (social) => (
                                        <a
                                            key={social}
                                            href="#"
                                            className="font-mono text-sm text-croco-black underline decoration-transparent transition-colors duration-300 hover:decoration-croco-black"
                                        >
                                            {social}
                                        </a>
                                    )
                                )}
                            </div>
                        </div>

                        {/* Content Block */}
                        <div className="flex flex-col items-start justify-between gap-16 md:flex-row md:gap-10">
                            {/* Left - CTA */}
                            <div className="flex max-w-[450px] flex-col gap-8">
                                <p className="text-xl leading-relaxed md:text-2xl">
                                    Ready to build something exceptional?{" "}
                                    <span className="text-croco-text">
                                        Let&apos;s talk about your next project and turn ambition into
                                        infrastructure.
                                    </span>
                                </p>
                                <a
                                    href="mailto:hello@thecroco.agency"
                                    className="group relative inline-block w-fit"
                                >
                                    <div className="py-2 pb-4 text-lg font-medium">
                                        hello@thecroco.agency
                                    </div>
                                    <div className="h-0.5 w-full bg-croco-black" />
                                </a>
                            </div>

                            {/* Right - Contact Form */}
                            <div className="flex w-full max-w-[450px] flex-col gap-6">
                                <div>
                                    <h3 className="text-lg font-medium">Get in touch</h3>
                                    <p className="mt-2 font-mono text-sm text-croco-text">
                                        Have a project in mind or a question? Drop us a
                                        message and we&apos;ll get back to you shortly.
                                    </p>
                                </div>
                                <form
                                    className="flex flex-col gap-5"
                                    onSubmit={handleSubmit}
                                >
                                    <input
                                        type="text"
                                        placeholder="Your name *"
                                        required
                                        value={formData.name}
                                        onChange={(e) =>
                                            setFormData({ ...formData, name: e.target.value })
                                        }
                                        className={inputClasses}
                                    />
                                    <input
                                        type="email"
                                        placeholder="Your email *"
                                        required
                                        value={formData.email}
                                        onChange={(e) =>
                                            setFormData({ ...formData, email: e.target.value })
                                        }
                                        className={inputClasses}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Subject (optional)"
                                        value={formData.subject}
                                        onChange={(e) =>
                                            setFormData({ ...formData, subject: e.target.value })
                                        }
                                        className={inputClasses}
                                    />
                                    <textarea
                                        placeholder="Your message *"
                                        required
                                        rows={4}
                                        value={formData.message}
                                        onChange={(e) =>
                                            setFormData({ ...formData, message: e.target.value })
                                        }
                                        className={`${inputClasses} resize-none`}
                                    />

                                    {/* Status Messages */}
                                    {status === "success" && (
                                        <p className="font-mono text-sm text-green-600">
                                            ✓ Message sent successfully! We&apos;ll be in touch.
                                        </p>
                                    )}
                                    {status === "error" && (
                                        <p className="font-mono text-sm text-red-500">
                                            ✕ {errorMsg}
                                        </p>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={status === "sending"}
                                        className="group flex w-fit items-center gap-4 rounded-xl bg-croco-black px-4 py-4 text-white transition-all duration-300 hover:gap-6 disabled:opacity-60 disabled:cursor-not-allowed"
                                    >
                                        <span className="text-sm font-medium tracking-wide">
                                            {status === "sending" ? "SENDING..." : "SEND MESSAGE"}
                                        </span>
                                        <svg
                                            className={`h-4 w-4 ${status === "sending" ? "animate-pulse" : ""}`}
                                            viewBox="0 0 16 16"
                                            fill="none"
                                        >
                                            <path
                                                d="M1 8H15M15 8L8 1M15 8L8 15"
                                                stroke="white"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="flex flex-col items-start justify-between gap-4 border-t border-croco-border py-8 md:flex-row md:items-center">
                        <div className="flex flex-wrap items-center gap-6 md:gap-8">
                            {[
                                "Home",
                                "About",
                                "Projects",
                                "Services",
                                "Blog",
                                "Contact",
                            ].map((link) => (
                                <a
                                    key={link}
                                    href={link === "Home" ? "#" : `#${link.toLowerCase()}`}
                                    className="text-base font-medium underline decoration-transparent transition-colors duration-300 hover:decoration-croco-black"
                                >
                                    {link}
                                </a>
                            ))}
                        </div>
                        <span className="font-mono text-sm text-croco-text">
                            © 2024 The Croco. All rights reserved.
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
