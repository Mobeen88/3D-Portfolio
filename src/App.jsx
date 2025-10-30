import { useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import Header from "./components/Header"
import HeroSection from "./components/HeroSection"
import CustomerCursor from "./components/CustomerCursor"
import AboutSection from "./components/AboutSection"
import ProjectSection from "./components/ProjectSection"
import ContactSection from "./components/ContactSection"
import Footer from "./components/Footer"
import ProgressBar from "./components/ProgressBar"

export default function App() {

  useEffect(() =>{
    //Refresh website when refreshed
    window.scrollTo(0, 0);

    // Also scroll to top whenever the page is refreshed
    const handleBeforeUnload = () => {
      window.scrollTo(0, 0);
    };
    window.addEventListener("beforeunload", handleBeforeUnload);

    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }

    //Register ScrollTrigger Plugin
    gsap.registerPlugin(ScrollTrigger)

    //Refresh Scrolltrigger when the page is fulled loaded
    ScrollTrigger.refresh()

    //Clean up ScrollTrigger on componenet unmount
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  return (
    <>
      <Header />
      <HeroSection />
      <CustomerCursor />
      <AboutSection />
      <ProjectSection />
      <Footer />
      <ProgressBar />
    </>
  )
}