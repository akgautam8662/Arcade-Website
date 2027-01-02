import { ArrowUpRight, MapPin } from "lucide-react";

const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=Arcade+Business+College+Saguna+More+Patna";
const mapEmbedUrl =
  "https://maps.google.com/maps?q=25.6101091%2C85.0416692&z=15&output=embed";

export default function CollegeMap() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" aria-labelledby="college-location-heading">
      <div className="mb-7 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
          Find us
        </p>
        <h2 id="college-location-heading" className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Visit Arcade Business College
        </h2>
        <p className="mt-3 leading-7 text-slate-600">
          Find the campus on Khagaul Road near Saguna More, opposite St. Karen&apos;s School, Patna.
        </p>
      </div>

      <div className="college-map-perspective">
        <div className="college-map-card overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
          <div className="grid md:grid-cols-[1.25fr_0.75fr]">
            <div className="relative min-h-[300px] bg-slate-200 sm:min-h-[380px]">
              <iframe
                title="Map to Arcade Business College in Saguna More, Patna"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>

            <div className="flex flex-col justify-center bg-white p-6 sm:p-8 lg:p-10">
              <div className="grid size-12 place-items-center rounded-2xl bg-brand-primary/10 text-brand-primary">
                <MapPin size={24} aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-slate-900">Saguna More Campus</h3>
              <address className="mt-3 text-sm not-italic leading-6 text-slate-600">
                Khagaul Road,<br />
                Opposite St. Karen&apos;s School,<br />
                Saguna More, Patna, Bihar 801503
              </address>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-brand-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
              >
                Get directions <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
