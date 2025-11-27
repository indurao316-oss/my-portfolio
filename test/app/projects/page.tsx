'use client'

import { useState } from 'react'
import ProjectCard from '@/components/ProjectCard'
import projectsData from '@/data/projects.json'
import { Project } from '@/types'

export default function ProjectsPage() {
  const [selectedTag, setSelectedTag] = useState<string>('all')

  const allTags = ['all', ...Array.from(new Set(projectsData.flatMap((p: Project) => p.tags)))]
  const filteredProjects =
    selectedTag === 'all'
      ? projectsData
      : projectsData.filter((p: Project) => p.tags.includes(selectedTag))

  return (
    <div className="py-16">
      <div className="container">
        <div className="text-center mb-12">
          <h1 className="section-title">Projects</h1>
          <p className="section-subtitle mx-auto">
            A collection of my work showcasing various technologies and solutions
          </p>
        </div>

        {/* Filter Tags */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                selectedTag === tag
                  ? 'bg-primary-600 text-white dark:bg-primary-500'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
              aria-pressed={selectedTag === tag}
            >
              {tag === 'all' ? 'All' : tag}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((project: Project, index: number) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-600 dark:text-slate-400">
              No projects found with the selected tag.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
