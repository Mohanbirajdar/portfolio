'use client'

import { Calendar, MapPin, ExternalLink } from 'lucide-react'

export default function Experience() {
  const experiences = [
    {
      id: 1,
      company: 'Symetrique',
      position: 'Data Analyst & Full Stack Developer',
      location: 'United States, Remote',
      duration: 'February 2025 – Present',
      type: 'Internship',
      description: [
        'Working in both Data Analytics and Full Stack Web Development roles',
        'Collected and cleaned datasets, automated data pipelines using Python (Pandas/NumPy)',
        'Analyzed data using Excel, Python, and visualization tools to generate business insights',
        'Built a complete platform from scratch handling both frontend and backend development',
        'Implemented SEO optimization to boost site visibility and performance',
        'Ensured smooth user experience across the entire web application'
      ],
      projects: [
        { name: 'thesymetrique.com', url: 'https://thesymetrique.com' },
        { name: 'test.thesymetrique.com', url: 'https://test.thesymetrique.com' }
      ],
      technologies: ['Python', 'Pandas', 'NumPy', 'Excel', 'Full Stack Development', 'SEO', 'Data Analytics']
    },
    {
      id: 2,
      company: 'Codesoft',
      position: 'Web Developer',
      location: 'India, Remote',
      duration: 'October 2023 – November 2023',
      type: 'Internship',
      description: [
        'Built large-scale projects to gain hands-on experience in full-stack web development',
        'Gained strong understanding of development methodologies and best practices',
        'Learned deployment processes and project lifecycle management',
        'Developed diverse projects including portfolio websites and job boards',
        'Created HotelEase platform for accommodation booking',
        'Built MIT News platform for college news and announcements'
      ],
      projects: [
        { name: 'Portfolio Websites', url: '#' },
        { name: 'Job Board Platform', url: '#' },
        { name: 'HotelEase Platform', url: 'https://hotel-ease-room-mess-booking.vercel.app/' },
        { name: 'MIT News Platform', url: 'https://mohanbirajdar.github.io/MIT_News_Portal/' }
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'Web Development', 'Full Stack', 'Deployment']
    }
  ]

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4 transition-colors duration-300">Professional Experience</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto transition-colors duration-300">
            My journey in software development and data analytics through meaningful internships and projects.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <div key={exp.id} className="relative">
              {/* Timeline line */}
              {index !== experiences.length - 1 && (
                <div className="absolute left-8 top-24 w-0.5 h-32 bg-blue-200 dark:bg-blue-600 transition-colors duration-300"></div>
              )}
              
              {/* Experience card */}
              <div className="flex items-start space-x-6 mb-12">
                {/* Timeline dot */}
                <div className="flex-shrink-0 w-16 h-16 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center transition-colors duration-300">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
                
                {/* Content */}
                <div className="flex-1 bg-white dark:bg-gray-700 rounded-lg shadow-lg dark:shadow-2xl p-8 transition-all duration-300 border border-transparent dark:border-gray-600">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 transition-colors duration-300">{exp.position}</h3>
                      <h4 className="text-xl text-blue-600 dark:text-blue-400 font-semibold transition-colors duration-300">{exp.company}</h4>
                      <div className="flex items-center text-gray-600 dark:text-gray-300 mt-2 transition-colors duration-300">
                        <MapPin className="w-4 h-4 mr-2" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                    <div className="mt-4 md:mt-0 text-right">
                      <span className="inline-block bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 px-3 py-1 rounded-full text-sm font-medium mb-2 transition-colors duration-300">
                        {exp.type}
                      </span>
                      <p className="text-sm text-gray-800 dark:text-gray-100 font-semibold tracking-wide">{exp.duration}</p>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-6">
                    <ul className="space-y-3">
                      {exp.description.map((item, idx) => (
                        <li key={idx} className="text-gray-700 dark:text-gray-200 flex items-start leading-relaxed">
                          <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span className="break-words">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mb-6">
                    <h5 className="font-semibold text-gray-900 dark:text-gray-100 mb-3 transition-colors duration-300">Technologies Used:</h5>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-full text-sm transition-colors duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Projects */}
                  {exp.projects.length > 0 && (
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-3">Key Projects:</h5>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {exp.projects.map((project, idx) => (
                          <a
                            key={idx}
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center space-x-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                          >
                            <ExternalLink className="w-4 h-4 text-blue-600 dark:text-blue-300" />
                            <span className="text-gray-700 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-300 break-words">{project.name}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}