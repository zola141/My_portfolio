import React from 'react'
import { Database, Globe, Server, Code } from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: <Globe className="h-8 w-8" />,
      skills: ['HTML', 'CSS', 'JS', 'React'],
      color: 'from-black to-black'
    },
    {
      title: 'Backend',
      icon: <Server className="h-8 w-8" />,
      skills: ['Express', 'Python'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Database',
      icon: <Database className="h-8 w-8" />,
      skills: ['MongoDB', 'MariaDB', 'SQL'],
      color: 'from-purple-500 to-violet-500'
    },
    {
      title: 'Common Core',
      icon: <Code className="h-8 w-8" />,
      skills: ['Linux', 'C', 'C++', 'Bash', 'Docker'],
      color: 'from-orange-500 to-amber-500'
    }
  ]

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container-max section-padding">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            My <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive set of technologies and tools I use to bring ideas to life
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <div key={index} className="card p-6 group hover:scale-105">
              {/* Category Header */}
              <div className="flex items-center mb-6">
                <div className={`p-3 rounded-lg bg-gradient-to-r ${category.color} text-white mr-4`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="flex items-center justify-between p-2 rounded-lg bg-gray-50 group-hover:bg-white transition-colors duration-200"
                  >
                    <span className="text-gray-700 font-medium">{skill}</span>
                    <div className="w-2 h-2 rounded-full bg-primary-500"></div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
