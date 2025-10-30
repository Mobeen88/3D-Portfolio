import { motion } from "framer-motion";
import Spline from "@splinetool/react-spline";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const HeroSection = () => {
    const sectionRef = useRef(null);
    const starsRef= useRef([]);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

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
                if(trigger.vars.trigger == sectionRef.current) {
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
    <section id="home" ref={sectionRef} className="h-screen bg-gradient-to-b from-emerald-600 to-teal-950 flex xl:flex-row flex-col-reverse items-center justify-between lg:px-24 px-10 relative overflow-hidden">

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

        {/* Left Section */}
        <div className="z-40 xl:mb-0 mb-[20%]">
            <motion.h1 
            initial = {{ opacity: 0, y: 80 }}
            animate = {{ opacity: 1, y: 0 }}
            transition={{
                type: "spring",
                stiffness: 40,
                damping: 25,
                delay: 1.3,
                duration: 1.5,
            }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold z-10 mb-6">
                Hi I'm Mobeen!
            </motion.h1>

            <motion.p
            initial = {{ opacity: 0, y: 80 }}
            animate = {{ opacity: 1, y: 0 }}
            transition={{
                type: "spring",
                stiffness: 40,
                damping: 25,
                delay: 1.8,
                duration: 1.5,
            }}
            className="text-xl md:text-1xl lg:text-2xl text-teal-100 max-w-xl">
                A Developer Who is Passionate about <strong>Crafting Games </strong> and <strong> Web Development </strong>.
            </motion.p>

        </div>

        {/* Right Section*/}
        <Spline className="absolute xl:right-[-10%] right-0 top-[-20%] lg:top-0 bg-gradient-to-b from-emerald-600 to-teal-950" 
        scene="https://prod.spline.design/bTDHnagdQvbKQn49/scene.splinecode" />

    </section>
  )
}

export default HeroSection
