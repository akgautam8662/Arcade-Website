import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react'
import { getNavigationHref, navigation } from '../data/navigation'

function MenuLink({ label, menuPath, ...props }) {
  return <Link to={getNavigationHref(menuPath)} {...props}>{label}</Link>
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
        <MenuLink
          label={item.label}
          menuPath={path.split('/')}
          className="flex items-center justify-between gap-3 rounded-md px-3 py-2.5 text-xs font-medium text-slate-700 hover:bg-brand-accent/15 hover:text-brand-primary"
        >
        </MenuLink>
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
        <MenuLink
          label={item.label}
          menuPath={path.split('/')}
          onClick={closeMenu}
          className={`block py-2.5 ${indent} text-sm text-slate-300 hover:text-white`}
        >
        </MenuLink>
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
    <div className="relative flex min-h-14 items-center justify-center gap-3 bg-brand-primary px-3 shadow-md sm:px-5 lg:px-7">
      <nav className="hidden h-full items-center justify-center gap-x-1 xl:flex 2xl:gap-x-2" aria-label="Main navigation">
        {navigation.map((item, index) => item.items.length > 0
          ? (
            <div
              key={item.label}
              className="relative flex h-full shrink-0 items-center px-2"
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
                className="flex items-center gap-1 whitespace-nowrap py-5 text-nav font-bold text-white hover:text-brand-accent 2xl:text-xs"
              >
                {item.label}<ChevronDown size={13} />
              </button>
              {index < navigation.length - 1 && <span className="absolute right-0 top-1/2 h-5 w-px -translate-y-1/2 bg-white/35" aria-hidden="true" />}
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
            <div key={item.label} className="relative flex h-full shrink-0 items-center px-2">
              <MenuLink label={item.label} menuPath={[item.label]} className="whitespace-nowrap py-5 text-nav font-bold text-white hover:text-brand-accent 2xl:text-xs" />
              {index < navigation.length - 1 && <span className="absolute right-0 top-1/2 h-5 w-px -translate-y-1/2 bg-white/35" aria-hidden="true" />}
            </div>
          ))}
      </nav>
      <button type="button" onClick={() => setOpen(!open)} className="absolute right-3 grid size-10 shrink-0 place-items-center rounded-md border border-white/30 text-white transition hover:bg-white/10 sm:right-5 xl:hidden" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-controls="mobile-navigation" aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
    </div>
    {open && <nav id="mobile-navigation" aria-label="Mobile navigation" className="max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain bg-slate-950/95 px-5 py-3 shadow-xl backdrop-blur-md xl:hidden">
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
              <MenuLink label={item.label} menuPath={[item.label]} onClick={closeMobileMenu} className="block py-3 text-sm font-semibold text-white" />
            )}
          </div>
        )
      })}
    </nav>}
  </header>
}
