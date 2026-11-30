/* eslint-disable react/no-unescaped-entities */

"use client";

import { useState } from "react";
import {
    ArrowRight,
    Mail,
    MessageSquare,
} from "lucide-react";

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
        <section id="contact" className="bg-white py-24 sm:py-32">
            <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:px-8">

                {/* Contact Information */}
                <div>
                    <div className="mb-6 flex items-center gap-3">
                        <span className="h-px w-10 bg-[#C18B48]" />
                        <span className="text-xs font-semibold tracking-[0.2em] text-[#C18B48]">
                            LET'S WORK TOGETHER
                        </span>
                    </div>

                    <h2 className="max-w-lg text-3xl leading-tight font-semibold tracking-tight text-[#101D36] sm:text-4xl lg:text-5xl">
                        Let's Discuss Your Next Project.
                    </h2>

                    <p className="mt-7 max-w-lg text-base leading-8 text-gray-600">
                        Have a business challenge or an idea in mind?
                        Tell us what you are looking for, and our team
                        will be happy to explore how we can help.
                    </p>

                    <div className="mt-10 space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center bg-[#EAF0F6] text-[#244A70]">
                                <Mail size={21} />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500">Email Us</p>
                                <p className="mt-1 text-sm font-semibold text-[#101D36]">
                                    contact@northbridgesolutions.com
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center bg-[#EAF0F6] text-[#244A70]">
                                <MessageSquare size={21} />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500">Business Inquiries</p>
                                <p className="mt-1 text-sm font-semibold text-[#101D36]">
                                    Let's discuss your requirements
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Inquiry Form */}
                <form
                    onSubmit={handleSubmit}
                    className="border border-gray-200 bg-white p-7 shadow-sm sm:p-10"
                >
                    <h3 className="text-xl font-semibold text-[#101D36]">
                        Send Us an Inquiry
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                        Fill in the details below and tell us about your project.
                    </p>

                    <div className="mt-8 grid gap-5 sm:grid-cols-2">
                        <div>
                            <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-700">
                                Full Name *
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Your full name"
                                className="w-full border border-gray-500 px-4 py-3 text-sm outline-none transition focus:border-[#244A70]"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">
                                Email Address *
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="you@example.com"
                                className="w-full border border-gray-500 px-4 py-3 text-sm outline-none transition focus:border-[#244A70]"
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <label htmlFor="company" className="mb-2 block text-sm font-medium text-gray-700">
                                Company Name
                            </label>
                            <input
                                id="company"
                                name="company"
                                type="text"
                                value={formData.company}
                                onChange={handleChange}
                                placeholder="Your company"
                                className="w-full border border-gray-500 px-4 py-3 text-sm outline-none transition focus:border-[#244A70]"
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <label htmlFor="service" className="mb-2 block text-sm font-medium text-gray-700">
                                Service Required *
                            </label>
                            <select
                                id="service"
                                name="service"
                                required
                                value={formData.service}
                                onChange={handleChange}
                                className="w-full border border-gray-200 bg-white px-4 py-3 text-sm text-gray-600 outline-none focus:border-[#244A70]"
                            >
                                <option value="">Select a service</option>
                                <option value="Web Development">Web Development</option>
                                <option value="IT Consulting">IT Consulting</option>
                                <option value="Business Automation">Business Automation</option>
                                <option value="Custom Software Solutions">Custom Software Solutions</option>
                                <option value="E-commerce Solutions">E-commerce Solutions</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div className="sm:col-span-2">
                            <label htmlFor="message" className="mb-2 block text-sm font-medium text-gray-700">
                                Project Details *
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                required
                                rows={5}
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Tell us about your project..."
                                className="w-full resize-none border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#244A70]"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="mt-7 inline-flex w-full items-center justify-center gap-3 bg-[#101D36] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#244A70] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isSubmitting ? "Submitting..." : "Submit Inquiry"}
                        {!isSubmitting && <ArrowRight size={17} />}
                    </button>

                    {status && (
                        <p
                            role="status"
                            className={`mt-4 text-sm ${statusType === "success" ? "text-green-700" : "text-red-600"
                                }`}
                        >
                            {status}
                        </p>
                    )}
                </form>

            </div>
        </section>
    );
};

export default InquiryForm;
