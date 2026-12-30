
import { useState } from "react";
import {
  Palette,
  Trophy,
  Building2,
  Users,
  Play,
  ArrowUpRight,
  Sparkles,
  X,
} from "lucide-react";

const categories = [
  {
    id: "culture",
    name: "Art & Culture",
    icon: Palette,
    title: "Art & Culture",
    description:
      "The Art & Culture club brings together creative minds to showcase their artistic talents, celebrate traditions and express themselves.",
    stat: "1400+",
    statLabel: "Participants",
    images: [
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=900",
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900",
    ],
    videoImage:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1000",
    videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID_1",
  },
  {
    id: "sports",
    name: "Sports & Fitness",
    icon: Trophy,
    title: "Sports & Fitness",
    description:
      "Experience the thrill of competition and camaraderie at our Annual Sports Meet with opportunities to participate in various indoor and outdoor sports.",
    stat: "50+",
    statLabel: "Events",
    images: [
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900",
      "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?w=900",
    ],
    videoImage:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1000",
    videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID_2",
  },
  {
    id: "college-fest",
    name: "College Fest (Goonj)",
    icon: Building2,
    title: "College Fest – Goonj",
    description:
      "Celebrate creativity, talent and togetherness through exciting cultural performances, competitions and unforgettable campus celebrations.",
    stat: "2000+",
    statLabel: "Participants",
    images: [
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=900",
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=900",
    ],
    videoImage:
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1000",
    videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID_3",
  },
  {
    id: "seminars",
    name: "Seminars & Workshops",
    icon: Users,
    title: "Seminars & Workshops",
    description:
      "Participate in interactive seminars and workshops designed to enhance knowledge, develop practical skills and prepare students for professional careers.",
    stat: "40+",
    statLabel: "Workshops",
    images: [
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900",
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=900",
    ],
    videoImage:
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=1000",
    videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID_4",
  },
];

export default function CampusExperience() {
  const [activeCategory, setActiveCategory] = useState("culture");
  const [showVideo, setShowVideo] = useState(false);

  const activeData =
    categories.find((item) => item.id === activeCategory) ?? categories[0];

  return (
    <section
      id="campus-life"
      className="w-full overflow-hidden bg-white py-10 sm:py-14 lg:py-16"
    >
      {/* Full-width container with reduced side spacing */}
      <div className="mx-auto w-full max-w-none px-3 sm:px-4 md:px-5 lg:px-6 xl:px-8 2xl:px-10">

        {/* Heading */}
        <div className="mb-8 text-center sm:mb-10 lg:mb-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-brand-accent sm:text-sm">
            Explore Our Campus
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl md:text-5xl lg:text-section-title">
            Campus <span className="font-light italic">Life</span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-base">
            Beyond the Classroom, A Life Well Lived
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid w-full min-w-0 grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-5 xl:grid-cols-[250px_minmax(0,1fr)] xl:gap-6">

          {/* Category Sidebar */}
          <aside className="flex min-w-0 gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-3 lg:overflow-visible lg:pb-0">

            {categories.map((category) => {
              const CategoryIcon = category.icon;
              const isActive = activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  onClick={() => {
                    setActiveCategory(category.id);
                    setShowVideo(false);
                  }}
                  className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left transition-all duration-300 sm:px-4 lg:w-full ${
                    isActive
                      ? "bg-slate-950 text-white shadow-lg"
                      : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      isActive
                        ? "bg-white/15 text-white"
                        : "bg-white text-slate-500"
                    }`}
                  >
                    <CategoryIcon size={18} />
                  </span>

                  <span className="whitespace-nowrap text-xs font-semibold sm:text-sm">
                    {category.name}
                  </span>
                </button>
              );
            })}
          </aside>

          {/* Gallery Content */}
          <div className="min-w-0">

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">

              {/* Left Column */}
              <div className="flex min-w-0 flex-col gap-3 lg:gap-4">

                {/* Information Card */}
                <div className="relative flex min-h-[220px] flex-1 flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-purple-950 to-purple-800 p-5 text-white sm:min-h-[250px] sm:p-6 lg:min-h-[280px]">

                  <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-purple-500/20 blur-3xl" />

                  <div className="relative">
                    <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10">
                      <Sparkles size={19} className="text-amber-300" />
                    </div>

                    <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                      {activeData.title}
                    </h3>

                    <div className="mt-3 h-0.5 w-10 rounded-full bg-amber-400" />

                    <p className="mt-4 text-xs leading-relaxed text-white/75 sm:text-sm">
                      {activeData.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    className="relative mt-5 flex w-fit items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-xs font-semibold transition-all hover:bg-white hover:text-slate-950"
                  >
                    Read more
                    <ArrowUpRight size={14} />
                  </button>
                </div>

                {/* Statistics Card */}
                <div className="relative flex min-h-[115px] flex-col justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-rose-700 via-pink-700 to-orange-500 p-5 text-white sm:min-h-[130px]">

                  <div className="absolute -right-5 -top-8 h-28 w-28 rounded-full bg-white/10 blur-xl" />

                  <h3 className="relative text-3xl font-extrabold tracking-tight sm:text-4xl">
                    {activeData.stat}
                  </h3>

                  <p className="relative mt-1 text-xs font-medium text-white/90 sm:text-sm">
                    {activeData.statLabel}
                  </p>
                </div>
              </div>

              {/* Middle Column */}
              <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-1 sm:grid-rows-2 lg:gap-4">

                {activeData.images.slice(0, 2).map((image, index) => (
                  <div
                    key={image}
                    className="group relative min-h-[160px] overflow-hidden rounded-2xl bg-slate-100 sm:min-h-[180px] lg:min-h-0"
                  >
                    <img
                      src={image}
                      alt={`${activeData.name} ${index + 1}`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/10" />
                  </div>
                ))}
              </div>

              {/* Right Column - Video */}
              <div className="group relative min-h-[280px] overflow-hidden rounded-2xl bg-slate-900 sm:col-span-2 lg:col-span-1 lg:row-span-1 lg:min-h-[360px]">

                <img
                  src={activeData.videoImage}
                  alt={`${activeData.name} video`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                <button
                  type="button"
                  onClick={() => setShowVideo(true)}
                  aria-label={`Play ${activeData.name} video`}
                  className="absolute inset-0 flex flex-col items-center justify-center text-white"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/50 bg-white/20 backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-slate-950">
                    <Play size={26} fill="currentColor" />
                  </span>

                  <span className="mt-4 text-xs font-bold tracking-[2px]">
                    WATCH VIDEO
                  </span>
                </button>

                <div className="pointer-events-none absolute bottom-0 left-0 p-5 text-white">
                  <p className="text-xs font-medium text-white/75">
                    Discover more
                  </p>

                  <h3 className="mt-1 text-xl font-bold">
                    {activeData.name}
                  </h3>
                </div>
              </div>

              {/* Extra Gallery Images */}
              <div className="grid grid-cols-2 gap-3 sm:col-span-2 lg:col-span-3 lg:gap-4">

                {activeData.images.slice(2, 4).map((image, index) => (
                  <div
                    key={image}
                    className="group relative h-[150px] overflow-hidden rounded-2xl bg-slate-100 sm:h-[190px] md:h-[220px]"
                  >
                    <img
                      src={image}
                      alt={`${activeData.name} gallery ${index + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {showVideo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setShowVideo(false)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowVideo(false)}
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-white hover:text-black"
              aria-label="Close video"
            >
              <X size={22} />
            </button>

            <div className="aspect-video w-full">
              <iframe
                src={activeData.videoUrl.replace("watch?v=", "embed/")}
                title={`${activeData.name} video`}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
