import NavigationPageTemplate from "../components/NavigationPageTemplate";

export default function PrincipalsMessagePage() {
  return (
    <>
      <NavigationPageTemplate
        eyebrow="Principal's Desk"
        title="A message from our Principal"
        intro="Arcade Business College aims to create a learning environment shaped by honesty, excellence, hard work and professionalism."
        facts={[
          { label: "Principal", value: "Dr. Soumya Shukla" },
          { label: "Role", value: "Principal & HOD" },
        ]}
      />
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-0 sm:px-6 sm:pt-14 sm:pb-0 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="mx-auto w-full max-w-md">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -left-3 -top-3 h-full w-full rounded-3xl border-2 border-amber-400"
              />
              <img
                src=""
                alt="Dr. Soumya Shukla, Principal and Head of Department at Arcade Business College"
                loading="lazy"
                decoding="async"
                className="relative z-10 aspect-[4/5] w-full rounded-3xl object-cover object-center shadow-xl"
              />
              <div className="absolute inset-x-4 bottom-4 z-20 rounded-xl border border-white/70 bg-white/95 p-4 shadow-lg backdrop-blur-sm">
                <p className="font-bold text-slate-900">Dr. Soumya Shukla</p>
                <p className="mt-1 text-sm text-slate-600">
                  Principal &amp; Head of Department
                </p>
              </div>
            </div>
          </div>

          <article>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
              Message from the Principal & HOD
            </p>
            <p className="mt-4 font-semibold text-slate-800">
              Dear Students, Parents and Well-wishers,
            </p>
            <h2 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl">
              Welcome to Arcade Business College!
            </h2>
            <div className="mt-5 space-y-4 text-justify text-base leading-7 text-slate-600">
              <p>
                Education is the foundation of personal growth, professional excellence and a progressive society. At Arcade Business College, we believe that every student possesses unique abilities and the potential to achieve great things. Our goal is to nurture these abilities through quality education, meaningful learning experiences and a strong foundation of knowledge, skills and values.


              </p>
              <p>
                We are dedicated to creating an engaging and student-centred academic environment where learning extends beyond classrooms and textbooks. Through innovative teaching methods, practical exposure, academic guidance and continuous encouragement, we aim to develop critical thinking, creativity, confidence and problem-solving abilities among our students.
              </p>
              <p>
                As educators, we understand that true education is not limited to academic achievements; it also involves building character, developing leadership qualities and preparing students to meet the challenges of a dynamic professional world. We encourage our students to remain curious, embrace new opportunities, work with dedication and uphold the values of honesty, discipline, respect and responsibility.
              </p>
            </div>
          </article>
        </div>

        <div className="mt-8 text-base leading-7 text-slate-600">
          <p className="text-justify">
           I warmly invite all students to make the most of their time at Arcade Business College and actively participate in the opportunities that contribute to their academic and personal development. Let us work together to create a learning community where knowledge inspires innovation, determination leads to achievement and every student is empowered to fulfil their aspirations.
          </p>
          <div className="mt-6 border-l-4 border-amber-400 pl-4">
            <p className="font-semibold text-slate-900">
              With best wishes for your bright future,
            </p>
            <p className="mt-3 font-bold text-brand-primary">Dr. Soumya Shukla</p>
            <p className="text-sm text-slate-600">Principal & Head of Department</p>
          </div>
        </div>
      </section>
      <br />
    </>
  );
}
