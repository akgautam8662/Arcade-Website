import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import heroVideo from '../Videos/saguna-more-side-video-fast-1.mp4'
import AdmissionForm from './AdmissionForm'

const PHRASES = [
  'Affiliated to Patliputra University',
  'Recognised by AICTE',
  'BCA & BBA in Patna',
]

export default function HeroSection() {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [typedText, setTypedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const phrase = PHRASES[phraseIndex]
    const hasFinishedTyping = typedText === phrase
    const isEmpty = typedText === ''
    const delay = isDeleting
      ? (isEmpty ? 300 : 45)
      : (hasFinishedTyping ? 1600 : 75)

    const timeout = window.setTimeout(() => {
      if (!isDeleting && hasFinishedTyping) {
        setIsDeleting(true)
        return
      }

      if (isDeleting && isEmpty) {
        setIsDeleting(false)
        setPhraseIndex((currentIndex) => (currentIndex + 1) % PHRASES.length)
        return
      }

      setTypedText((currentText) =>
        isDeleting
          ? currentText.slice(0, -1)
          : phrase.slice(0, currentText.length + 1),
      )
    }, delay)

    return () => window.clearTimeout(timeout)
  }, [isDeleting, phraseIndex, typedText])

  return <main id="home" className="relative flex min-h-screen items-center overflow-hidden bg-slate-900 pt-24 sm:pt-28 lg:pt-20">
    <video
      className="absolute inset-0 h-full w-full object-cover"
      autoPlay
      loop
      muted
      playsInline
      aria-hidden="true"
    >
      <source src={heroVideo} type="video/mp4" />
    </video>
    <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/55 to-slate-950/45" />
    <div className="absolute inset-0 bg-slate-950/10" />
    <div className="relative z-10 mx-auto grid w-full max-w-[1600px] items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-12 lg:px-10 xl:px-12 2xl:gap-20">
      <section className="max-w-[680px] pb-2 text-white">
        <p className="mb-3 text-xs font-bold uppercase tracking-[.22em] text-brand-accent sm:text-sm">Shape your future with us</p>
        <h1 className="text-hero-title font-extrabold leading-[1.12] tracking-[-.04em]">Top College in Bihar<span className="mt-1 block min-h-[1.12em] whitespace-nowrap text-hero-phrase text-brand-accent" aria-live="polite"><span>{typedText}</span><span className="typing-caret" aria-hidden="true" /></span></h1>
        <p className="mt-5 max-w-[610px] text-base font-light leading-[1.65] text-white/90 sm:text-lg ">Arcade Business College stands at the forefront of academic excellence, combining quality education with practical learning and professional development to nurture future leaders who contribute to a progressive, innovative, and responsible society.</p>
        <a href="#apply" className="mt-6 inline-flex items-center gap-2 rounded-md bg-red-600 px-6 py-3 text-base font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-brand-accent hover:text-brand-primary sm:text-lg">APPLY TODAY <ArrowRight size={20}/></a>
      </section>
      <div className="flex justify-center lg:justify-end"><AdmissionForm/></div>
    </div>
  </main>
}
