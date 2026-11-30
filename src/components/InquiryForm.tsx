/* eslint-disable react/no-unescaped-entities */

"use client";

import { useState } from "react";
import {
    AlertCircle,
    ArrowRight,
    CheckCircle2,
    ChevronDown,
    Loader2,
    Mail,
    MessageSquare,
} from "lucide-react";
import Reveal from "@/components/Reveal";

const fieldClass =
    "w-full border border-navy/25 bg-white px-4 py-3.5 text-base text-navy outline-none transition-colors duration-200 placeholder:text-navy/40 hover:border-navy/50 focus:border-blue focus:ring-1 focus:ring-blue disabled:cursor-not-allowed disabled:bg-light/60 sm:text-sm";

const labelClass = "mb-2 block text-sm font-medium text-navy";

const InquiryForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        company: "",
        service: "",
        message: "",
    });

    const [status, setStatus] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [statusType, setStatusType] = useState<"success" | "error" | "">("");

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setIsSubmitting(true);
        setStatus("");
        setStatusType("");

        try {
            const response = await fetch("/api/inquiry", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.error || "Failed to submit inquiry.");
            }

            setStatus("Thank you! Your inquiry has been submitted successfully.");
            setStatusType("success");

            setFormData({
                name: "",
                email: "",
                company: "",
                service: "",
                message: "",
            });
        } catch (error) {
            console.error("Form submission error:", error);

            setStatus(
                error instanceof Error
                    ? error.message
                    : "Something went wrong. Please try again."
            );
            setStatusType("error");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="bg-white py-20 pb-28 sm:py-28 lg:py-32">
            <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-8">
                {/* Contact information */}
                <div>
                    <Reveal>
                        <div className="mb-6 flex items-center gap-3">
                            <span className="h-px w-8 shrink-0 bg-gold sm:w-10" />
                            <span className="text-[11px] font-semibold tracking-[0.18em] text-gold-deep sm:text-xs sm:tracking-[0.2em]">
                                LET'S WORK TOGETHER
                            </span>
                        </div>
                    </Reveal>

                    <Reveal delay={80}>
                        <h2 className="max-w-lg text-[2rem] leading-[1.15] font-medium tracking-tight text-navy sm:text-4xl lg:text-5xl">
                            Let's Discuss{" "}
                            <span className="text-blue italic">Your Next Project.</span>
                        </h2>
                    </Reveal>

                    <Reveal delay={160}>
                        <p className="mt-7 max-w-lg text-base leading-8 text-ink-muted sm:text-[17px]">
                            Have a business challenge or an idea in mind? Tell us what you
                            are looking for, and our team will be happy to explore how we
                            can help.
                        </p>
                    </Reveal>

                    <Reveal delay={240}>
                        <div className="mt-10 border-t border-navy/15">
                            <div className="flex items-center gap-5 border-b border-navy/15 py-6">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-light text-blue">
                                    <Mail size={21} strokeWidth={1.6} />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs tracking-wide text-ink-muted">
                                        Email Us
                                    </p>
                                    <a
                                        href="mailto:contact@northbridgesolutions.com"
                                        className="mt-1 block break-words text-sm font-semibold text-navy transition-colors duration-200 hover:text-gold-deep sm:text-base"
                                    >
                                        contact@northbridgesolutions.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center gap-5 border-b border-navy/15 py-6">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-light text-blue">
                                    <MessageSquare size={21} strokeWidth={1.6} />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs tracking-wide text-ink-muted">
                                        Business Inquiries
                                    </p>
                                    <p className="mt-1 text-sm font-semibold text-navy sm:text-base">
                                        Let's discuss your requirements
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>

                {/* Inquiry form */}
                <Reveal delay={120}>
                    <form
                        onSubmit={handleSubmit}
                        aria-busy={isSubmitting}
                        className="relative border border-navy/15 bg-white p-6 sm:p-10 lg:p-12"
                    >
                        <span
                            aria-hidden="true"
                            className="absolute inset-x-0 top-0 h-1 bg-gold"
                        />

                        <h3 className="font-serif text-2xl font-medium text-navy sm:text-[1.75rem]">
                            Send Us an Inquiry
                        </h3>

                        <p className="mt-2 text-sm text-ink-muted">
                            Fill in the details below and tell us about your project.
                        </p>

                        <div className="mt-8 grid gap-5 sm:grid-cols-2 sm:gap-6">
                            <div>
                                <label htmlFor="name" className={labelClass}>
                                    Full Name <span className="text-gold-deep">*</span>
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    required
                                    autoComplete="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Your full name"
                                    className={fieldClass}
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className={labelClass}>
                                    Email Address <span className="text-gold-deep">*</span>
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                    className={fieldClass}
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <label htmlFor="company" className={labelClass}>
                                    Company Name
                                </label>
                                <input
                                    id="company"
                                    name="company"
                                    type="text"
                                    autoComplete="organization"
                                    value={formData.company}
                                    onChange={handleChange}
                                    placeholder="Your company"
                                    className={fieldClass}
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <label htmlFor="service" className={labelClass}>
                                    Service Required <span className="text-gold-deep">*</span>
                                </label>
                                <div className="relative">
                                    <select
                                        id="service"
                                        name="service"
                                        required
                                        value={formData.service}
                                        onChange={handleChange}
                                        className={`${fieldClass} cursor-pointer appearance-none pr-11 ${
                                            formData.service ? "text-navy" : "text-navy/40"
                                        }`}
                                    >
                                        <option value="">Select a service</option>
                                        <option value="Web Development">Web Development</option>
                                        <option value="IT Consulting">IT Consulting</option>
                                        <option value="Business Automation">Business Automation</option>
                                        <option value="Custom Software Solutions">Custom Software Solutions</option>
                                        <option value="E-commerce Solutions">E-commerce Solutions</option>
                                        <option value="Other">Other</option>
                                    </select>
                                    <ChevronDown
                                        size={18}
                                        aria-hidden="true"
                                        className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-navy/50"
                                    />
                                </div>
                            </div>

                            <div className="sm:col-span-2">
                                <label htmlFor="message" className={labelClass}>
                                    Project Details <span className="text-gold-deep">*</span>
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows={5}
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell us about your project..."
                                    className={`${fieldClass} resize-none`}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="group mt-8 inline-flex w-full items-center justify-center gap-3 bg-navy px-6 py-4 text-sm font-semibold text-white transition duration-200 hover:bg-blue active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 disabled:active:scale-100"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 size={17} className="animate-spin" aria-hidden="true" />
                                    Submitting...
                                </>
                            ) : (
                                <>
                                    Submit Inquiry
                                    <ArrowRight
                                        size={17}
                                        className="transition-transform duration-200 group-hover:translate-x-1"
                                    />
                                </>
                            )}
                        </button>

                        {status && (
                            <div
                                role={statusType === "error" ? "alert" : "status"}
                                className={`fade-up mt-5 flex items-start gap-3 border-l-2 px-4 py-3.5 text-sm leading-6 ${
                                    statusType === "success"
                                        ? "border-green-700 bg-green-50 text-green-800"
                                        : "border-red-600 bg-red-50 text-red-700"
                                }`}
                            >
                                {statusType === "success" ? (
                                    <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                                ) : (
                                    <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                                )}
                                <p>{status}</p>
                            </div>
                        )}
                    </form>
                </Reveal>
            </div>
        </section>
    );
};

export default InquiryForm;