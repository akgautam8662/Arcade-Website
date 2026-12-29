import { useState } from 'react'
import { ArrowRight, CheckCircle2, GraduationCap, Mail, Phone, UserRound, X } from 'lucide-react'
import { disciplines } from '../data/navigation'

export default function AdmissionForm() {
  const [visible, setVisible] = useState(true)
  const [discipline, setDiscipline] = useState('')
  const [submitted, setSubmitted] = useState(false)
  if (!visible) return <button onClick={() => setVisible(true)} className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-2xl transition hover:-translate-y-1 hover:bg-brand-accent hover:text-brand-primary">Apply Now <ArrowRight size={16}/></button>

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return <aside id="apply" className="relative w-full max-w-[420px] overflow-hidden rounded-2xl border border-white/70 bg-slate-300 text-slate-900 shadow-admission">
    <div className="h-1.5 bg-gradient-to-r from-brand-primary via-brand-accent to-red-600" />
    <button onClick={() => setVisible(false)} aria-label="Close admission form" className="absolute right-4 top-5 grid size-8 place-items-center rounded-full bg-white/70 text-slate-500 transition hover:bg-brand-accent hover:text-brand-primary"><X size={17}/></button>
    <div className="px-5 pb-5 pt-6 sm:px-7">
      <div className="mb-5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-primary/10 bg-white/70 px-3 py-1.5 text-tiny font-extrabold uppercase tracking-[.12em] text-brand-primary"><CheckCircle2 size={12} className="text-red-600"/> Admissions Open</span>
        <p className="mt-4 text-xs font-bold uppercase tracking-[.16em] text-slate-600">Apply for 2026-27</p>
        <h2 className="mt-1 text-2xl font-extrabold leading-tight text-brand-primary">Take the Next Step</h2>
        <p className="mt-1 text-sm text-slate-600">Our admission team will contact you shortly.</p>
      </div>
      {submitted ? <div className="rounded-xl border border-brand-accent/40 bg-white p-6 text-center">
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-brand-accent/20 text-brand-primary"><CheckCircle2 size={30}/></div>
        <p className="mt-4 text-lg font-extrabold text-brand-primary">Application received!</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">Thank you for your interest. The admissions team will get in touch soon.</p>
        <button onClick={() => setSubmitted(false)} className="mt-5 rounded-md border border-brand-primary px-4 py-2 text-sm font-bold text-brand-primary transition hover:bg-brand-primary hover:text-white">Submit another response</button>
      </div> :
      <form onSubmit={handleSubmit} className="space-y-3">
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold text-slate-700">Student Name</span>
          <span className="relative block"><UserRound size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><input required type="text" placeholder="Enter your full name" className="h-11 w-full rounded-lg border border-white/80 bg-white px-3 pl-9 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-primary focus:ring-3 focus:ring-brand-accent/30"/></span>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold text-slate-700">Email Address</span>
          <span className="relative block"><Mail size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><input required type="email" placeholder="you@example.com" className="h-11 w-full rounded-lg border border-white/80 bg-white px-3 pl-9 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-primary focus:ring-3 focus:ring-brand-accent/30"/></span>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold text-slate-700">Mobile Number</span>
          <span className="relative block"><Phone size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><input required type="tel" pattern="[0-9]{10}" inputMode="numeric" maxLength={10} placeholder="10-digit mobile number" className="h-11 w-full rounded-lg border border-white/80 bg-white px-3 pl-9 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-primary focus:ring-3 focus:ring-brand-accent/30"/></span>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold text-slate-700">Choose Discipline</span>
          <span className="relative block"><GraduationCap size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><select required value={discipline} onChange={e => setDiscipline(e.target.value)} className="h-11 w-full rounded-lg border border-white/80 bg-white px-3 pl-9 text-sm text-slate-700 outline-none transition focus:border-brand-primary focus:ring-3 focus:ring-brand-accent/30"><option value="">Select your course</option>{disciplines.map(x => <option key={x}>{x}</option>)}</select></span>
        </label>
        <button type="submit" className="mt-1 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-red-600 text-sm font-extrabold text-white shadow-lg shadow-red-950/20 transition hover:-translate-y-0.5 hover:bg-brand-accent hover:text-brand-primary active:translate-y-0">Submit Application <ArrowRight size={17}/></button>
        <p className="pt-1 text-center text-tiny leading-relaxed text-slate-600">By submitting, you agree to be contacted by the admissions team.</p>
      </form>}
    </div>
  </aside>
}
