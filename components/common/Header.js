import Link from "next/link"
import { TitleLogo } from "./Title"
import { useRouter } from "next/router"
import { useEffect, useState } from "react"
import { RiMenu4Line } from "react-icons/ri"
import { AiOutlineClose } from "react-icons/ai"

const Header = () => {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  const isActive = (path) => {
    if (path === "/") return router.pathname === "/"
    return router.pathname.startsWith(path)
  }

  // Automatically close mobile menu when route changes
  useEffect(() => {
    setOpen(false)
  }, [router.asPath])

  // Automatically close mobile menu if screen resizes to desktop width
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 992) {
        setOpen(false)
      }
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Lock body scroll when mobile menu is open to prevent background scrolling
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const closeMenu = () => setOpen(false)

  return (
    <>
      <header className="site-header">
        <div className="container">
          <div className="logo">
            <Link href="/" onClick={closeMenu}>
              <TitleLogo title="Avien" caption=" AI" className="logomin" />
            </Link>
          </div>

          <nav className={`header-nav ${open ? "openMenu" : "closeMenu"}`}>
            <Link
              href="/"
              className={isActive("/") ? "activeLink" : "navLink"}
              onClick={closeMenu}
            >
              Home
            </Link>
            <Link
              href="/services"
              className={isActive("/services") ? "activeLink" : "navLink"}
              onClick={closeMenu}
            >
              Services
            </Link>
            <Link
              href="/showcase"
              className={isActive("/showcase") ? "activeLink" : "navLink"}
              onClick={closeMenu}
            >
              Showcase
            </Link>
            <Link
              href="/blogs"
              className={isActive("/blogs") ? "activeLink" : "navLink"}
              onClick={closeMenu}
            >
              Blog
            </Link>
            <Link
              href="/agency"
              className={isActive("/agency") ? "activeLink" : "navLink"}
              onClick={closeMenu}
            >
              About
            </Link>
            <a
              href="mailto:hello@avien.ai"
              className="button-primary header-cta"
              onClick={closeMenu}
            >
              Book Free Consultation
            </a>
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

      {/* Backdrop overlay for mobile menu */}
      {open && (
        <div
          className="header-backdrop"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
    </>
  )
}

export default Header
