
import { useState } from "react";
import {
  Palette,
  Trophy,
  Building2,
  Users,
  Play,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const categories = [
  {
    id: "culture",
    name: "Art & Culture",
    icon: Palette,
    title: "Art & Culture",
    description:
      "The Art & Culture club, a flagship initiative, brings together creative minds to showcase their artistic talents, celebrate traditions and express themselves.",
    stat: "1400+",
    statLabel: "Participants",
    images: [
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=700",
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=700",
    ],
    videoImage:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900",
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
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=700",
      "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?w=700",

    ],
    videoImage:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900",
    videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID_2",
  },
  {
    id: "College Fest",
    name: "College Fest (Goonj)",
    icon: Building2,
    title: "Home Away From Home",
    description:
      "State-of-the-art residential facilities providing a comfortable and secure environment for all students on campus.",
    stat: "2000+",
    statLabel: "Hostel Beds",
    images: [
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=700",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=700",
    ],
    videoImage:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=900",
    videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID_3",
  },
  {
    id: "Seminars",
    name: "Seminars & Workshops",
    icon: Users,
    title: "Student Communities",
    description:
      "Join diverse student organizations and clubs to develop leadership skills and network with peers globally.",
    stat: "40+",
    statLabel: "Active Clubs",
    images: [
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=700",
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=700",
    ],
    videoImage:
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=900",
    videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID_4",
  },
];

export default function CampusExperience() {
  const [activeCategory, setActiveCategory] = useState("culture");

  const [showVideo, setShowVideo] = useState(false);

  const activeData = categories.find(
    (item) => item.id === activeCategory
  ) ?? categories[0];

  return (
    <section id="campus-life" className="w-full overflow-hidden bg-white py-16 sm:py-20 lg:py-24">

      <div className="mx-auto max-w-[1450px] px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-10 text-center lg:mb-14">

          <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl md:text-5xl lg:text-section-title">
            Campus <span className="font-light italic">Life</span>
            <br className="hidden sm:block" />
            <span className="text-brand-accent">Beyond the Classroom, A Life Well Lived</span>
          </h2>

        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[230px_minmax(0,1fr)] xl:grid-cols-[250px_minmax(0,1fr)]">

          {/* Sidebar */}
          <aside className="flex gap-2 overflow-x-auto pb-3 lg:flex-col lg:gap-3 lg:overflow-visible lg:pb-0">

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

          {/* Content */}
          <div className="min-w-0">

            {/* Gallery Grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr]">

              {/* Left Column */}
              <div className="flex flex-col gap-3">

                {/* Information Card */}
                <div className="relative flex min-h-[200px] flex-1 flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-purple-950 to-purple-800 p-5 text-white sm:min-h-[225px] sm:p-6">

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

                  <button className="relative mt-5 flex w-fit items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-xs font-semibold transition-all hover:bg-white hover:text-slate-950">
                    Read more
                    <ArrowUpRight size={14} />
                  </button>

                </div>

                {/* Statistics Card */}
                <div className="relative flex min-h-[115px] flex-col justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-rose-700 via-pink-700 to-orange-500 p-5 text-white sm:min-h-[120px]">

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
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-1 sm:grid-rows-2">

                {activeData.images.slice(0, 2).map((image, index) => (
                  <div
                    key={image}
                    className="group relative min-h-[150px] overflow-hidden rounded-2xl bg-slate-100 sm:min-h-[170px] lg:min-h-0"
                  >

                    <img
                      src={image}
                      alt={`${activeData.name} ${index + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/10" />

                  </div>
                ))}

              </div>

              {/* Right Column - Video */}
              <div className="group relative min-h-[300px] overflow-hidden rounded-2xl bg-slate-900 sm:col-span-2 sm:min-h-[300px] lg:col-span-1 lg:row-span-1 lg:min-h-[360px]">

                <img
                  src={activeData.videoImage}
                  alt={`${activeData.name} video`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                <button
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

              {/* Extra Gallery Images - Full Width */}
              <div className="grid grid-cols-2 gap-3 sm:col-span-2 lg:col-span-3 lg:grid-cols-2">

                {activeData.images.slice(2, 4).map((image, index) => (
                  <div
                    key={image}
                    className="group relative h-[150px] overflow-hidden rounded-2xl bg-slate-100 sm:h-[190px]"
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
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setShowVideo(false)}
        >

          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-black"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              onClick={() => setShowVideo(false)}
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-2xl text-white hover:bg-white hover:text-black"
              aria-label="Close video"
            >
              ×
            </button>

            <div className="aspect-video w-full">

              <iframe
                src={activeData.videoUrl.replace(
                  "watch?v=",
                  "embed/"
                )}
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
