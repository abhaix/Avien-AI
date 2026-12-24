import Footer from "./Footer"
import Header from "./Header"
import SmoothScroll from "./SmoothScroll"

const Layout = (props) => {
  return (
    <>
      <SmoothScroll />
      <Header />
      <main>{props.children}</main>
      <Footer />
    </>
  )
}

export default Layout
