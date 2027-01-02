const awardImages = [
  {
    src: "https://abcollege.in/wp-content/uploads/2027/01/National-Education-Excellence-Award-2014.png",
    alt: "National Education Excellence Award 2014",
    caption: "National Education Excellence Award 2014",
  },
  {
    src: "https://abcollege.in/wp-content/uploads/2027/01/CSR-Awards.png",
    alt: "ABP News CSR Awards 2016",
    caption: "ABP News CSR Awards 2016",
  },
  {
    src: "https://abcollege.in/wp-content/uploads/2027/01/National-Education-Award.png",
    alt: "National Education Award",
    caption: "National Education Award",
  },
  {
    src: "https://abcollege.in/wp-content/uploads/2027/01/National-Education-Excellence-Award.png",
    alt: "National Education Excellence Award",
    caption: "National Education Excellence Award",
  },
];

export default function Award() {
  return (
    <section
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
      aria-labelledby="award-gallery-heading"
    >
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
          Celebrating achievement
        </p>
        <h2
          id="award-gallery-heading"
          className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
        >
          Award Ceremony
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {awardImages.map((image) => (
          <figure
            key={image.src}
            className="relative aspect-[3/4] overflow-hidden rounded-lg border border-slate-200 bg-slate-100 shadow-sm"
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent px-3 pb-3 pt-10 text-sm font-semibold text-white">
              {image.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
