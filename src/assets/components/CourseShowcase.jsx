
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

// Course Data
const courses = [
  {
    code: "BBA",
    category: "Business & Management",
    name: "Bachelor of Business Administration",
    description:
      "Explore business, management, communication and organisational concepts through an undergraduate programme.",

    // BBA Image
    image:
      "https://abcollege.in/wp-content/uploads/2027/01/DSC_0476.JPG.png",

    href: "/courses/bba",
  },

  {
    code: "BCA",
    category: "COMPUTER & TECHNOLOGY",
    name: "Bachelor of Computer Applications",
    description:
      "Build a foundation in computer applications, programming and information technology.",

    // BCA Image - Replace with your actual BCA image URL
    image:
      "https://abcollege.in/wp-content/uploads/2027/01/course-bba.png",

    href: "/courses/bca",
  },
];

// Individual Course Card
function CourseCard({ course }) {
  return (
    <article
      className="
        relative mt-24 sm:mt-28
        rounded-2xl
        border border-slate-200
        bg-white
        px-5 pb-7 pt-36
        shadow-xl
        sm:px-7 sm:pt-40
        lg:px-8
      "
    >
      {/* Student Image */}
      <div
        className="
          absolute
          -top-44 sm:-top-48 lg:-top-52
          left-1/2
          z-10
          h-[270px] sm:h-[320px] lg:h-[360px]
          w-[96%]
          -translate-x-1/2
        "
      >
        <img
          src={course.image}
          alt={`${course.code} students at Arcade Business College`}
          loading="lazy"
          className="
            h-full w-full
            object-contain
            object-bottom
          "
        />

        {/* White Gradient Bottom Effect */}
        <div
          className="
            pointer-events-none
            absolute inset-x-0 bottom-0
            h-20 sm:h-24
            bg-gradient-to-t
            from-white
            via-white/80
            to-transparent
          "
        />
      </div>

      {/* Course Details */}
      <div className="relative z-20">

        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          {course.category}
        </p>

        <h3 className="mt-2 font-serif text-3xl font-medium text-slate-950 sm:text-4xl">
          {course.code}
        </h3>

        <h4 className="mt-1 font-serif text-xl leading-tight text-slate-900 sm:text-2xl">
          {course.name}
        </h4>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          {course.description}
        </p>

        {/* Discover Button */}
        <Link
          to={course.href}
          className="
            mt-5
            inline-flex items-center gap-1
            font-serif text-lg sm:text-xl
            text-slate-950
            underline underline-offset-4
            transition-colors
            hover:text-blue-700
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-blue-700
          "
        >
          Discover {course.code}
          <ArrowUpRight size={21} aria-hidden="true" />
        </Link>

      </div>
    </article>
  );
}

// Main Component
export default function CourseShowcase() {
  return (
    <section
      className="
        w-full
        overflow-hidden
        px-4 py-16
        sm:px-6 sm:py-20
        lg:px-10
      "
    >
      {/* Section Heading */}
      <header className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
{/* 
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
          Find Your Path
        </p> */}

        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0b3a9e] sm:text-4xl lg:text-5xl">
          Explore Our Programmes
        </h2>

        <p className="mt-3 text-sm leading-6  sm:text-base">
          Choose a course that fits your interests and career goals.
        </p>

      </header>

      {/* Responsive Course Grid */}
      <div
        className="
          mx-auto
          grid w-full max-w-6xl
          grid-cols-1
          gap-x-10 gap-y-16
          sm:gap-y-20
          md:grid-cols-2
          lg:gap-x-14
        "
      >
        {courses.map((course) => (
          <CourseCard
            key={course.code}
            course={course}
          />
        ))}
      </div>

    </section>
  );
}
