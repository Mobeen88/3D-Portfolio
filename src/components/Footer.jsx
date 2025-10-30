import { FiGithub, FiLinkedin } from "react-icons/fi"

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-stone-300 to-stone-700 text-white py-10 px-6">
        
        <div className="max-wl-6xl mx-auto">
            <div className="flex justify-between items-center">
                
                {/* Logo and Description */}
                <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-100 to-cyan-200 bg-clip-text text-transparent">
                    Mobeen
                </h2>

                {/* Scroll Links */}
                <div>
                    <h3 className="text-xl font-semibold mb-4 bg-gradient-to-r from-slate-100 to-cyan-200 bg-clip-text text-transparent">
                        Connect
                    </h3>
                    <div className="flex space-x-4">
                        <a href="https://github.com/Mobeen88" 
                        target="_blank"
                        className="text-slate-100 hover:text-green-950 transition-colors">
                            <FiGithub className="w-7 h-7"/>
                        </a>

                        <a href="https://www.linkedin.com/in/moveen-ali-4155a9257/" 
                        target="_blank" 
                        className="text-slate-100 hover:text-green-950 transition-colors">
                            <FiLinkedin className="w-7 h-7"/>
                        </a>
                    </div>
                </div>
            </div>
            <div className="border-t border-slate-100 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
                <p className="text-slate-100 text-sm">
                    @ 2025 Mobeen. All rights reserved.
                    <br/>Built with React, TailwindCSS, Javascript, Spline, Gsap and Framer
                </p>

            </div>
        </div>
    </footer>
  )
}

export default Footer
