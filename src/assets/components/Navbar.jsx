import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronRight, Menu, X, Phone } from 'lucide-react'
import { navigation } from '../data/navigation'
import whiteLogo from '../images/ARCADE-BUSINESS-COLLEGE-logowhite.png'
import darkLogo from '../images/ARCADE-BUSINESS-COLLEGE-logo.png'

function getHref(label) {
  const slug = label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return `#${slug}`
}

function Brand({ scrolled }) {
  return <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="Arcade Business College home">
    <img src={scrolled ? darkLogo : whiteLogo} alt="Arcade Business College logo" className="h-auto w-[clamp(9rem,24vw,15rem)] max-w-[68vw] object-contain 2xl:w-[18rem]" />
  </Link>
}

function DesktopMenuItem({ item, path, depth = 0, openMenus, openMenu, closeDesktopMenu }) {
  const hasChildren = item.items?.length > 0
  const isExpanded = openMenus.has(path)
  const position = depth === 0
    ? 'left-0 top-full min-w-56'
    : 'left-full top-0 min-w-56'
  const visibility = isExpanded
    ? 'visible translate-y-0 opacity-100'
    : 'invisible translate-y-2 opacity-0'

  return (
    <div
      className="relative"
      onMouseEnter={() => hasChildren && openMenu(path)}
      onMouseLeave={() => hasChildren && closeDesktopMenu(path)}
      onFocus={() => hasChildren && openMenu(path)}
      onBlur={(event) => {
        if (hasChildren && !event.currentTarget.contains(event.relatedTarget)) {
          closeDesktopMenu(path)
        }
      }}
    >
      {hasChildren ? (
        <button
          type="button"
          onClick={() => openMenu(path)}
          aria-expanded={isExpanded}
          aria-haspopup="true"
          className="flex w-full items-center justify-between gap-3 rounded-md px-3 py-2.5 text-left text-xs font-medium text-slate-700 hover:bg-brand-accent/15 hover:text-brand-primary"
        >
          {item.label}
          {depth === 0 ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
        </button>
      ) : (
        <a
          href={getHref(item.label)}
          className="flex items-center justify-between gap-3 rounded-md px-3 py-2.5 text-xs font-medium text-slate-700 hover:bg-brand-accent/15 hover:text-brand-primary"
        >
          {item.label}
        </a>
      )}
      {hasChildren && (
        <div className={`absolute z-50 ${position} rounded-lg bg-white p-2 shadow-xl transition-all ${visibility}`}>
          {item.items.map((child) => (
            <DesktopMenuItem
              key={child.label}
              item={child}
              path={`${path}/${child.label}`}
              depth={depth + 1}
              openMenus={openMenus}
              openMenu={openMenu}
              closeDesktopMenu={closeDesktopMenu}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function MobileMenuItem({ item, path, depth, openMenus, toggleMenu, closeMenu }) {
  const hasChildren = item.items?.length > 0
  const isExpanded = openMenus.has(path)
  const indent = depth === 0 ? 'pl-4' : depth === 1 ? 'pl-8' : 'pl-12'

  return (
    <div>
      {hasChildren ? (
        <button
          onClick={() => toggleMenu(path)}
          aria-expanded={isExpanded}
          className={`flex w-full items-center justify-between py-2.5 ${indent} text-left text-sm text-slate-200 hover:text-white`}
        >
          {item.label}
          <ChevronDown size={14} className={isExpanded ? 'rotate-180 transition' : 'transition'} />
        </button>
      ) : (
        <a
          href={getHref(item.label)}
          onClick={closeMenu}
          className={`block py-2.5 ${indent} text-sm text-slate-300 hover:text-white`}
        >
          {item.label}
        </a>
      )}
      {hasChildren && isExpanded && (
        <div className="ml-3 border-l border-white/10">
          {item.items.map((child) => (
            <MobileMenuItem
              key={child.label}
              item={child}
              path={`${path}/${child.label}`}
              depth={depth + 1}
              openMenus={openMenus}
              toggleMenu={toggleMenu}
              closeMenu={closeMenu}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [openMenus, setOpenMenus] = useState(new Set())
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 20)
    updateScrolled()
    window.addEventListener('scroll', updateScrolled, { passive: true })
    return () => window.removeEventListener('scroll', updateScrolled)
  }, [])

  function toggleMenu(path) {
    setOpenMenus((current) => {
      const next = new Set(current)
      if (next.has(path)) next.delete(path)
      else next.add(path)
      return next
    })
  }

  function openMenu(path) {
    setOpenMenus((current) => new Set(current).add(path))
  }

  function closeDesktopMenu(path) {
    setOpenMenus((current) => new Set(
      [...current].filter((openPath) => openPath !== path && !openPath.startsWith(`${path}/`)),
    ))
  }

  function closeMobileMenu() {
    setOpen(false)
    setOpenMenus(new Set())
  }

  return <header className="relative z-30">
    <div className={`flex min-h-[68px] items-center justify-between gap-3 px-3 backdrop-blur-sm transition-colors duration-200 sm:px-5 lg:px-7 ${scrolled ? 'bg-white/95 shadow-md' : 'bg-slate-950/15'}`}>
      <Brand scrolled={scrolled} />
      <nav className="hidden h-full min-w-0 flex-1 items-center justify-center gap-x-2 xl:flex 2xl:gap-x-3" aria-label="Main navigation">
        {navigation.map((item, index) => item.items.length > 0
          ? (
            <div
              key={item.label}
              className="relative flex h-full shrink-0 items-center px-1.5 2xl:px-2"
              onMouseEnter={() => openMenu(item.label)}
              onMouseLeave={() => closeDesktopMenu(item.label)}
              onFocus={() => openMenu(item.label)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  closeDesktopMenu(item.label)
                }
              }}
            >
              <button
                type="button"
                onClick={() => openMenu(item.label)}
                aria-expanded={openMenus.has(item.label)}
                aria-haspopup="true"
                className={`flex items-center gap-1 whitespace-nowrap py-5 text-nav font-bold hover:text-brand-accent 2xl:text-xs ${scrolled ? 'text-slate-900' : 'text-white'}`}
              >
                {item.label}<ChevronDown size={13} />
              </button>
              {index < navigation.length - 1 && <span className={`absolute right-0 top-1/2 h-5 w-px -translate-y-1/2 ${scrolled ? 'bg-slate-300' : 'bg-white/35'}`} aria-hidden="true" />}
              <div className={`absolute left-0 top-full z-40 min-w-56 rounded-lg bg-white p-2 shadow-xl transition-all ${openMenus.has(item.label) ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0'}`}>
                {item.items.map((child) => (
                  <DesktopMenuItem
                    key={child.label}
                    item={child}
                    path={`${item.label}/${child.label}`}
                    depth={1}
                    openMenus={openMenus}
                    openMenu={openMenu}
                    closeDesktopMenu={closeDesktopMenu}
                  />
                ))}
              </div>
            </div>
          )
          : (
            <div key={item.label} className="relative flex h-full shrink-0 items-center px-1.5">
              <a href={getHref(item.label)} className={`whitespace-nowrap py-5 text-nav font-bold hover:text-brand-accent 2xl:text-xs ${scrolled ? 'text-slate-900' : 'text-white'}`}>{item.label}</a>
              {index < navigation.length - 1 && <span className={`absolute right-0 top-1/2 h-5 w-px -translate-y-1/2 ${scrolled ? 'bg-slate-300' : 'bg-white/35'}`} aria-hidden="true" />}
            </div>
          ))}
      </nav>
      {/* <a href="tel:9431629500" className="hidden shrink-0 items-center gap-2 rounded-md bg-red-600 px-3 py-2 text-left text-xs font-bold leading-tight text-white shadow-lg transition hover:bg-[#fca311] hover:text-[#0d47a1] 2xl:flex"><Phone size={14}/> <span>Admission Helpline<br/>9431629500</span></a> */}
      <button type="button" onClick={() => setOpen(!open)} className={`grid size-10 shrink-0 place-items-center rounded-md border transition xl:hidden ${scrolled ? 'border-slate-300 text-slate-900 hover:bg-slate-100' : 'border-white/30 text-white hover:bg-white/10'}`} aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-controls="mobile-navigation" aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
    </div>
    {open && <nav id="mobile-navigation" aria-label="Mobile navigation" className="max-h-[calc(100dvh-7.5rem)] overflow-y-auto overscroll-contain bg-slate-950/95 px-5 py-3 shadow-xl backdrop-blur-md xl:hidden">
      {navigation.map((item) => {
        const path = item.label
        const isExpanded = openMenus.has(path)
        return (
          <div key={item.label} className="border-b border-white/10">
            {item.items.length > 0 ? (
              <>
                <button
                  onClick={() => toggleMenu(path)}
                  aria-expanded={isExpanded}
                  className="flex w-full items-center justify-between py-3 text-left text-sm font-semibold text-white"
                >
                  {item.label}
                  <ChevronDown size={15} className={isExpanded ? 'rotate-180 transition' : 'transition'} />
                </button>
                {isExpanded && (
                  <div className="pb-2">
                    {item.items.map((child) => (
                      <MobileMenuItem
                        key={child.label}
                        item={child}
                        path={`${path}/${child.label}`}
                        depth={0}
                        openMenus={openMenus}
                        toggleMenu={toggleMenu}
                        closeMenu={closeMobileMenu}
                      />
                    ))}
                  </div>
                )}
              </>
            ) : (
              <a href={getHref(item.label)} onClick={closeMobileMenu} className="block py-3 text-sm font-semibold text-white">{item.label}</a>
            )}
          </div>
        )
      })}
      {/* <a href="tel:9431629500" className="mt-4 flex items-center gap-2 rounded-md bg-red-600 px-4 py-3 text-sm font-bold text-white"><Phone size={16}/> Admission Helpline: 9431629500</a> */}
    </nav>}
  </header>
}
