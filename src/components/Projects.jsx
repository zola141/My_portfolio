import React, { useState } from 'react'
import { ExternalLink, Github, Filter } from 'lucide-react'

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const projects = [
    // 42 School Projects
    {
      id: 1,
      title: 'Libft',
      description: 'Recreation of essential C library functions from scratch. This foundational project teaches memory management, string manipulation, and low-level programming concepts.',
      image: '/api/placeholder/400/250',
      technologies: ['C', 'Makefile', 'Memory Management', 'Unit Testing'],
      category: 'c-programming',
      githubUrl: 'https://github.com',
      liveUrl: null,
      featured: true,
      school42: true
    },
    {
      id: 2,
      title: 'ft_printf',
      description: 'Custom implementation of the printf function in C, handling various format specifiers and edge cases with proper memory management.',
      image: '/api/placeholder/400/250',
      technologies: ['C', 'Variadic Functions', 'String Formatting', 'Buffer Management'],
      category: 'c-programming',
      githubUrl: 'https://github.com',
      liveUrl: null,
      featured: false,
      school42: true
    },
    {
      id: 3,
      title: 'get_next_line',
      description: 'Function that reads a text file line by line, regardless of buffer size. Teaches file I/O, static variables, and efficient memory usage.',
      image: '/api/placeholder/400/250',
      technologies: ['C', 'File I/O', 'Static Variables', 'Buffer Management'],
      category: 'c-programming',
      githubUrl: 'https://github.com',
      liveUrl: null,
      featured: false,
      school42: true
    },
    {
      id: 4,
      title: 'Born2beroot',
      description: 'System administration project involving virtual machine setup, user management, security policies, and automated monitoring scripts.',
      image: '/api/placeholder/400/250',
      technologies: ['Linux', 'VirtualBox', 'Bash', 'System Administration', 'Security'],
      category: 'system-admin',
      githubUrl: 'https://github.com',
      liveUrl: null,
      featured: true,
      school42: true
    },
    {
      id: 5,
      title: 'so_long',
      description: '2D game developed using miniLibX graphics library. Player navigates through a map collecting items and avoiding obstacles.',
      image: '/api/placeholder/400/250',
      technologies: ['C', 'miniLibX', 'Game Development', '2D Graphics', 'Event Handling'],
      category: 'game-dev',
      githubUrl: 'https://github.com',
      liveUrl: null,
      featured: true,
      school42: true
    },
    {
      id: 6,
      title: 'push_swap',
      description: 'Sorting algorithm project using two stacks and a limited set of operations. Optimizes for minimum number of moves to sort integers.',
      image: '/api/placeholder/400/250',
      technologies: ['C', 'Algorithms', 'Data Structures', 'Optimization', 'Stack Operations'],
      category: 'algorithms',
      githubUrl: 'https://github.com',
      liveUrl: null,
      featured: false,
      school42: true
    },
    {
      id: 7,
      title: 'minishell',
      description: 'Recreation of bash shell with command parsing, environment variables, redirections, pipes, and built-in commands implementation.',
      image: '/api/placeholder/400/250',
      technologies: ['C', 'Shell Programming', 'Process Management', 'Parsing', 'Unix Systems'],
      category: 'system-programming',
      githubUrl: 'https://github.com',
      liveUrl: null,
      featured: true,
      school42: true
    },
    {
      id: 8,
      title: 'philosophers',
      description: 'Multithreading project solving the dining philosophers problem using mutexes, semaphores, and proper synchronization techniques.',
      image: '/api/placeholder/400/250',
      technologies: ['C', 'Multithreading', 'Mutexes', 'Synchronization', 'Concurrent Programming'],
      category: 'system-programming',
      githubUrl: 'https://github.com',
      liveUrl: null,
      featured: false,
      school42: true
    },
    {
      id: 9,
      title: 'NetPractice',
      description: 'Network configuration exercises covering subnetting, routing, TCP/IP, and network troubleshooting in various scenarios.',
      image: '/api/placeholder/400/250',
      technologies: ['Networking', 'TCP/IP', 'Subnetting', 'Routing', 'Network Configuration'],
      category: 'networking',
      githubUrl: 'https://github.com',
      liveUrl: null,
      featured: false,
      school42: true
    },
    {
      id: 10,
      title: 'cub3d',
      description: '3D game engine inspired by Wolfenstein 3D using raycasting techniques. Renders a 3D perspective from a 2D map.',
      image: '/api/placeholder/400/250',
      technologies: ['C', 'miniLibX', 'Raycasting', '3D Graphics', 'Game Engine'],
      category: 'game-dev',
      githubUrl: 'https://github.com',
      liveUrl: null,
      featured: true,
      school42: true
    },
    {
      id: 11,
      title: 'CPP Modules',
      description: 'Series of C++ projects covering OOP concepts, STL containers, polymorphism, templates, and advanced C++ features.',
      image: '/api/placeholder/400/250',
      technologies: ['C++', 'OOP', 'STL', 'Templates', 'Polymorphism'],
      category: 'cpp-programming',
      githubUrl: 'https://github.com',
      liveUrl: null,
      featured: false,
      school42: true
    },
    {
      id: 12,
      title: 'ft_containers',
      description: 'Recreation of STL containers (vector, map, stack, set) with proper iterators, allocators, and performance optimizations.',
      image: '/api/placeholder/400/250',
      technologies: ['C++', 'STL', 'Data Structures', 'Templates', 'Iterators'],
      category: 'cpp-programming',
      githubUrl: 'https://github.com',
      liveUrl: null,
      featured: false,
      school42: true
    },
    {
      id: 13,
      title: 'webserv',
      description: 'HTTP web server implementation from scratch supporting multiple methods, CGI, virtual hosts, and proper HTTP/1.1 compliance.',
      image: '/api/placeholder/400/250',
      technologies: ['C++', 'HTTP Protocol', 'Socket Programming', 'CGI', 'Web Server'],
      category: 'web-backend',
      githubUrl: 'https://github.com',
      liveUrl: null,
      featured: true,
      school42: true
    },
    {
      id: 14,
      title: 'ft_transcendence',
      description: 'Full-stack web application featuring real-time Pong game, user authentication, chat system, and tournament management.',
      image: '/api/placeholder/400/250',
      technologies: ['React', 'NestJS', 'PostgreSQL', 'WebSocket', 'Docker', 'OAuth'],
      category: 'fullstack',
      githubUrl: 'https://github.com',
      liveUrl: 'https://demo.com',
      featured: true,
      school42: true
    },
    // Personal Projects
    {
      id: 15,
      title: 'Portfolio Website',
      description: 'This responsive portfolio website built with React, featuring dark mode, animations, and modern design patterns.',
      image: '/api/placeholder/400/250',
      technologies: ['React', 'Tailwind CSS', 'Vite', 'Lucide Icons'],
      category: 'frontend',
      githubUrl: 'https://github.com',
      liveUrl: 'https://portfolio.com',
      featured: false,
      school42: false
    }
  ]

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'school42', label: '🎓 42 School' },
    { id: 'c-programming', label: 'C Programming' },
    { id: 'cpp-programming', label: 'C++' },
    { id: 'system-programming', label: 'System Programming' },
    { id: 'game-dev', label: 'Game Development' },
    { id: 'algorithms', label: 'Algorithms' },
    { id: 'networking', label: 'Networking' },
    { id: 'web-backend', label: 'Web Backend' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'system-admin', label: 'System Admin' },
  ]

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : selectedCategory === 'school42'
      ? projects.filter(project => project.school42)
      : projects.filter(project => project.category === selectedCategory)

  const featuredProjects = projects.filter(project => project.featured)
  const school42Projects = projects.filter(project => project.school42)

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container-max section-padding">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            My <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            A collection of projects that showcase my skills and passion for creating 
            innovative solutions
          </p>
        </div>

        {/* 42 School Projects Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4 text-center flex items-center justify-center gap-3">
            <span className="text-3xl">🎓</span>
            42 School Journey
            <span className="text-3xl">🚀</span>
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-center mb-8 max-w-3xl mx-auto">
            A collection of challenging projects from my time at 1337 School (42 Network), 
            showcasing progression from basic C programming to complex system design.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {school42Projects.slice(0, 6).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* Featured Projects */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-8 text-center">
            ⭐ Featured Projects
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} featured />
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                selectedCategory === category.id
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* All Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">
            Want to see more of my work or collaborate on a project?
          </p>
          <a href="#contact" className="btn-primary">
            Let's Work Together
          </a>
        </div>
      </div>
    </section>
  )
}

const ProjectCard = ({ project, featured = false }) => {
  return (
    <div className={`card dark:bg-gray-800 p-4 ${featured ? 'ring-2 ring-primary-200 dark:ring-primary-700' : ''}`}>
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
        {project.title}
        {project.school42 && (
          <span className="ml-2 text-sm bg-black/10 dark:bg-black/50 text-black dark:text-gray-400 px-2 py-1 rounded-full">
            1337 School
          </span>
        )}
      </h3>
    </div>
  )
}

export default Projects
