import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const headerImages = [
  "https://abcollege.in/wp-content/uploads/2025/01/473585690_900427465593980_9033738259901627484_n.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/DSC_5825-scaled.jpg",
  "https://abcollege.in/wp-content/uploads/2027/01/DSC_7793-scaled.jpg",
  "https://abcollege.in/wp-content/uploads/2027/01/DSC_2701-scaled.jpg",
  "https://abcollege.in/wp-content/uploads/2027/01/DSC_2728-scaled.jpg",
  "https://abcollege.in/wp-content/uploads/2027/01/DSC_2757-scaled.jpg",
  "https://abcollege.in/wp-content/uploads/2024/07/Sonu-Sharma-12-03-20227-scaled-1.png",
  "https://abcollege.in/wp-content/uploads/2027/01/DSC_3341-scaled.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/DSC_6217-scaled.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/DSC_5942-scaled.jpg",
  "https://abcollege.in/wp-content/uploads/2024/08/13.png",
  "https://abcollege.in/wp-content/uploads/2024/08/8.png",
  "https://abcollege.in/wp-content/uploads/2024/08/5.png",
  "https://abcollege.in/wp-content/uploads/2024/08/2.png",
  "https://abcollege.in/wp-content/uploads/2027/01/DSC_7052-scaled.jpg",
];

export default function NavigationPageTemplate({
  title,
  eyebrow = "Arcade Business College",
  intro,
  facts = [],
  sections = [],
  sectionColumns = 1,
  image,
  note,
  children,
}) {
  const [activeHeaderImage, setActiveHeaderImage] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const intervalId = window.setInterval(() => {
      setActiveHeaderImage((current) => (current + 1) % headerImages.length);
    }, 6000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <main className="bg-slate-50">
      <header className="relative isolate min-h-[75vh] overflow-hidden text-white lg:min-h-[85vh]">
        {headerImages.map((src, index) => (
          <img
            key={src}
            src={src}
            alt=""
            aria-hidden="true"
            loading={index === 0 ? "eager" : "lazy"}
            className={`pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-[center_15%] transition-opacity duration-1000 ${
              activeHeaderImage === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-slate-950/60 via-slate-950/40 to-slate-950/55"
        />
        <div className="relative z-10 mx-auto flex min-h-[75vh] w-full max-w-7xl flex-col justify-between px-4 pt-14 pb-20 sm:px-6 sm:pt-20 sm:pb-24 lg:min-h-[85vh] lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-300">
            {eyebrow}
          </p>

          <div className="mt-auto">
            <h1 className="mt-3 max-w-4xl text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            {intro && (
              <p className="mt-5 max-w-3xl text-base leading-7 text-blue-50 sm:text-lg">
                {intro}
              </p>
            )}
            {facts.length > 0 && (
              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {facts.map(({ label, value }) => (
                  <div key={label} className="rounded-xl border border-white/15 bg-slate-950/25 p-4 backdrop-blur-sm">
                    <p className="text-xs font-semibold uppercase tracking-wide text-blue-100">{label}</p>
                    <p className="mt-1 text-lg font-bold text-white">{value}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-5 z-20 sm:bottom-7">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2" aria-label="Choose header image">
              {headerImages.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  aria-label={`Show header image ${index + 1}`}
                  aria-pressed={activeHeaderImage === index}
                  onClick={() => setActiveHeaderImage(index)}
                  className={`h-2.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                    activeHeaderImage === index ? "w-8 bg-amber-300" : "w-2.5 bg-white/70 hover:bg-white"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous header image"
                onClick={() =>
                  setActiveHeaderImage((current) => (current - 1 + headerImages.length) % headerImages.length)
                }
                className="grid size-11 place-items-center rounded-full border border-white/40 bg-slate-950/25 text-white transition hover:bg-white hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next header image"
                onClick={() =>
                  setActiveHeaderImage((current) => (current + 1) % headerImages.length)
                }
                className="grid size-11 place-items-center rounded-full border border-white/40 bg-slate-950/25 text-white transition hover:bg-white hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {children}

      {(sections.length > 0 || image || note) && (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className={sectionColumns === 2 ? "grid grid-cols-1 gap-6 lg:grid-cols-2" : "space-y-6"}>
          {sections.map(({ title: sectionTitle, body, paragraphs, items, image: sectionImage, icon: Icon }) => {
            const cardClassName = sectionColumns === 2
              ? "group relative h-full overflow-hidden rounded-3xl border border-white bg-gradient-to-br from-white via-white to-blue-50 p-6 shadow-xl ring-1 ring-brand-primary/10 transition-shadow duration-300 hover:shadow-2xl sm:p-8"
              : "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8";

            return (
              <section
                key={sectionTitle}
                className={cardClassName}
              >
                {sectionImage && (
                  <div className="relative -mx-6 -mt-6 mb-6 h-48 overflow-hidden sm:-mx-8 sm:-mt-8">
                    <img
                      src={sectionImage.src}
                      alt={sectionImage.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />
                    {sectionImage.label && (
                      <p className="absolute bottom-4 left-6 max-w-[75%] text-sm font-semibold text-white drop-shadow sm:left-8">
                        {sectionImage.label}
                      </p>
                    )}
                    {Icon && (
                      <div className="absolute right-4 top-4 grid size-12 place-items-center rounded-2xl border border-white/50 bg-white/85 text-brand-primary shadow-xl backdrop-blur-sm">
                        <Icon size={23} aria-hidden="true" />
                      </div>
                    )}
                  </div>
                )}
                {Icon && !sectionImage && (
                  <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-blue-100 to-amber-100 text-brand-primary shadow-inner">
                    <Icon size={21} aria-hidden="true" />
                  </div>
                )}
                <h2 className={sectionColumns === 2 ? "text-2xl font-extrabold tracking-tight text-slate-900" : "text-xl font-bold text-slate-900"}>
                  {sectionTitle}
                </h2>
                {sectionColumns === 2 && (
                  <div className="mt-3 h-1 w-14 rounded-full bg-gradient-to-r from-brand-primary to-amber-400" />
                )}
                {body && <p className="mt-3 leading-7 text-slate-600">{body}</p>}
                {paragraphs?.map(({ id, content }) => (
                  <p key={id} className="mt-3 leading-7 text-slate-600">{content}</p>
                ))}
                {items?.length > 0 && (
                  <ul className="mt-4 space-y-3">
                    {items.map((item) => (
                      <li key={item} className="flex gap-3 leading-6 text-slate-600">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-primary" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
            {image && (
              <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5">
                <img src={image.src} alt={image.alt} className="mx-auto h-auto max-h-[42rem] w-full rounded-lg object-contain" />
                <figcaption className="px-2 pt-3 text-sm text-slate-500">{image.caption}</figcaption>
              </figure>
            )}
            {note && (
              <p className="rounded-xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-6 text-amber-900">
                {note}
              </p>
            )}
          </div>

        </div>
      )}
    </main>
  );
}
