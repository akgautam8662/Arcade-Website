const clippings = [
  "https://abcollege.in/wp-content/uploads/2025/02/Untitled-design-14-1.png",
  "https://abcollege.in/wp-content/uploads/2025/02/Untitled-design-16.png",
  "https://abcollege.in/wp-content/uploads/2025/02/Untitled-design-17.png",
  "https://abcollege.in/wp-content/uploads/2025/02/paper-1.png",
  "https://abcollege.in/wp-content/uploads/2025/02/paper-4.png",
  "https://abcollege.in/wp-content/uploads/2025/02/Untitled-design-10.png",
  "https://abcollege.in/wp-content/uploads/2025/02/Untitled-design-14.png",
  "https://abcollege.in/wp-content/uploads/2024/09/457493855_807563781547016_1880255598158403729_n.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/456514678_803132891990105_4837343629068081223_n.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/452869667_786521203651274_2663452838008162251_n.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/Untitled-design-10.png",
  "https://abcollege.in/wp-content/uploads/2024/09/VIVEK-SE-KAR-SAKTE-HAI-SAVAY-KI-NIYANTRAN.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/Videsh-me-padhai-se-pahle-ye-test-jaruri.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/saririk-akshamta-ek-visvas-hai.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/samay-sthai-nahi-hota.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/samadhan-nikalna-hai-to-najariya-badaliye.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/safalta-ke-liye-jaruri-hai-junoon.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/pratibha-aur-mehnat-se-milta-hai-mukam.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/PHD-ke-bad-professor-pad-ki-ye-hogi-rah.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/NIOS-ka-vikalp-apnaye.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/NEET-Pariksha-ki-tayari.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/naukari-ke-sath-kar-sakte-hai-ignu-se-MBA.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/mMBBS-ke-bad-sarkari-seva-ki-rah.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/MCA-course-me-AIE-hota-hai-pramukh-visaya.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/Manthan-se-nikalta-hai-samasya-ka-hal.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/maa-baap-ka-karz-koi-utar-nahi-sakta.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/kisi-ko-kamtar-aakna-galt.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/kendra-vidyalay-me-padhna-hai-to-kare-ctet.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/IT-me-jana-ho-to-BCA-karna-hai-behtar.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/IIM-me-dakhile-ke-liye-IPMAT-Jaruri.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/hausale-se-milegi-jeet.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/GATE-parksha-se-khule-enginnering-ke-kai-avsar.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/ek-parksha-se-DC-MMU-AND-BHU.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/ek-hi-pariksha-se-milega-PHD-me-dakhila.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/aapki-pehchan-apki-sangat.jpg",
  "https://abcollege.in/wp-content/uploads/2024/09/AAI-karati-hai-airport-par-niuktiya.jpg",
];

function getClippingAltText(imageUrl) {
  const filename = new URL(imageUrl).pathname.split("/").pop();
  const title = filename
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return `Newspaper clipping: ${title}`;
}

export default function NewspaperClippings() {
  return (
    <section
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
      aria-labelledby="newspaper-clippings-heading"
    >
      <div className="mb-7">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
          In the news
        </p>
        <h2
          id="newspaper-clippings-heading"
          className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
        >
          Newspaper Clippings
        </h2>
      </div>

      <div
        role="region"
        aria-label="Scroll through newspaper clippings"
        tabIndex="0"
        className="grid max-h-[75vh] grid-cols-1 gap-5 overflow-y-auto overscroll-contain pr-2 scroll-smooth focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {clippings.map((imageUrl) => (
          <a
            key={imageUrl}
            href={imageUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${getClippingAltText(imageUrl)} in a new tab`}
            className="block h-fit overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          >
            <img
              src={imageUrl}
              alt={getClippingAltText(imageUrl)}
              loading="lazy"
              className="h-auto w-full"
            />
          </a>
        ))}
      </div>
    </section>
  );
}
