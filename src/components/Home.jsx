
import Hero from "./Hero"
import About from "./About"
import PopularProducts from "./Data/popularProduct"
import Features from "./Features"
import Contact from "./contact/Contact"
import Footer from "./Footer"

const Home = () => {
  return (
    <div>
      <Hero />
      <About />
      <PopularProducts/>
      <Features />
      <Contact />
      <Footer />
    </div>
  )
}

export default Home