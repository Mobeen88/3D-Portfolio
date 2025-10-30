import { useEffect, useRef } from "react"
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const ProgressBar = () => {

    const progressBarRef = useRef(null);
    const progressFillRef = useRef(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger)

        //Create a gsap animation that update the width of the progress bar based on the scroll position
        gsap.to(progressFillRef.current, {
            width: "100%",
            ease: "none",
            scrollTrigger: {
                trigger: document.body,
                start: "top top",
                end: "max",
                scrub: 0.3,
                onUpdate: (self) => {
                    //Additional effcts based on progress
                    const progress = self.progress.toFixed(2) 

                    //Change colour based on progress
                    if(progress > 0.75){
                        gsap.to(progressFillRef.current, {backgroundColor: "#0D261C", duration: 0.5})
                    } else if (progress > 0.5){
                        gsap.to(progressFillRef.current, {backgroundColor: "#1A4C39", duration: 0.5})
                    } else if (progress > 0.10){
                        gsap.to(progressFillRef.current, {backgroundColor: "#267355", duration: 0.5})
                    } else{
                        gsap.to(progressFillRef.current, {backgroundColor: "#319B72", duration: 0.5})
                    }
                }
            }
        })

        return () => {
            //Clean up scrollTrigger
            ScrollTrigger.getAll().forEach((trigger) => {
                if(trigger.vars.trigger === document.body) {
                    trigger.kill()
                }
            })
        }

    }, [])

  return (
    <div ref={progressBarRef} className="fixed top-0 left-0 w-full h-[5px] bg-gray-800 z-50">
        <div ref={progressFillRef} className="h-full w-0 bg-[#A1045a] transition-colors duration-300" style={{width: "0%"}}/>
    </div>
  )
}

export default ProgressBar
