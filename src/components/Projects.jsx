import React from 'react'
import { Button } from './ui/button'
import { ExternalLink } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: 'Contest Hub',
      technologies: ['React', 'Firebase', 'MongoDB', 'Stripe', 'Tailwind CSS', 'DaisyUI'],
      description: 'A modern contest management platform where users can join competitions and creators can host contests. Features secure authentication, Stripe payments, real-time participant tracking, and multiple contest types including quizzes, coding challenges, and creative competitions.',
      githubUrl: 'https://github.com/juhaer009/contest-hub-client',
      liveUrl: 'https://contest-hub-juhaer009.netlify.app',
      isTerminal: false,
      imageContent: (
        <img 
          alt="Contest Hub - Modern Contest Management Platform" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          src="/contest-hub.png"
        />
      ),
      reverse: false,
    },
    {
      title: 'Eduverse',
      technologies: ['React', 'Firebase', 'MongoDB', 'Tailwind CSS', 'DaisyUI'],
      description: 'A modern online learning platform that allows users to explore, add, update, and delete courses with secure Firebase authentication. Features dark/light themes, dynamic dashboard, and full CRUD course management with smooth animations.',
      githubUrl: 'https://github.com/juhaer009/eduverse-client',
      liveUrl: 'https://eduverse-juhaer009.netlify.app/',
      isTerminal: false,
      imageContent: (
        <img 
          alt="Eduverse - Online Learning Platform" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          src="/eduverse.png"
        />
      ),
      reverse: true,
    },
    {
      title: 'Dragon News',
      technologies: ['React', 'Firebase', 'React Router', 'Tailwind CSS'],
      description: 'A modern news portal with Firebase authentication allowing users to securely access the latest news. Features category-based news browsing, protected routes for authenticated users, and a clean, responsive UI for optimal reading experience.',
      githubUrl: 'https://github.com/juhaer009/dragon-news',
      liveUrl: 'https://dragon-news-juhaer009.netlify.app/category/1',
      isTerminal: false,
      imageContent: (
        <img 
          alt="Dragon News - Modern News Portal" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          src="/dragon-news.png"
        />
      ),
      reverse: false,
    },
  ]

  return (
    <section className="py-20 bg-background-light dark:bg-background-dark" id="projects">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 relative">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Projects</h2>
          <div className="h-10 w-0.5 bg-primary mx-auto animate-bounce"></div>
        </div>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className={`flex flex-col ${project.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12`}
            >
              {/* Project Info */}
              <div className="w-full md:w-1/2">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span 
                      key={tech}
                      className="px-3 py-1 bg-gray-200 dark:bg-card-dark text-xs font-semibold text-gray-700 dark:text-gray-300 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex gap-6 items-center">
                  <Button 
                    className="bg-primary hover:bg-primary/90 text-white text-sm font-semibold"
                    asChild
                  >
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      View Github
                    </a>
                  </Button>
                  {project.liveUrl !== '#' && (
                    <a 
                      className="flex items-center text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors text-sm font-semibold border-b border-transparent hover:border-primary"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Live Site <ExternalLink size={16} className="ml-1" />
                    </a>
                  )}
                </div>
              </div>

              {/* Project Visual */}
              <div className="w-full md:w-1/2">
                <div className={`rounded-lg overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-700 group hover:border-primary/50 transition-colors duration-300 ${
                  project.isTerminal 
                    ? 'bg-gray-900 dark:bg-terminal-dark p-4' 
                    : 'bg-white dark:bg-card-dark relative h-64'
                }`}>
                  {project.isTerminal ? project.terminalContent : project.imageContent}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects