import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

const images = [
  "/images/college1.webp",
  "/images/college2.webp",
  "/images/college3.webp",
  "/images/college4.webp",
  "/images/college5.webp",
  "/images/college6.webp",
  "/images/college7.webp",
  "/images/college8.webp",
  "/images/college9.webp",
  "/images/college10.webp",
];

export default function AboutCollege() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="w-full bg-white py-6 sm:py-8 lg:py-10">
      {/* Full width container */}
      <div className="w-full px-3 sm:px-5 md:px-6 lg:px-8 xl:px-10">
        <div className="grid w-full grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-8 lg:gap-10 xl:gap-12">
          {/* LEFT SIDE - IMAGE SLIDER */}
          <div className="relative w-full min-w-0">
            <div className="group relative h-[260px] overflow-hidden rounded-xl sm:h-[350px] md:h-[380px] lg:h-[450px] xl:h-[500px]">
              {images.map((image, index) => (
                <img
                  key={image}
                  src={image}
                  alt={`Arcade Business College ${index + 1}`}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                    current === index ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

              {/* Image Counter */}
              <div className="absolute bottom-4 left-4 rounded-md bg-white/90 px-3 py-2 text-xs font-bold text-slate-800">
                {String(current + 1).padStart(2, "0")} / 10
              </div>

              {/* Slider Buttons */}
              <div className="absolute bottom-4 right-4 flex gap-2">
                <button
                  onClick={prevSlide}
                  aria-label="Previous image"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-800 shadow-md transition hover:bg-blue-700 hover:text-white sm:h-11 sm:w-11"
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  onClick={nextSlide}
                  aria-label="Next image"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-800 shadow-md transition hover:bg-blue-700 hover:text-white sm:h-11 sm:w-11"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            {/* Slider Indicators */}
            <div className="mt-4 flex justify-center gap-1.5">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    current === index ? "w-7 bg-blue-700" : "w-1.5 bg-slate-300"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* RIGHT SIDE - CONTENT */}
          <div className="flex w-full min-w-0 flex-col">
            {/* Label */}
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#0b3a9e]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0b3a9e] sm:text-sm">
                About Our College
              </span>
            </div>

            {/* Heading */}
            {/* <h2 className="text-2xl font-bold leading-tight text-slate-900 sm:text-3xl lg:text-4xl xl:text-[42px]">
              Building Futures Through
              <span className="mt-1 block text-blue-700">
                Quality Education
              </span>
            </h2> */}

            {/* Paragraphs */}
            <div className="mt-4 space-y-3 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8 text-justify">
              <p>
                Established in 2012, Arcade Business College is committed to
                providing quality education in the fields of Information
                Technology and Management. Located at Saguna More, Patna, we aim
                to create a strong academic foundation for every student.
              </p>

              <p>
                Our college offers undergraduate programmes in BCA and BBA,
                supported by experienced faculty, modern infrastructure,
                practical learning opportunities and an industry-oriented
                curriculum that prepares students for professional challenges.
              </p>

              <p>
                Affiliated with Patliputra University and recognized by AICTE,
                Arcade Business College focuses on academic excellence,
                personality development, extracurricular activities and career
                opportunities to help students build a successful future.
              </p>
            </div>

            {/* Bottom Content */}
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0b3a9e] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                Discover More
                <ArrowUpRight size={17} />
              </Link>

              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-[#0b3a9e] sm:text-3xl">
                  2012
                </span>

                <span className="text-xs leading-5 text-slate-500 sm:text-sm">
                  Established
                  <br />
                  Academic Excellence
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
