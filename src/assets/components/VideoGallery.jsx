
import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const videos = [
  {
    id: 1,
    title: "Campus Life",
    description: "Explore our beautiful campus",
    videoUrl: "https://abcollege.in/wp-content/uploads/2027/01/The-Leaders-of-Tomorrow-Begin-by-Finding-Their-Voice-Today-🇮🇳🎙️Ideas-perspectives-and-meaningf.mp4",
  },
  {
    id: 2,
    title: "Annual Events",
    description: "Memorable moments from our events",
    videoUrl: "https://abcollege.in/wp-content/uploads/2027/01/A-Better-Future-Begins-with-the-Right-Choice-Your-college-journey-is-more-than-earning-a-degree.mp4",
  },
  {
    id: 3,
    title: "Student Activities",
    description: "Learning beyond classrooms",
    videoUrl: "https://abcollege.in/wp-content/uploads/2027/01/A-step-closer-to-dreams-and-professional-successArcade-Business-College-Patna-organised-a-Meg.mp4",
  },
  {
    id: 4,
    title: "College Events",
    description: "Celebrating talent and achievements",
    videoUrl: "https://abcollege.in/wp-content/uploads/2027/01/A-world-of-knowledge-ideas-and-endless-possibilities-awaits-The-library-at-Arcade-Business-Col.mp4",
  },
  {
    id: 5,
    title: "Innovation & AI",
    description: "Our students exploring technology",
    videoUrl: "https://abcollege.in/wp-content/uploads/2027/01/Confidence-Takes-Centre-Stage-💫From-stylish-ramp-walks-to-शानदार-performances-our-students-sho.mp4",
  },
  {
    id: 6,
    title: "Cultural Fest",
    description: "A glimpse of cultural celebrations",
    videoUrl: "https://abcollege.in/wp-content/uploads/2027/01/Diwali-Festa-2026-Rangoli-Activity-Arcade-Business-College-Patna-✨🪔A-celebration-of-lights.mp4",
  },
    {
    id: 7,
    title: "Cultural Fest",
    description: "A glimpse of cultural celebrations",
    videoUrl: "https://abcollege.in/wp-content/uploads/2027/01/Glimpses-of-an-evening-filled-with-music-dance-and-endless-fun-at-Arcade-Business-College-💃🕺F.mp4",
  },  {
    id: 8,
    title: "Cultural Fest",
    description: "A glimpse of cultural celebrations",
    videoUrl: "https://abcollege.in/wp-content/uploads/2027/01/Music-dance-fun-and-unlimited-excitement-–-its-almost-time-for-GOONJ-2026-💃🎶From-thrilling-l.mp4",
  },  {
    id: 9,
    title: "Cultural Fest",
    description: "A glimpse of cultural celebrations",
    videoUrl: "https://abcollege.in/wp-content/uploads/2027/01/शब्द-संवेदनाएँ-और-कविता-की-खूबसूरत-शामहिंदी-पखवाड़ा-के-अवसर-पर-आरकेड-बिजनेस-कॉलेज-पटना-मे.mp4",
  },  {
    id: 10,
    title: "Cultural Fest",
    description: "A glimpse of cultural celebrations",
    videoUrl: "https://abcollege.in/wp-content/uploads/2027/01/सही-मार्गदर्शन-और-निरंतर-सहयोग-से-सपनों-को-मिलती-है-सफलता-की-नई-उड़ान-🎓Success-is-not-defined-b.mp4",
  },
];

function getInstagramEmbedUrl(videoUrl) {
  const url = new URL(videoUrl);
  const reelId = url.pathname.split("/").filter(Boolean).at(-1);
  return `https://www.instagram.com/reel/${reelId}/embed/`;
}

function VideoCard({ video, isDuplicate = false }) {
  const [isMuted, setIsMuted] = useState(true);
  const isDirectVideo = /\.(mp4|webm|ogg)(?:$|[?#])/i.test(video.videoUrl);
  const cardClassName =
    "relative h-[300px] w-[190px] shrink-0 overflow-hidden rounded-lg bg-slate-950 shadow-sm sm:h-[350px] sm:w-[220px] md:h-[390px] md:w-[240px]";

  return (
    <article className={cardClassName} aria-hidden={isDuplicate || undefined}>
      {isDirectVideo ? (
        <>
          <video
            src={video.videoUrl}
            autoPlay
            muted={isMuted}
            loop
            playsInline
            preload="metadata"
            aria-label={video.title}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={() => setIsMuted((muted) => !muted)}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
            title={isMuted ? "Unmute video" : "Mute video"}
            className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-full bg-black/70 text-white shadow-lg transition hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            tabIndex={isDuplicate ? -1 : undefined}
          >
            {isMuted ? <VolumeX size={19} /> : <Volume2 size={19} />}
          </button>
        </>
      ) : (
        <iframe
          title={`${video.title} Instagram reel`}
          src={getInstagramEmbedUrl(video.videoUrl)}
          loading="lazy"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          tabIndex={isDuplicate ? -1 : undefined}
          className="h-full w-full border-0"
        />
      )}
    </article>
  );
}

export default function VideoGallery() {
  const galleryRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const loopedVideos = [...videos, ...videos];

  useEffect(() => {
    if (isHovered) return undefined;

    const intervalId = window.setInterval(() => {
      const gallery = galleryRef.current;
      if (!gallery) return;

      const firstCard = gallery.children[0];
      const firstRepeatedCard = gallery.children[videos.length];
      if (!firstCard || !firstRepeatedCard) return;

      const loopPoint = firstRepeatedCard.offsetLeft - firstCard.offsetLeft;
      if (loopPoint > 0 && gallery.scrollLeft >= loopPoint) {
        gallery.scrollLeft -= loopPoint;
      }

      gallery.scrollLeft += 1;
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
          {loopedVideos.map((video, index) => (
            <VideoCard
              key={`${video.id}-${index}`}
              video={video}
              isDuplicate={index >= videos.length}
            />
          ))}
        </div>
      </div>

    </section>
  );
}
