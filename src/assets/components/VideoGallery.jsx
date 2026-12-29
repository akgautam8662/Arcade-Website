
import { useEffect, useRef, useState } from "react";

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
    {
    id: 6,
    title: "Cultural Fest",
    description: "A glimpse of cultural celebrations",
    image: "/images/fest.jpg",
    videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID_6",
  },  {
    id: 6,
    title: "Cultural Fest",
    description: "A glimpse of cultural celebrations",
    image: "/images/fest.jpg",
    videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID_6",
  },  {
    id: 6,
    title: "Cultural Fest",
    description: "A glimpse of cultural celebrations",
    image: "/images/fest.jpg",
    videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID_6",
  },  {
    id: 6,
    title: "Cultural Fest",
    description: "A glimpse of cultural celebrations",
    image: "/images/fest.jpg",
    videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID_6",
  },
];

export default function VideoGallery() {
  const galleryRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return undefined;

    const intervalId = window.setInterval(() => {
      const gallery = galleryRef.current;
      if (!gallery) return;

      if (gallery.scrollLeft + gallery.clientWidth >= gallery.scrollWidth - 1) {
        gallery.scrollLeft = 0;
      } else {
        gallery.scrollLeft += 1;
      }
    }, 25);

    return () => window.clearInterval(intervalId);
  }, [isHovered]);

  const scrollGallery = (direction) => {
    const gallery = galleryRef.current;
    const firstCard = gallery?.firstElementChild;
    if (!gallery || !firstCard) return;

    const gap = Number.parseFloat(window.getComputedStyle(gallery).columnGap) || 0;
    gallery.scrollBy({
      left: direction * (firstCard.getBoundingClientRect().width + gap),
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full overflow-hidden bg-white py-14 px-5 pt-14 pb-0 sm:px-8 sm:pt-16 lg:px-10">

      {/* Heading */}
      <div className="mb-10 px-4 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
          See it in Action
        </h2>

        <p className="mt-3 text-sm font-medium text-gray-500 sm:text-base md:text-lg">
          Watch videos of campus life, placements, events and more
        </p>
      </div>

      <div
        className="relative w-full"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <button
          type="button"
          onClick={() => scrollGallery(-1)}
          aria-label="Scroll videos left"
          className="absolute left-3 top-1/2 z-10 flex h-10 w-10
            -translate-y-1/2 items-center justify-center rounded-full
            border border-slate-200 bg-white/95 text-slate-700 shadow-md
            transition hover:bg-white focus-visible:outline
            focus-visible:outline-2 focus-visible:outline-offset-2
            focus-visible:outline-blue-600"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
            <path d="m15 18-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => scrollGallery(1)}
          aria-label="Scroll videos right"
          className="absolute right-3 top-1/2 z-10 flex h-10 w-10
            -translate-y-1/2 items-center justify-center rounded-full
            border border-slate-200 bg-white/95 text-slate-700 shadow-md
            transition hover:bg-white focus-visible:outline
            focus-visible:outline-2 focus-visible:outline-offset-2
            focus-visible:outline-blue-600"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
            <path d="m9 18 6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div
          ref={galleryRef}
          className="flex w-full gap-5 overflow-x-auto
            px-14 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
            md:gap-6"
        >
          {videos.map((video) => (
            <a
              key={video.id}
              href={video.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/card relative block h-[300px]
              w-[190px] shrink-0 overflow-hidden rounded-card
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

    </section>
  );
}
