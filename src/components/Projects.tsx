'use client'

import { useState } from 'react'
import { ExternalLink, Github } from 'lucide-react'

export default function Projects() {
  const [filter, setFilter] = useState('all')

  const projects = [
    {
      id: 1,
      title: 'FirstJob Platform',
      description: 'A comprehensive platform for student development and growth connecting students, recruiters, and college TPOs. Features job posting, candidate shortlisting, skill development resources, resume builder, and news updates.',
      image: '/api/placeholder/400/300',
      tags: ['Laravel', 'React', 'Angular', 'Python', 'Bootstrap', 'JavaScript'],
      category: 'fullstack',
      github: 'https://github.com/mohanbirajdar/firstjob',
      live: '#',
    },
    {
      id: 2,
      title: 'Symetrique Platform',
      description: 'Enterprise web application developed during internship. Built from scratch handling both frontend and backend with SEO optimization. Platform for data analytics and business insights.',
      image: '/api/placeholder/400/300',
      tags: ['Full Stack', 'Data Analytics', 'SEO', 'Web Development'],
      category: 'fullstack',
      github: '#',
      live: 'https://thesymetrique.com',
    },
    {
      id: 3,
      title: 'LimitLock IoT Vehicle Monitoring',
      description: 'Real-time vehicle speed monitoring system using ESP32, GPS, and Firebase. Features speed limit detection, SMS alerts, and live tracking dashboard.',
      image: '/api/placeholder/400/300',
      tags: ['ESP32', 'IoT', 'GPS', 'Firebase', 'C++'],
      category: 'iot',
      github: 'https://github.com/mohanbirajdar/limitlock',
      live: '#',
    },
    {
      id: 4,
      title: 'AquaAlert Water Monitoring',
      description: 'Smart water resource monitoring solution with ESP32, sensors, and real-time data analytics. Monitors water quality and level with automated alerts.',
      image: '/api/placeholder/400/300',
      tags: ['Android Studio', 'Kotlin', 'Streamlit', 'C', 'Python', 'IoT'],
      category: 'iot',
      github: 'https://github.com/mohanbirajdar/aquaalert',
      live: '#',
    },
    {
      id: 5,
      title: 'Hotel Ease Platform',
      description: 'Room and mess booking platform for hotels and accommodations. Features booking management, room availability, and user-friendly interface for seamless reservation experience.',
      image: '/api/placeholder/400/300',
      tags: ['Web Development', 'Booking System', 'JavaScript', 'CSS'],
      category: 'fullstack',
      github: 'https://github.com/mohanbirajdar/hotel-ease',
      live: 'https://hotel-ease-room-mess-booking.vercel.app/',
    },
    {
      id: 6,
      title: 'MIT News Platform',
      description: 'News portal platform for MIT college featuring latest updates, announcements, and college news. Responsive design with modern UI/UX for enhanced user experience.',
      image: '/api/placeholder/400/300',
      tags: ['HTML', 'CSS', 'JavaScript', 'Web Design', 'News Portal'],
      category: 'frontend',
      github: 'https://github.com/mohanbirajdar/MIT_News_Portal',
      live: 'https://mohanbirajdar.github.io/MIT_News_Portal/',
    },
    {
      id: 7,
      title: 'Data Analysis Projects',
      description: 'Comprehensive data analysis projects including Sales Data Analysis, COVID-19 Data Analysis, and YouTube Spotify Data Analysis. Utilizing Python for data processing and visualization.',
      image: '/api/placeholder/400/300',
      tags: ['Python', 'Data Analysis', 'Pandas', 'NumPy', 'Visualization'],
      category: 'analytics',
      github: 'https://github.com/mohanbirajdar/data-analysis',
      live: '#',
    },
    {
      id: 8,
      title: 'Smart IoT Controller',
      description: 'Versatile IoT control system for home automation and industrial applications. Features remote control and monitoring capabilities with sensor integration.',
      image: '/api/placeholder/400/300',
      tags: ['Arduino', 'ESP32', 'IoT', 'Automation', 'Sensors'],
      category: 'iot',
      github: 'https://github.com/mohanbirajdar/smart-controller',
      live: '#',
    },
  ]

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'iot', label: 'IoT & Embedded' },
    { id: 'analytics', label: 'Data Analytics' },
    { id: 'frontend', label: 'Frontend' },
  ]

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter)

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4 transition-colors duration-300">Projects</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto transition-colors duration-300">
            Here are some of my recent projects that showcase my skills and experience
            in web development.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filterOption) => (
            <button
              key={filterOption.id}
              onClick={() => setFilter(filterOption.id)}
              className={`px-6 py-2 rounded-full font-medium transition-colors duration-200 ${
                filter === filterOption.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-blue-50 border border-gray-300'
              }`}
            >
              {filterOption.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-200 group"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <div className="w-full h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                  <span className="text-white text-lg font-medium">
                    {project.title}
                  </span>
                </div>
                
                {/* Overlay with links */}
                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center space-x-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white rounded-full text-gray-900 hover:bg-gray-100 transition-colors duration-200"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white rounded-full text-gray-900 hover:bg-gray-100 transition-colors duration-200"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-md font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No projects message */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">No projects found for this category.</p>
          </div>
        )}
      </div>
    </section>
  )
}