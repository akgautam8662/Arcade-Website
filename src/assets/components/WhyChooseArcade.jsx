import background from "../images/background.png";

// Next.js returns an object for image imports, Vite/CRA return a string.
const url = (img) => img.src ?? img;

const FEATURES = [
  {
    title: ["Quality Education", "at Arcade"],
    text: "Get quality education with experienced faculty, student-focused teaching, and a supportive learning environment.",
  },
  {
    title: ["Industry-Relevant", "Curriculum"],
    text: "Learn through an updated, career-oriented curriculum designed to develop the skills required in today's industry.",
  },
  {
    title: ["Practical Exposure", "in Course"],
    text: "Gain hands-on experience through practical sessions, projects, and real-world learning activities.",
  },
  {
    title: ["Placement Support", "by Alumni"],
    text: "Get career guidance, placement assistance, and valuable industry insights to prepare for employment opportunities.",
  },
  {
    title: ["Student Credit", "Card Facility"],
    text: "Get guidance and support in accessing the Bihar Student Credit Card Scheme to help finance your higher education.",
  },
  {
    title: ["Kanya Utthan", "Yojana Facility"],
    text: "Eligible girl students can get guidance regarding the Mukhyamantri Kanya Utthan Yojana and its benefits.",
  },
  {
    title: ["Affiliated to", "Patliputra University"],
    text: "Proudly affiliated with Patliputra University, offering recognized undergraduate programmes.",
  },
  {
    title: ["Recognized by", "AICTE"],
    text: "Arcade Business College is recognized by AICTE, reflecting our commitment to quality education.",
  },
];

function FeatureCard({ number, title, text }) {
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-3xl border border-white bg-gradient-to-br from-white via-brand-primary-surface to-brand-primary-surface-strong p-6 text-left shadow-card ring-1 ring-brand-primary-bright/10 transition duration-300 hover:-translate-y-1.5 hover:shadow-card-hover motion-reduce:transform-none motion-reduce:transition-none sm:p-7">
      {/* Deep blue gradient that fades in on hover */}
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-brand-primary-bright via-brand-primary-dark to-brand-primary-deep opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Title on the left, number on the right */}
      <div className="relative flex items-start justify-between gap-3">
        <h3 className="min-w-0 text-lg font-extrabold leading-snug tracking-tight text-brand-primary-deep transition-colors duration-500 group-hover:text-white sm:text-heading-sm">
          {title[0]} <br />
          {title[1]}
        </h3>
        <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary-vivid to-brand-primary-dark text-lg font-extrabold text-white shadow-icon transition-colors duration-500 group-hover:from-white group-hover:to-brand-primary-pale group-hover:text-brand-primary-dark">
          {String(number).padStart(2, "0")}
        </span>
      </div>

      <span aria-hidden="true" className="relative mt-5 h-1 w-12 rounded-full bg-gradient-to-r from-brand-primary-bright to-brand-primary-light transition-all duration-500 group-hover:w-24" />

      <p className="relative mt-4 text-body-md leading-relaxed text-slate-600 transition-colors duration-500 group-hover:text-blue-50">
        {text}
      </p>
    </li>
  );
}

export default function WhyChooseArcade() {
  return (
    <section
      aria-labelledby="why-arcade-heading"
      className="relative isolate w-full overflow-hidden bg-gradient-to-b from-brand-primary-surface-soft via-brand-primary-surface-muted to-brand-primary-surface-subtle font-heading"
    >
      {/* Background image */}
      <img
        src={url(background)}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 -z-10 h-80 w-full object-cover object-right opacity-35 [mask-image:linear-gradient(to_bottom,black_85%,transparent)] xl:h-auto xl:opacity-100"
      />

      <div className="mx-auto max-w-[1672px] px-4 pb-20 pt-8 sm:px-6 sm:pb-24 lg:px-9">
        <header className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="hidden h-0.5 w-32 bg-gradient-to-r from-transparent to-blue-300 sm:block" />
            <p className="rounded-full border-2 border-blue-200 bg-white/80 px-6 py-2 text-sm font-bold text-brand-primary-dark sm:text-xl">
              Your Future Starts Here
            </p>
            <span className="hidden h-0.5 w-32 bg-gradient-to-l from-transparent to-blue-300 sm:block" />
          </div>

          <h2
            id="why-arcade-heading"
            className="mt-4 text-4xl font-extrabold tracking-tight text-brand-primary-deep sm:text-6xl 2xl:text-7xl"
          >
            Why Choose{" "}
            <span className="relative inline-block text-brand-primary-dark">
              Arcade?
              <svg aria-hidden="true" viewBox="0 0 200 16" preserveAspectRatio="none" className="absolute -bottom-2 left-[8%] h-2 w-[90%] text-brand-primary-bright sm:h-3">
                <path d="M2 13C60 3 130 1 198 5C130 6 65 9 2 13Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              </svg>
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base text-slate-600 sm:text-xl 2xl:text-2xl">
            Building brighter futures through quality education, practical
            learning, career opportunities, and student support.
          </p>

          <div aria-hidden="true" className="mt-4 flex items-center justify-center gap-3">
            <span className="h-0.5 w-20 bg-gradient-to-r from-transparent to-brand-primary-bright sm:w-36" />
            <svg viewBox="0 0 64 44" className="h-10 w-14">
              <path d="M32 2 62 15 32 28 2 15Z" fill="var(--theme-color-primary-dark)" />
              <path d="M16 23v11c8 9 24 9 32 0V23l-16 7Z" fill="var(--theme-color-primary-deepest)" />
              <path d="M32 15 52 20v17" fill="none" stroke="var(--theme-color-primary-medium)" strokeWidth="2.5" />
              <path d="m49 36h6l1 7h-8Z" fill="var(--theme-color-primary-medium)" />
            </svg>
            <span className="h-0.5 w-20 bg-gradient-to-l from-transparent to-brand-primary-bright sm:w-36" />
          </div>
        </header>

        <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {FEATURES.map((feature, index) => (
            <FeatureCard key={feature.title.join(" ")} number={index + 1} {...feature} />
          ))}
        </ul>
      </div>

      {/* Bottom wave */}
      <svg aria-hidden="true" viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute bottom-0 left-0 -z-10 h-16 w-full sm:h-24">
        <path d="M0 18C200 75 420 90 720 90H0Z M1440 8C1260 70 1000 90 720 90H1440Z" fill="var(--theme-color-primary-medium)" />
        <path d="M0 32C220 82 450 82 720 80C1000 78 1240 75 1440 24V90H0Z" fill="var(--theme-color-primary-dark)" />
      </svg>
    </section>
  );
}