"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    interest: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormState({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      interest: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2F5B] to-[#1F4E79] py-20 sm:py-28">
        {/* Decorative rings */}
        <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full border border-[#D4AF37]/10 pointer-events-none" />
        <div className="absolute -top-16 -right-16 h-80 w-80 rounded-full border border-[#D4AF37]/10 pointer-events-none" />
        {/* Gold top accent */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Get in Touch
            </h1>
            <p className="mt-6 text-lg leading-8 text-[#E6C766]">
              We welcome collaboration with Fort Valley State University, local
              farmers, and community partners to bring this vision to life.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="bg-[#1F4E79] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="flex items-center gap-x-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D4AF37]/20">
                <svg className="h-6 w-6 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-[#D4AF37]">Executive Director</p>
                <p className="text-lg font-semibold text-white">Jeremy Rosier</p>
              </div>
            </div>

            <div className="flex items-center gap-x-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D4AF37]/20">
                <svg className="h-6 w-6 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-[#D4AF37]">Phone</p>
                <a href="tel:478-319-2492" className="text-lg font-semibold text-white hover:text-[#D4AF37]">
                  478-319-2492
                </a>
              </div>
            </div>

            <div className="flex items-center gap-x-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D4AF37]/20">
                <svg className="h-6 w-6 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-[#D4AF37]">Email</p>
                <a href="mailto:jeremy@fortvalleyrising.org" className="text-lg font-semibold text-white hover:text-[#D4AF37]">
                  jeremy@fortvalleyrising.org
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="bg-[#F2F2F2] py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-white p-8 shadow-lg ring-1 ring-[#D4AF37]/30 sm:p-12">
            <h2 className="text-2xl font-bold text-[#0B2F5B]">Send Us a Message</h2>
            <p className="mt-2 text-[#5C5C5C]">
              Fill out the form below and we&apos;ll get back to you as soon as
              possible.
            </p>

            {isSubmitted ? (
              <div className="mt-8 rounded-lg bg-[#0B2F5B]/10 p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1F4E79]">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#0B2F5B]">
                  Message Sent!
                </h3>
                <p className="mt-2 text-[#5C5C5C]">
                  Thank you for reaching out. We&apos;ll be in touch soon.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 text-sm font-medium text-[#1F4E79] hover:text-[#0B2F5B]"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#333333]">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      className="mt-2 block w-full rounded-md border-0 px-3 py-2 text-[#1a1a1a] shadow-sm ring-1 ring-inset ring-[#E2E8F0] placeholder:text-[#5C5C5C] focus:ring-2 focus:ring-inset focus:ring-[#1F4E79] sm:text-sm bg-white"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#333333]">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      className="mt-2 block w-full rounded-md border-0 px-3 py-2 text-[#1a1a1a] shadow-sm ring-1 ring-inset ring-[#E2E8F0] placeholder:text-[#5C5C5C] focus:ring-2 focus:ring-inset focus:ring-[#1F4E79] sm:text-sm bg-white"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[#333333]">
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formState.phone}
                      onChange={handleChange}
                      className="mt-2 block w-full rounded-md border-0 px-3 py-2 text-[#1a1a1a] shadow-sm ring-1 ring-inset ring-[#E2E8F0] placeholder:text-[#5C5C5C] focus:ring-2 focus:ring-inset focus:ring-[#1F4E79] sm:text-sm bg-white"
                      placeholder="(123) 456-7890"
                    />
                  </div>

                  <div>
                    <label htmlFor="interest" className="block text-sm font-medium text-[#333333]">
                      I&apos;m interested in...
                    </label>
                    <select
                      id="interest"
                      name="interest"
                      value={formState.interest}
                      onChange={handleChange}
                      className="mt-2 block w-full rounded-md border-0 px-3 py-2 text-[#1a1a1a] shadow-sm ring-1 ring-inset ring-[#E2E8F0] focus:ring-2 focus:ring-inset focus:ring-[#1F4E79] sm:text-sm bg-white"
                    >
                      <option value="">Select an option</option>
                      <option value="partnership">Partnership Opportunities</option>
                      <option value="visiting">Visiting/Tours</option>
                      <option value="employment">Employment</option>
                      <option value="volunteering">Volunteering</option>
                      <option value="investment">Investment</option>
                      <option value="media">Media Inquiry</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-[#333333]">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formState.subject}
                    onChange={handleChange}
                    className="mt-2 block w-full rounded-md border-0 px-3 py-2 text-[#1a1a1a] shadow-sm ring-1 ring-inset ring-[#E2E8F0] placeholder:text-[#5C5C5C] focus:ring-2 focus:ring-inset focus:ring-[#1F4E79] sm:text-sm bg-white"
                    placeholder="What is this regarding?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#333333]">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={formState.message}
                    onChange={handleChange}
                    className="mt-2 block w-full rounded-md border-0 px-3 py-2 text-[#1a1a1a] shadow-sm ring-1 ring-inset ring-[#E2E8F0] placeholder:text-[#5C5C5C] focus:ring-2 focus:ring-inset focus:ring-[#1F4E79] sm:text-sm bg-white"
                    placeholder="Tell us more about how you&apos;d like to get involved..."
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-full bg-[#1F4E79] px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#0B2F5B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4E79] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Partnership Opportunities */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[#0B2F5B] sm:text-4xl">
              Partnership Opportunities
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#5C5C5C]">
              We&apos;re seeking partners in the following areas:
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Fort Valley State University",
                description: "Research partnerships, student programs, and educational collaboration",
              },
              {
                title: "Local Farmers",
                description: "Join our cooperative network and access processing facilities",
              },
              {
                title: "Community Organizations",
                description: "Workforce development and community engagement initiatives",
              },
              {
                title: "Investors",
                description: "CDFI-backed financing and responsible investment opportunities",
              },
              {
                title: "Restaurant Owners",
                description: "Farm-to-table partnerships and local sourcing",
              },
              {
                title: "Volunteers",
                description: "Help with events, tours, and community programs",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#D4AF37]/30 p-6 hover:border-[#1F4E79] hover:shadow-sm transition-all"
              >
                <h3 className="font-semibold text-[#0B2F5B]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#5C5C5C]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
