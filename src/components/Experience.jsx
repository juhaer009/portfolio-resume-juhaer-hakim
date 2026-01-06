import React from 'react'
import { Briefcase, GraduationCap, Calendar } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      type: 'experience',
      title: 'Web Developer',
      company: 'Self Employed',
      period: '2024 - Present',
      description: 'Developing responsive and scalable web applications using MERN Stack'
    }
  ]

  const education = [
    {
      type: 'education',
      title: 'B.Sc in Computer Science and Engineering',
      institution: 'BRAC University',
      period: '2019 - 2024',
      description: 'Graduated with a Bachelors degree in CSE major'
    }
  ]

  const TimelineItem = ({ item, isLeft = false }) => (
    <div className={`flex items-center mb-8 ${isLeft ? 'flex-row-reverse' : ''}`}>
      <div className={`flex-1 ${isLeft ? 'text-right pr-8' : 'pl-8'}`}>
        <div className={`bg-white dark:bg-card-dark backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:bg-gray-50 dark:hover:bg-gray-800/70 transition-all duration-300 ${isLeft ? 'text-right' : 'text-left'}`}>
          <div className={`flex items-center gap-2 mb-2 ${isLeft ? 'justify-end' : 'justify-start'}`}>
            {item.type === 'experience' ? (
              <Briefcase className="w-5 h-5 text-orange-500" />
            ) : (
              <GraduationCap className="w-5 h-5 text-orange-500" />
            )}
            <span className="text-orange-500 text-sm font-medium uppercase tracking-wider">
              {item.type}
            </span>
          </div>
          
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
            {item.title}
          </h3>
          
          <p className="text-gray-600 dark:text-gray-400 mb-2">
            {item.company || item.institution}
          </p>
          
          <div className={`flex items-center gap-2 mb-3 text-gray-500 dark:text-gray-500 text-sm ${isLeft ? 'justify-end' : 'justify-start'}`}>
            <Calendar className="w-4 h-4" />
            <span>{item.period}</span>
          </div>
          
          <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>
      
      {/* Timeline dot */}
      <div className="relative">
        <div className="w-4 h-4 bg-orange-500 rounded-full border-4 border-white dark:border-background-dark z-10 relative"></div>
      </div>
      
      <div className={`flex-1 ${isLeft ? 'pl-8' : 'pr-8'}`}></div>
    </div>
  )

  return (
    <section id="experience" className="py-20 bg-background-light dark:bg-background-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Experience & <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">Education</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-orange-500 to-orange-600"></div>
          
          {/* Experience Items */}
          {experiences.map((item, index) => (
            <TimelineItem key={`exp-${index}`} item={item} isLeft={false} />
          ))}
          
          {/* Education Items */}
          {education.map((item, index) => (
            <TimelineItem key={`edu-${index}`} item={item} isLeft={true} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience