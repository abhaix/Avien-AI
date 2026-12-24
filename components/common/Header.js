import Link from "next/link"
import Head from "next/head"
import { TitleLogo } from "./Title"
import { useRouter } from "next/router"
import { useEffect, useState } from "react"
import { RiMenu4Line } from "react-icons/ri"
import { AiOutlineClose } from "react-icons/ai"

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

const Header = () => {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  const isActive = (path) => {
    if (path === "/") return router.pathname === "/"
    return router.pathname.startsWith(path)
  }

  useEffect(() => {
    setOpen(false)
  }, [router.asPath])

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

  const closeMenu = () => setOpen(false)

  const navLinks = (
    <>
      <Link href="/" className={isActive("/") ? "activeLink" : "navLink"} onClick={closeMenu}>Home</Link>
      <Link href="/services" className={isActive("/services") ? "activeLink" : "navLink"} onClick={closeMenu}>Services</Link>
      <Link href="/edtech" className={isActive("/edtech") ? "activeLink" : "navLink"} onClick={closeMenu}>EdTech</Link>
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
            {navLinks}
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
          {navLinks}
        </nav>
      )}

      {open && (
        <div className="header-backdrop" onClick={closeMenu} aria-hidden="true" />
      )}
    </>
  )
}

export default Header
