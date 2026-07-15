import React from 'react'
import { MapPin, Calendar, GraduationCap } from 'lucide-react'

const About = () => {
  const stats = [
    { label: 'Years of Experience', value: '3+' },
    { label: 'Projects Completed', value: '25+' },
    { label: 'Technologies Used', value: '15+' },
    { label: 'Coffee Consumed', value: '∞' },
  ]

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container-max section-padding">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <h2 className="text-4xl font-bold mb-6">
              About <span className="text-gradient">Me</span>
            </h2>
            
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                I'm a passionate software engineer who graduated from the prestigious 
                <strong className="text-primary-600"> 1337 School</strong>, part of the 
                42 Network. My journey in technology began with curiosity and has evolved 
                into a deep passion for creating meaningful digital experiences.
              </p>
              
              <p>
                At 1337 School, I learned to think differently about problem-solving, 
                embracing peer-to-peer learning and project-based education. This unique 
                approach has shaped my ability to tackle complex challenges with creativity 
                and collaboration.
              </p>
              
              <p>
                I specialize in full-stack development with a focus on modern web 
                technologies. I'm always eager to learn new technologies and take on 
                challenging projects that push the boundaries of what's possible.
              </p>
            </div>

            {/* Personal Info */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3 text-gray-700">
                <MapPin className="h-5 w-5 text-primary-600" />
                <span>Based in Morocco</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <GraduationCap className="h-5 w-5 text-primary-600" />
                <span>1337 School Graduate</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <Calendar className="h-5 w-5 text-primary-600" />
                <span>Available for new opportunities</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="space-y-8">
            {/* Profile Card */}
            <div className="card p-8 group hover:shadow-2xl transition-all duration-300">
              <div className="text-center">
                <div className="relative w-40 h-40 mx-auto mb-6 group-hover:scale-105 transition-transform duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
                  <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-xl">
                    <img 
                      src="/images/20260203_073110.jpg"
                      alt="salah eddine zine"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                      style={{
                        filter: 'contrast(1.1) brightness(1.05)'
                      }}
                    />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">salah eddine zine</h3>
                <p className="text-sm text-primary-600 font-medium mb-2">aka szine-</p>
                <p className="text-primary-600 font-medium">Software Engineer</p>
                <div className="mt-4 flex justify-center">
                  <div className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm font-medium flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    Available
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="card p-6 text-center">
                  <div className="text-3xl font-bold text-primary-600 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
