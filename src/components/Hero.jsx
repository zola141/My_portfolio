import React from 'react'
import { ChevronDown, Download } from 'lucide-react'
import TypewriterEffect from './TypewriterEffect'

const Hero = () => {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-primary-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pt-16 transition-colors duration-300">
      <div className="container-max section-padding text-center">
        <div className="animate-fade-in">
          {/* Main Photo */}
          <div className="mx-auto mb-6 w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-white shadow-lg">
            <img src="/images/20260203_073110.jpg" alt="salah eddine zine" className="w-full h-full object-cover" />
          </div>

          {/* Greeting */}
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-4 animate-slide-up">
            Hello, I'm
          </p>
          
          {/* Name */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
            <span className="text-gradient">salah eddine zine</span>
          </h1>
          
          {/* Animated Title */}
          <h2 className="text-2xl md:text-4xl text-gray-700 dark:text-gray-300 font-medium mb-6 animate-slide-up min-h-[3rem] flex items-center justify-center">
            <TypewriterEffect 
              texts={[
                'Full Stack Developer',
                'Software Engineer', 
                '1337 School Graduate',
                'Problem Solver',
                'Code Craftsman',
                'Innovation Driver'
              ]}
              speed={120}
              deleteSpeed={80}
              pauseTime={2500}
            />
          </h2>
          
          {/* School */}
          <div className="flex items-center justify-center mb-8 animate-slide-up">
            <div className="bg-primary-100 dark:bg-primary-900/50 text-primary-800 dark:text-primary-300 px-4 py-2 rounded-full font-medium border border-primary-200 dark:border-primary-700">
              🎓 1337 School Graduate
            </div>
          </div>
          
          {/* Description */}
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed animate-slide-up">
            Passionate about creating innovative software solutions and building 
            exceptional user experiences. I love turning complex problems into 
            simple, beautiful, and intuitive solutions.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up">
            <a href="#projects" className="btn-primary">
              View My Work
            </a>
            <a href="#contact" className="btn-secondary">
              Get In Touch
            </a>
            <a 
              href="/resume.pdf" 
              download
              className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </div>
          
          {/* Scroll Indicator */}
          <button
            onClick={scrollToAbout}
            className="animate-bounce-slow text-gray-400 dark:text-gray-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
          >
            <ChevronDown className="h-8 w-8 mx-auto" />
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
