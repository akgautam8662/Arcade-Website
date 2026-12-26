const HIGHLIGHTS = [
  {
    label: 'AFFILIATION',
    title: 'Patliputra University',
    description: 'Affiliated to Patliputra University',
  },
  {
    label: 'RECOGNITION',
    title: 'AICTE',
    description: 'Recognised by AICTE',
  },
  {
    label: 'PROGRAMS IN PATNA',
    title: 'BCA & BBA',
    description: 'Build your future with undergraduate programs in Patna',
  },
]

function CollegeHighlightCard({ label, title, description }) {
  return (
    <article className="px-5 py-5 text-center sm:px-7">
      <p className="mb-3 text-2xl font-extrabold leading-tight text-[#0d47a1] sm:text-3xl">
        {title}
      </p>
      <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">
        {label}
      </h3>
      <span className="mx-auto my-2 block h-0.5 w-10 bg-[#fca311]" aria-hidden="true" />
      <p className="text-sm leading-relaxed text-slate-700">{description}</p>
    </article>
  )
}

export default function CollegeHighlights() {
  return (
    <section
      aria-labelledby="college-highlights-title"
      className="bg-white px-5 py-14 sm:px-8 sm:py-16 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 text-center sm:mb-10">
          <h2
            id="college-highlights-title"
            className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
          >
            Choose Excellence at <span className="text-[#0d47a1]">Arcade</span>
          </h2>
          <p className="mt-3 text-lg font-semibold text-slate-700 sm:text-xl">
            Career-focused education in Patna
          </p>
        </header>
        <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {HIGHLIGHTS.map((highlight) => (
            <CollegeHighlightCard key={highlight.label} {...highlight} />
          ))}
        </div>
      </div>
    </section>
  )
}
