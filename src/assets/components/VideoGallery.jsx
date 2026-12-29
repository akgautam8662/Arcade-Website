
const videos = [
  {
    id: 1,
    title: "Campus Life",
    description: "Explore our beautiful campus",
    image: "/images/campus.jpg",
    videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID_1",
  },
  {
    id: 2,
    title: "Annual Events",
    description: "Memorable moments from our events",
    image: "/images/events.jpg",
    videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID_2",
  },
  {
    id: 3,
    title: "Student Activities",
    description: "Learning beyond classrooms",
    image: "/images/students.jpg",
    videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID_3",
  },
  {
    id: 4,
    title: "College Events",
    description: "Celebrating talent and achievements",
    image: "/images/college-event.jpg",
    videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID_4",
  },
  {
    id: 5,
    title: "Innovation & AI",
    description: "Our students exploring technology",
    image: "/images/innovation.jpg",
    videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID_5",
  },
  {
    id: 6,
    title: "Cultural Fest",
    description: "A glimpse of cultural celebrations",
    image: "/images/fest.jpg",
    videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID_6",
  },
];

export default function VideoGallery() {
  const marqueeVideos = [...videos, ...videos];

  return (
    <section className="w-full overflow-hidden bg-white py-14 md:py-16">

      {/* Heading */}
      <div className="mb-10 px-4 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
          See it in Action
        </h2>

        <p className="mt-3 text-sm font-medium text-gray-500 sm:text-base md:text-lg">
          Watch videos of campus life, placements, events and more
        </p>
      </div>

      {/* Marquee */}
      <div className="group w-full overflow-hidden">

        <div
          className="flex w-max gap-5 px-3 md:gap-6
          animate-[videoMarquee_55s_linear_infinite]
          group-hover:[animation-play-state:paused]"
        >
          {marqueeVideos.map((video, index) => (
            <a
              key={`${video.id}-${index}`}
              href={video.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/card relative block h-[300px]
              w-[190px] shrink-0 overflow-hidden rounded-[24px]
              bg-slate-900 shadow-sm sm:h-[350px] sm:w-[220px]
              md:h-[390px] md:w-[240px]"
            >
              {/* Thumbnail */}
              <img
                src={video.image}
                alt={video.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full
                object-cover transition-transform duration-700
                group-hover/card:scale-110"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t
                from-slate-950 via-black/10 to-transparent"
              />

              {/* Play Button */}
              <div className="absolute inset-0 flex items-center
                justify-center">
                <div className="flex h-12 w-12 scale-75 items-center
                  justify-center rounded-full bg-white/90
                  text-blue-600 opacity-0 shadow-xl
                  transition-all duration-300
                  group-hover/card:scale-100
                  group-hover/card:opacity-100"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6 fill-current"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>

              {/* Video Details */}
              <div className="absolute bottom-0 left-0 w-full p-4">
                <h3 className="text-base font-bold text-white sm:text-lg">
                  {video.title}
                </h3>

                <p className="mt-1 line-clamp-2 text-xs
                  leading-relaxed text-white/75 sm:text-sm">
                  {video.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Animation */}
      <style>{`
        @keyframes videoMarquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-\\[videoMarquee_55s_linear_infinite\\] {
            animation: none !important;
          }
        }
      `}</style>

    </section>
  );
}
