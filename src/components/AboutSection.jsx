import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const AboutSection = () => {

    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const introRef = useRef(null);
    const imgRef = useRef(null);
    const titleLineRef = useRef(null);
    const starsRef= useRef([]);

    const frontendSkills = ["HTML", "CSS", "React", "Vite", "TailwindCSS", "WebGL", "Spline", "GSAP"];
    const backendSkills = ["Python", "Java", "JavaScript"];
    const gameEngines = ["Pygames", "Godot"];

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        //Title Animation
        gsap.fromTo(
            titleRef.current,
            { y: 50, opacity: 0 },
            { y: 0,
                opacity: 1,
                duration: 0.8,
                scrollTrigger: { trigger: sectionRef.current, start: "top 70%",toggleActions: "play none none reverse",},
            }
        );

        //Title line animation
        gsap.fromTo(
        titleLineRef.current,
        { width: "0%", opacity: 0 },
        {
            width: "100%",
            opacity: 1,
            duration: 2,
            ease: "power3.inOut",
            scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
            }
        }
        )

        //Intro Animation
        gsap.fromTo(
        introRef.current,
            { y: 50, opacity: 0, filter: "blur(10px)" },
            { y: 0,
                opacity: 1,
                filter: "blur(0px)",
                duration: 1.2,
                scrollTrigger: { trigger: sectionRef.current, start: "top 65%", toggleActions: "play none none reverse",},
            }
        );

        gsap.fromTo(
            imgRef.current,
            { y: 50, opacity: 0 },
            { y: 0,
                opacity: 1,
                duration: 1,
                delay: 0.2,
                scrollTrigger: { trigger: sectionRef.current, start: "top 60%", toggleActions: "play none none reverse",},
            }
        );

        //Starts animation with different speeds and directions
        starsRef.current.forEach((star, index) =>{
            const direction = index % 2 === 0 ? 1 : -1;
            const speed = 0.5 + Math.random() * 0.5;

            gsap.to(star, {
                x: `${direction * (100 + index * 20)}`,
                y: `${direction * (-50 - index * 10)}`,
                rotation: direction * 360,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: speed,
                }
            })
        })

        return () => {
            ScrollTrigger.getAll().forEach((trigger) => {
                if(trigger.vars.trigger === sectionRef.current) {
                    trigger.kill()
                }
            })
        }

    }, []);

    const addToStars = (el) => {
        if(el && !starsRef.current.includes(el)) {
            starsRef.current.push(el)
        }
    }

  return (
    <section id="about" ref={sectionRef} className="min-h-screen bg-gradient-to-b from-teal-950 to-teal-700 flex flex-col items-center justify-center px-5 lg:px-24">
        
        <div className="absolute inset-0 overflow-hidden ">
            {/* Stars */}
            {[...Array(10)].map((_, i) => (
                <div 
                ref={addToStars}
                key={`star-${i}`}
                className="absolute rounded-full"
                style={{
                    width: `${10+ i * 3}px`,
                    height: `${10+ i * 3}px`,
                    backgroundColor: "white",
                    opacity: 0.2 + Math.random() * 0.4,
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                }}/>
            ))}
        </div>
        
        {/* Title */}
        <div className="container mx-auto px-4 mb-16 relative z-10">
            <h1 ref={titleRef} className="text-4xl md:text-6xl font-bold text-center text-white opacity-0 mb-10">
                About Me
            </h1>
            <div ref={titleLineRef} className="w-0 h-1 bg-gradient-to-r from-emerald-600 to-teal-600 mx-auto opacity-0">
                
          </div>
        </div>
        

        {/* Intro + Image */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
            
            <img
            ref={imgRef}
            src="images/Pfp.jpeg"
            alt="Profile-img"
            className="lg:h-[40rem] md:h-[25rem] rounded-full border-4 border-slate-100 object-cover opacity-0 m-20"/>


            <h3 ref={introRef} className="text-center text-sm md:text-xl font-bold text-slate-100 lg:max-w-[45rem] max-w-[27rem] tracking-wider text-center opacity-0">
                I'm a Computer Science Student based in London who's passionate about <strong>Crafting Games </strong> and <strong> Web Development.</strong>
                <br /><br /> 
                {/* Diversed in multiple programming languages including: <br /> <br /> */}

                <div className="p-6 rounded-xl border-slate-100 border hover:-translate-y-1 transition-all space-y-4 bg-teal-900">
                    <p className="flex text-center justify-center text-2xl underline">Frontend</p>
                    <div className="flex flex-wrap gap-3 items-center justify-center">
                        {frontendSkills.map((skill, key) =>(
                            <span key={key} className="bg-teal-600 text-black py-1 px-4 space-x-4 rounded-full text-sm hover:stone-100 hover:shadow-[0_2px_8px_rgba(59, 130, 246, 0.1)] transition-all">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                <br /><br />

                <div className="p-6 rounded-xl border-slate-100 border hover:-translate-y-1 transition-all space-y-4 bg-teal-900">
                    <p className="flex text-center justify-center text-2xl underline">Backend</p>
                    <div className="flex flex-wrap gap-3 items-center justify-center">
                        {backendSkills.map((skill, key) =>(
                            <span key={key} className="bg-teal-600 text-black py-1 px-3 rounded-full text-sm hover:stone-100 hover:shadow-[0_2px_8px_rgba(59, 130, 246, 0.1)] transition-all">
                                {skill}
                            </span>
                        ))}
                    </div>  
                </div>

                <br /><br />    

                <div className="p-6 rounded-xl border-slate-100 border hover:-translate-y-1 transition-all space-y-4 bg-teal-900">
                    <p className="flex text-center justify-center text-2xl underline">Game Engines</p>
                    <div className="flex flex-wrap gap-3 items-center justify-center">
                        {gameEngines.map((skill, key) =>(
                            <span key={key} className="bg-teal-600 text-black py-1 px-3 rounded-full text-sm hover:stone-100 hover:shadow-[0_2px_8px_rgba(59, 130, 246, 0.1)] transition-all">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

            </h3>

        </div>

    </section>
  );
};

export default AboutSection;
