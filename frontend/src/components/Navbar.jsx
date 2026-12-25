import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  {
    label: 'Learn',
    children: [
      { label: 'Our Courses', to: '/courses' },
      { label: 'Teaching Methodology', to: '/methodology' },
      { label: 'Our Acharyas', to: '/acharyas' },
      { label: 'Learning Resources', to: '/resources' },
    ],
  },
  { label: 'Vedic Services', to: '/services' },
  {
    label: 'Community',
    children: [
      { label: 'Global Community', to: '/community' },
      { label: 'Events & Activities', to: '/events' },
      { label: 'Gallery', to: '/gallery' },
    ],
  },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const location = useLocation()
  const closeDropdownTimer = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(
    () => () => {
      window.clearTimeout(closeDropdownTimer.current)
    },
    [],
  )

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null)
        setOpen(false)
      }
    }

    const handlePointerDown = (event) => {
      if (!event.target.closest('.public-nav__dropdown')) {
        setOpenDropdown(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('pointerdown', handlePointerDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [])

  return (
    <header className={`public-nav ${scrolled ? 'public-nav--scrolled' : ''}`}>
      <div className="public-nav__inner">
        <Logo />
        <button
          type="button"
          className="public-nav__toggle"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? 'Close navigation' : 'Open navigation'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={`public-nav__links ${open ? 'public-nav__links--open' : ''}`} aria-label="Primary navigation">
          {links.map((link) =>
            link.children ? (
              <div
                className={[
                  'public-nav__dropdown',
                  openDropdown === link.label ? 'public-nav__dropdown--open' : '',
                  link.children.some((child) => child.to === location.pathname)
                    ? 'public-nav__dropdown--active'
                    : '',
                ].filter(Boolean).join(' ')}
                key={link.label}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') {
                    window.clearTimeout(closeDropdownTimer.current)
                    setOpenDropdown(link.label)
                  }
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === 'mouse') {
                    const dropdown = event.currentTarget
                    closeDropdownTimer.current = window.setTimeout(() => {
                      if (!dropdown.matches(':hover')) {
                        setOpenDropdown(null)
                      }
                    }, 160)
                  }
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setOpenDropdown(null)
                  }
                }}
              >
                <button
                  type="button"
                  aria-expanded={openDropdown === link.label}
                  aria-haspopup="menu"
                  onClick={() =>
                    setOpenDropdown((current) => (current === link.label ? null : link.label))
                  }
                >
                  {link.label} <ChevronDown size={14} />
                </button>
                <div className="public-nav__dropdown-menu" role="menu">
                  {link.children.map((child) => (
                    <NavLink
                      key={child.to}
                      to={child.to}
                      role="menuitem"
                      className={({ isActive }) => (isActive ? 'active' : undefined)}
                      onClick={() => {
                        setOpenDropdown(null)
                        setOpen(false)
                      }}
                    >
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => (isActive ? 'active' : undefined)}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ),
          )}
          <NavLink
            className={({ isActive }) =>
              `public-nav__cta ${isActive ? 'active' : ''}`.trim()
            }
            to="/contact"
            onClick={() => setOpen(false)}
          >
            Enquire Now
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
