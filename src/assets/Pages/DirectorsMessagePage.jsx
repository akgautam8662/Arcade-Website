import NavigationPageTemplate from "../components/NavigationPageTemplate";
import NewspaperClippings from "../components/NewspaperClippings";

export default function DirectorsMessagePage() {
  return (
    <>
    <NavigationPageTemplate
      eyebrow="Leadership"
      title="A message from our Director"
      intro="At Arcade Business College, education is a path to confidence, opportunity and a meaningful career. Our focus is to make quality learning practical, supportive and accessible to students."
      facts={[
        { label: "Director", value: "Aashish Adarsh" },
        { label: "Role", value: "Director & Career Counselor" },
        { label: "College established", value: "2012" },
      ]}
      sections={[]}
      resources={[
        { label: "Explore BCA", detail: "Computer applications and IT", href: "/courses/bca" },
        { label: "Explore BBA", detail: "Business and management", href: "/courses/bba" },
        { label: "Contact the college", detail: "Ask about courses and admissions", href: "/contact" },
      ]}
    >
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-0 sm:px-6 sm:pt-14 sm:pb-0 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="mx-auto w-full max-w-md">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -left-3 -top-3 h-full w-full rounded-3xl border-2 border-amber-400"
              />
              <img
                src="https://abcollege.in/wp-content/uploads/2024/07/WhatsApp-Image-2024-07-27-at-3.48.42-PM.jpeg"
                alt="Aashish Adarsh, Director and Career Counselor at Arcade Business College"
                loading="lazy"
                decoding="async"
                className="relative z-10 aspect-[4/5] w-full rounded-3xl object-cover object-center shadow-xl"
              />
              <div className="absolute inset-x-4 bottom-4 z-20 rounded-xl border border-white/70 bg-white/95 p-4 shadow-lg backdrop-blur-sm">
                <p className="font-bold text-slate-900">Aashish Adarsh</p>
                <p className="mt-1 text-sm text-slate-600">Director &amp; Career Counselor</p>
              </div>
            </div>
          </div>

          <article>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
              Message from the Director
            </p>
            <p className="mt-4 font-semibold text-slate-800">
              Dear Students, Parents and Well-wishers,
            </p>
            <h2 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl">
              Welcome to Arcade Business College!
            </h2>
            <div className="mt-5 space-y-4 text-justify text-base leading-7 text-slate-600">
              <p>
                Education is not just about acquiring knowledge; it is a journey of discovery,
                growth and transformation. At Arcade Business College, we believe every student
                has the potential to achieve excellence and build a successful future. Our vision
                is to provide quality education that goes beyond textbooks, nurturing confidence,
                curiosity, creativity and independent thinking.
              </p>
              <p>
                We are committed to creating a supportive and inspiring learning environment where
                academic excellence goes hand in hand with practical knowledge and professional
                skills. Through industry-relevant learning, experienced faculty and opportunities
                for active participation, we strive to prepare our students to face real-world
                challenges and succeed in an increasingly competitive world.
              </p>
              <p>
                Our mission is also to make quality higher education accessible and affordable,
                enabling students from diverse backgrounds to pursue their dreams without
                limitations. We strongly believe that the support of parents, dedicated teachers
                and the wider college community plays a vital role in shaping responsible, skilled
                and confident individuals.
              </p>
            </div>
          </article>
        </div>

        <div className="mt-8 text-base leading-7 text-slate-600">
          <p className="text-justify">
            As the Director of Arcade Business College, I invite you to become a part of this
            journey of learning, growth and achievement. Set ambitious goals, embrace new
            opportunities and move forward with dedication, discipline and integrity. Together,
            let us build a future filled with knowledge, possibilities and success.
          </p>
          <div className="mt-6 border-l-4 border-amber-400 pl-4">
            <p className="font-semibold text-slate-900">With best wishes for your bright future,</p>
            <p className="mt-3 font-bold text-brand-primary">Director</p>
            <p className="text-sm text-slate-600">Arcade Business College</p>
          </div>
        </div>
      </section>
      <br />
    </NavigationPageTemplate>
    <NewspaperClippings />
    </>
  );
}
