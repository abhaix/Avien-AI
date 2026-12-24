import Link from "next/link"
import Head from "next/head"
import { TitleLogo } from "./Title"
import { useRouter } from "next/router"
import { useEffect, useRef, useState } from "react"
import { RiMenu4Line } from "react-icons/ri"
import { AiOutlineClose } from "react-icons/ai"
import { HiChevronDown } from "react-icons/hi"

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://avienai.com/#organization",
  name: "AvienAI",
  alternateName: "Avien AI",
  url: "https://avienai.com/",
  logo: "https://avienai.com/logo.png",
  description: "Custom CRM, ERP, and business software for companies, alongside technical research support for master's and PhD students.",
  email: "aavienai@gmail.com",
  telephone: "+91 6353279323",
  foundingDate: "2024",
  sameAs: [
    "https://www.instagram.com/avien_ai",
    "https://www.linkedin.com/company/avien-ai/",
    "https://github.com/Avien-ai",
  ],
}

const EDTECH_NAV_LINKS = [
  { href: "/edtech", label: "EdTech Overview" },
  { href: "/edtech/machine-learning-deep-learning", label: "ML & Deep Learning (8 wks)" },
  { href: "/edtech/building-fine-tuning-llms", label: "Building & Fine-Tuning LLMs (8 wks)" },
  { href: "/edtech/rag-agentic-ai", label: "RAG & Agentic AI (6 wks)" },
  { href: "/edtech/training", label: "College & Company Training" },
]

const Header = () => {
  const [open, setOpen] = useState(false)
  const [edtechOpen, setEdtechOpen] = useState(false)
  const [mobileEdtechOpen, setMobileEdtechOpen] = useState(false)
  const dropdownRef = useRef(null)
  const router = useRouter()

  const isActive = (path) => {
    if (path === "/") return router.pathname === "/"
    return router.asPath === path || router.pathname.startsWith(path)
  }

  useEffect(() => {
    setOpen(false)
    setEdtechOpen(false)
    setMobileEdtechOpen(router.asPath.startsWith("/edtech"))
  }, [router.asPath])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setEdtechOpen(false)
      }
    }
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setEdtechOpen(false)
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 992) setOpen(false)
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [open])

  const closeMenu = () => {
    setOpen(false)
    setEdtechOpen(false)
  }

  const renderDesktopNav = () => (
    <>
      <Link href="/" className={isActive("/") ? "activeLink" : "navLink"} onClick={closeMenu}>Home</Link>
      <Link href="/services" className={isActive("/services") ? "activeLink" : "navLink"} onClick={closeMenu}>Services</Link>
      <div
        className={`header-dropdown ${edtechOpen ? "is-open" : ""}`}
        ref={dropdownRef}
      >
        <button
          type="button"
          className={`${isActive("/edtech") ? "activeLink" : "navLink"} header-dropdown__trigger`}
          aria-expanded={edtechOpen}
          aria-haspopup="true"
          onClick={() => setEdtechOpen((prev) => !prev)}
        >
          EdTech <HiChevronDown className="header-dropdown__chevron" aria-hidden="true" />
        </button>
        <div
          className="header-dropdown__menu"
          role="menu"
          style={edtechOpen ? { display: "flex" } : undefined}
        >
          {EDTECH_NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              role="menuitem"
              className={router.asPath === item.href ? "is-current" : ""}
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
      <Link href="/showcase" className={isActive("/showcase") ? "activeLink" : "navLink"} onClick={closeMenu}>Showcase</Link>
      <Link href="/blogs" className={isActive("/blogs") ? "activeLink" : "navLink"} onClick={closeMenu}>Blog</Link>
      <Link href="/agency" className={isActive("/agency") ? "activeLink" : "navLink"} onClick={closeMenu}>About</Link>
      <Link href="/contact" className={isActive("/contact") ? "activeLink" : "navLink"} onClick={closeMenu}>Contact</Link>
      <a href="mailto:aavienai@gmail.com" className="button-primary header-cta" onClick={closeMenu}>Book Free Consultation</a>
    </>
  )

  const renderMobileNav = () => (
    <>
      <Link href="/" className={isActive("/") ? "activeLink" : "navLink"} onClick={closeMenu}>Home</Link>
      <Link href="/services" className={isActive("/services") ? "activeLink" : "navLink"} onClick={closeMenu}>Services</Link>
      <div className="mobile-nav-dropdown">
        <button
          type="button"
          className={`${isActive("/edtech") ? "activeLink" : "navLink"} mobile-nav-dropdown__trigger`}
          aria-expanded={mobileEdtechOpen}
          onClick={() => setMobileEdtechOpen((prev) => !prev)}
        >
          <span>EdTech</span>
          <HiChevronDown
            className={`mobile-nav-dropdown__chevron ${mobileEdtechOpen ? "is-open" : ""}`}
            aria-hidden="true"
          />
        </button>
        {mobileEdtechOpen && (
          <div className="mobile-nav-dropdown__list">
            {EDTECH_NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={router.asPath === item.href ? "activeLink mobile-nav-sublink" : "navLink mobile-nav-sublink"}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
      <Link href="/showcase" className={isActive("/showcase") ? "activeLink" : "navLink"} onClick={closeMenu}>Showcase</Link>
      <Link href="/blogs" className={isActive("/blogs") ? "activeLink" : "navLink"} onClick={closeMenu}>Blog</Link>
      <Link href="/agency" className={isActive("/agency") ? "activeLink" : "navLink"} onClick={closeMenu}>About</Link>
      <Link href="/contact" className={isActive("/contact") ? "activeLink" : "navLink"} onClick={closeMenu}>Contact</Link>
      <a href="mailto:aavienai@gmail.com" className="button-primary header-cta" onClick={closeMenu}>Book Free Consultation</a>
    </>
  )

  return (
    <>
      <Head>
        <script
          type="application/ld+json"
          key="organization-schema"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
      </Head>
      <header className="site-header">
        <div className="container">
          <div className="logo">
            <Link href="/" onClick={closeMenu} className="site-logo-link">
              <img
                src="/images/logo_symbol.webp"
                alt="Avien AI Logo"
                width="69"
                height="42"
                className="site-logo-icon"
              />
              <TitleLogo title="Avien" caption=" AI" className="logomin" />
            </Link>
          </div>
          <nav className="header-nav header-nav-desktop">
            {renderDesktopNav()}
          </nav>
          <button
            className="header-burger"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? <AiOutlineClose size={24} /> : <RiMenu4Line size={24} />}
          </button>
        </div>
      </header>

      {open && (
        <nav className="mobile-nav-overlay" aria-label="Mobile navigation">
          {renderMobileNav()}
        </nav>
      )}

      {open && (
        <div className="header-backdrop" onClick={closeMenu} aria-hidden="true" />
      )}
    </>
  )
}

export default Header
