
import { Award } from "lucide-react";
import {images} from "../data/images.js";

const alumni = [
  { id: 1, image: images.alumni.student1 },
  { id: 2, image: images.alumni.student1 },
  { id: 3, image: images.alumni.student1 },
  { id: 4, image: images.alumni.student1 },
  { id: 5, image: images.alumni.student1 },
];

function AlumniCard({ person }) {
  return (
    <article className="group w-[72vw] min-w-[190px] max-w-[250px] shrink-0 overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:w-[250px]">

      <div className="relative aspect-[3/4] w-full overflow-hidden">
        <img
          src={person.image}
          alt={`Arcade Business College placed student ${person.id}`}
          width={600}
          height={800}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </div>

    </article>
  );
}

export default function StarAlumni() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-10 sm:py-14 lg:py-16">

      {/* Marquee Animation */}
      <style>{`
        @keyframes alumni-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .alumni-track {
          display: flex;
          width: max-content;
          animation: alumni-marquee 35s linear infinite;
          will-change: transform;
        }

        .alumni-track:hover {
          animation-play-state: paused;
        }

        @media (max-width: 640px) {
          .alumni-track {
            animation-duration: 28s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .alumni-track {
            animation: none;
          }
        }
      `}</style>

      {/* Full Width Container */}
      <div className="relative mx-auto w-full max-w-none px-4 sm:px-6 lg:px-8 xl:px-10">

        {/* Main Grid */}
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[0.9fr_1.5fr] lg:gap-4 xl:gap-6">

          {/* LEFT SECTION */}
          <div className="relative z-10 w-full lg:max-w-none lg:pr-0">

            {/* Label */}
            <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-xs font-semibold text-red-600 sm:text-sm">
              <Award size={16} />
              Our Pride
            </span>

            {/* Heading */}
            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-gray-950 sm:text-4xl md:text-5xl lg:text-[52px]">
              Our Placed Students
            </h2>

            {/* Divider */}
            <div className="mt-5 h-1 w-16 rounded-full bg-red-600" />

            {/* Description */}
            <p className="mt-5 w-full text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
              Each year, Arcade’s BCA and BBA students transition
              seamlessly from academic life into leading roles
              across information technology, consulting, finance,
              and corporate management. With a strong track record
              of campus placements across top visiting companies,
              our graduates stand as a testament to the institution’s
              commitment to career readiness and excellence.
            </p>

            {/* Tagline */}
            <p className="mt-5 text-sm font-semibold text-gray-900 sm:text-base">
              Celebrating success. Inspiring futures.
            </p>

          </div>

          {/* RIGHT SECTION - AUTO MARQUEE */}
          <div className="relative min-w-0 overflow-hidden">

            {/* Left Fade */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:w-14" />

            {/* Right Fade */}
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent sm:w-14" />

            {/* Moving Track */}
            <div className="alumni-track py-5">

              {/* Original Images */}
              <div className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5">
                {alumni.map((person) => (
                  <AlumniCard
                    key={person.id}
                    person={person}
                  />
                ))}
              </div>

              {/* Duplicate Images for Seamless Loop */}
              <div
                className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5"
                aria-hidden="true"
              >
                {alumni.map((person) => (
                  <AlumniCard
                    key={`duplicate-${person.id}`}
                    person={person}
                  />
                ))}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
