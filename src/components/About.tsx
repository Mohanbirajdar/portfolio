'use client'

import { Code, Database, Palette, Smartphone } from 'lucide-react'

export default function About() {
  const skills = [
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Programming & Web Development',
      description: 'C/C++, Python, Java, JavaScript, React.js, Node.js, Laravel',
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: 'Data Analytics & Cloud',
      description: 'Pandas, NumPy, Machine Learning, AWS, Azure, Docker, Tableau',
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: 'Embedded Systems & IoT',
      description: 'Arduino, ESP32, Raspberry Pi, IoT Systems, Sensor Integration',
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: 'Databases & Tools',
      description: 'MySQL, MongoDB, Git/GitHub, RESTful APIs, Power BI, Postman',
    },
  ]

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4 transition-colors duration-300">About Me</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto transition-colors duration-300">
            I'm a passionate Electronics & Computer Engineering student with experience in 
            IoT development, full-stack web development, and data analytics.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 transition-colors duration-300">
              Building Smart Solutions
            </h3>
            <div className="space-y-4 text-gray-600 dark:text-gray-300 transition-colors duration-300">
              <p>
                I specialize in developing IoT applications, full-stack web solutions, and data analytics projects. 
                Currently pursuing my Bachelor's in Electronics & Computer Engineering at Maharashtra Institute 
                of Technology with a CGPA of 9.4.
              </p>
            </div>

            <div className="mt-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 transition-colors duration-300">
                Technologies I work with:
              </h4>
              <div className="flex flex-wrap gap-2">
                {[
                  'C/C++', 'Python', 'Java', 'JavaScript', 'React.js', 'Node.js',
                  'Laravel', 'AWS', 'Azure', 'Docker', 'MySQL', 'MongoDB',
                  'Arduino', 'ESP32', 'IoT', 'Machine Learning', 'Tableau', 'Power BI'
                ].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium transition-colors duration-300 hover:scale-105"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="p-6 bg-gray-50 dark:bg-gray-800/50 rounded-lg hover:shadow-lg dark:hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-transparent dark:border-gray-700/50"
              >
                <div className="text-blue-600 dark:text-blue-400 mb-4 transition-colors duration-300">{skill.icon}</div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2 transition-colors duration-300">
                  {skill.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm transition-colors duration-300">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
