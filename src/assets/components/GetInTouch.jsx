import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";

const officeEmail = "abcollege.sagunamore@gmail.com";
const officePhone = "9431629500";
const officeAddress = "Khagaul Road Near Saguna More, Patna";

export default function GetInTouch() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = `Contact enquiry from ${formData.get("name")}`;
    const body = [
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      `Phone: ${formData.get("phone") || "Not provided"}`,
      "",
      "Message:",
      formData.get("message"),
    ].join("\n");

    window.location.href = `mailto:${officeEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  }

  return (
    <main className="bg-slate-50">
      <section
        className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[0.8fr_1.2fr] lg:px-8"
        aria-labelledby="contact-details-heading"
      >
        <div>
          <h2 id="contact-details-heading" className="text-2xl font-extrabold text-slate-900">
            Contact Us
          </h2>
          <p className="mt-3 leading-7 text-slate-600">
            We&apos;re happy to help with your questions and enquiries.
          </p>

          <address className="mt-7 space-y-4 not-italic">
            <a
              href={`mailto:${officeEmail}`}
              className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-brand-primary/40"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-primary/10 text-brand-primary">
                <Mail size={21} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-slate-500">Office Mail</span>
                <span className="mt-1 block break-all font-bold text-slate-900">{officeEmail}</span>
              </span>
            </a>
            <a
              href={`tel:${officePhone}`}
              className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-brand-primary/40"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-primary/10 text-brand-primary">
                <Phone size={21} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-slate-500">Office Number</span>
                <span className="mt-1 block font-bold text-slate-900">{officePhone}</span>
              </span>
            </a>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Khagaul+Road+Near+Saguna+More+Patna"
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-brand-primary/40"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-primary/10 text-brand-primary">
                <MapPin size={21} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-slate-500">Office Address</span>
                <span className="mt-1 block font-bold leading-6 text-slate-900">{officeAddress}</span>
              </span>
            </a>
          </address>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-extrabold text-slate-900">Send Us a Message</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Fill out the form and your email app will open a message addressed to our office.
          </p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Your Name</span>
                <input
                  required
                  name="name"
                  autoComplete="name"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-primary focus:ring-3 focus:ring-brand-primary/15"
                  placeholder="Enter your name"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Email Address</span>
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-primary focus:ring-3 focus:ring-brand-primary/15"
                  placeholder="you@example.com"
                />
              </label>
            </div>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                Phone Number <span className="font-normal text-slate-500">(optional)</span>
              </span>
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-primary focus:ring-3 focus:ring-brand-primary/15"
                placeholder="Enter your phone number"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Message</span>
              <textarea
                required
                name="message"
                rows="5"
                className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-primary focus:ring-3 focus:ring-brand-primary/15"
                placeholder="How can we help you?"
              />
            </label>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-6 py-3 font-semibold text-white transition hover:bg-brand-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
            >
              <Send size={17} aria-hidden="true" />
              {submitted ? "Open Email App Again" : "Send Message"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
