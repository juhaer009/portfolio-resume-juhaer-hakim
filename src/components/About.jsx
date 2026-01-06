import React from 'react'
import { Code, Smartphone, Server } from 'lucide-react'

const About = () => {
  const services = [
    {
      icon: Code,
      title: 'Website Development',
    },
    {
      icon: Smartphone,
      title: 'Scalable UI Development',
    },
    {
      icon: Server,
      title: 'Website Hosting',
    },
  ]

  const stats = [
    { number: '12', suffix: '+', label: 'Completed Projects' },
    { number: '1', suffix: '+', label: 'Years of Experience' },
  ]

  return (
    <section className="py-20 bg-white dark:bg-background-dark" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-16">
          {/* Services Timeline */}
          <div className="w-full md:w-1/3 space-y-8 relative">
            <div className="absolute left-2.5 top-2 bottom-2 w-0.5 bg-gray-200 dark:bg-white/10"></div>
            
            {services.map((service, index) => (
              <div key={index} className="relative pl-10">
                <div className="absolute left-0 top-1 w-5 h-5 bg-primary rounded-full border-4 border-white dark:border-[#1a0b2e]"></div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 text-primary">
                    <service.icon size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {service.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* About Content */}
          <div className="w-full md:w-2/3">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              About me
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-10"> 
              I was introduced to web development througout a course project while I was pursuing my Bachelors in Computer Science and Engineering major.Through that, I learned to love the process of creating from scratch. Since then, this has led me to web development as it fulfills my love for learning and building things. 
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-8">
              {stats.map((stat, index) => (
                <div key={index}>
                  <h4 className="text-4xl font-bold mb-1">
                    <span className="dark:text-white text-gray-900">{stat.number}</span>
                    <span className="text-primary">{stat.suffix}</span>
                  </h4>
                  <p className="text-sm text-gray-500 uppercase tracking-wide">
                    {stat.label}
                  </p>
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