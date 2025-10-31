import { useRef, useEffect, useState } from "react"
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MdOutlineOpenInNew, MdOutlineDescription } from "react-icons/md";

const ProjectSection = () => {

  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const titleLineRef = useRef(null);
  const triggerRef = useRef(null);
  const horizontalRef = useRef(null);

  const [openProject, setOpenProject] = useState(null);

  const toggleProjects = (id) => {
    setOpenProject(openProject == id ? null : id)
  };

  //Project Image Data
  const projectImages = [
    {
      id: 1,
      title: "Worlds Collide",
      imageScr: "/images/WorldsCollide.jpg",
      link: "https://github.com/Mobeen88/Worlds-Collide",
      description: "The first game I created. A 2D hack and slash game"
    },
    
    {
      id: 2,
      title: "P.E.T",
      imageScr: "/images/PET.png",
      link: "https://github.com/SaphFire76/P.E.T",
      description: "Collaborative project creating a pomodoro timer"
    },
    
    {
      id: 3,
      title: "Portfolio Project",
      imageScr: "/images/Portfolio.png",
      link: "",
      description: ""
    },

    {
      id: 4,
      title: "N/A",
      imageScr: "/images/placeholder.png",
      link: "",
      description: ""
    }
  ]

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    //Title Reveal Animation
    gsap.fromTo(
      titleRef.current,
      { y: 100, opacity: 0 },
      {
        y: 1,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        }
      }
    )

    //Title line animation
    gsap.fromTo(
      titleLineRef.current,
      { width: "0%", opacity: 0 },
      {
        width: "100%",
        opacity: 1,
        duration: 1.5,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        }
      }
    )

    //Section entrance effect
    gsap.fromTo(
      triggerRef.current,
      { y: 100, rotationX: 20, opacity: 0 },
      {
        y: 0,
        rotationX: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        delay: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 50%",
          toggleActions: "play none none reverse",
        }
      }
    )

    //Parallax effect for the entire section
    gsap.fromTo(
      sectionRef.current,
      { backgroundPosition: "50% 0%"},
      { 
        backgroundPosition: "50% 100%",
        ease: "power1.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      }
    )

    //Horizontal Scrolling
    //Creating the scrolling animation
    const horizontalScroll = gsap.to(".panel", {
      xPercent: -100 * (projectImages.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: triggerRef.current,
        start: "top top",
        end: () => `+=${horizontalRef.current.offsetWidth}`,
        pin: true,
        scrub: true,
        snap: {
          snapTo: 1 / (projectImages.length - 1),
          duration: 0.5,
          ease: "power1.inOut"
        },
        invalidateOnRefresh: true,
      }
    })

    //Image animation
    //Animation each image panel
    const panels = gsap.utils.toArray(".panel")
    panels.forEach((panel, i) => {
      const image = panel.querySelector(".project-image")
      const imageTitle = panel.querySelector(".project-title")

      //Create timeline for each panel
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: panel,
          containerAnimation: horizontalScroll,
          start: "left right",
          end: "right left",
          scrub: true,
        }
      })

      //Image scale and opacity animation
      timeline.fromTo(
        image, 
        {scale: 0, rotate: -10,}, 
        {scale: 1, rotate: 1, duration: 0.5, },
      )

      //Title animation if it exits
      if(imageTitle) {
        timeline.fromTo(
          imageTitle, 
          { y: 30}, 
          {y: -100, duration: 0.3, }, 
          0.2,
        )
      }
    })
  }, [projectImages.length])

  return (
    <section id="projects">
      <section
      ref={sectionRef}
      id="horizontal-section"
      className="relative py-20 overflow-hidden bg-gradient-to-b from-teal-700 to-stone-300">

        {/* Section Title */}
        <div className="container mx-auto px-4 mb-16 relative z-10">
          <h2 ref={titleRef} className="text-4xl md:text-5xl lg:text-6xl font-bold text-stone-300 text-center mb-4 opacity-0">
            Featured Projects
          </h2>
          <div ref={titleLineRef} className="w-0 h-1 bg-gradient-to-r from-teal-700 to-stone-300 mx-auto opacity-0">

          </div>
        </div>

        {/* Horizontal Scroll Section */}
        <div ref={triggerRef} className="overflow-hidden opacity-0">
          <div ref={horizontalRef} className="horizontal-section flex md:w-[400%] w-[420%]">

            {projectImages.map((project) => (
              <div Loading key={project.id} className="panel relative flex items-center justify-center">
                <div className="relative w-full h-full flex flex-col items-center justify-center p-4 sm:p-8 md:p-12">
                
                  {openProject == project.id ? (
                    <div className="project.description bg-white rounded-2xl flex items-center justify-center p-6 max-w-full max-h-full transition-all duration-500">
                      <p className="text-black text-center">
                        {project.description || "No Description Found"}
                      </p>
                    </div>
                ) : (  
                  <img src={project.imageScr}
                  alt="Project-img"
                  className="project-image max-w-full max-h-full rounded-2xl object-cover"/>
                )}
                  
                  <button onClick={() => toggleProjects(project.id)} 
                  className="absolute w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md hover:bg-slate-700 transition-colors"
                  style={{top: "150px", left: "370px"}}>
                    <MdOutlineDescription className="text-black text-lg"/>
                  </button>

                  <h2 className="project-title flex items-center gap-3 md:text-3xl text-sm md:font-bold text-black mt-6 z-50 text-nowrap transition-colors duration-300">
                    {project.title} 
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="hover:text-slate-100 transition-colors">
                      <MdOutlineOpenInNew />
                    </a>
                  </h2>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>
    </section>
  )
}

export default ProjectSection
