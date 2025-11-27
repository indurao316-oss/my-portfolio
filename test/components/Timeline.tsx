'use client'

import { Experience } from '@/types'

interface TimelineProps {
  experiences: Experience[]
}

export default function Timeline({ experiences }: TimelineProps) {
  return (
    <div className="relative">
      {/* Timeline line */}
      <div
        className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-700 -translate-x-1/2"
        aria-hidden="true"
      />

      <div className="space-y-12">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="relative flex flex-col md:flex-row gap-8 md:gap-12 items-start"
          >
            {/* Timeline dot */}
            <div
              className="absolute left-0 md:left-1/2 w-4 h-4 bg-primary-600 dark:bg-primary-400 rounded-full border-4 border-white dark:border-slate-900 -translate-x-1/2 z-10"
              aria-hidden="true"
            />

            {/* Content */}
            <div
              className={`w-full md:w-1/2 pl-8 md:pl-0 ${
                index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto'
              }`}
            >
              <div className="card p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                    {exp.position}
                  </h3>
                  <p className="text-primary-600 dark:text-primary-400 font-semibold mb-1">
                    {exp.company}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {exp.location} • {exp.startDate} - {exp.endDate}
                  </p>
                </div>

                <ul className="space-y-2 text-slate-700 dark:text-slate-300 text-sm mb-4">
                  {exp.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-primary-600 dark:text-primary-400 mr-2 mt-1">▸</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.slice(0, 8).map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                  {exp.technologies.length > 8 && (
                    <span className="text-xs px-2 py-1 text-slate-600 dark:text-slate-400">
                      +{exp.technologies.length - 8} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
