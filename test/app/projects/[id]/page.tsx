import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import projectsData from '@/data/projects.json'
import { Project } from '@/types'

interface ProjectPageProps {
  params: {
    id: string
  }
}

export function generateStaticParams() {
  return projectsData.map((project: Project) => ({
    id: project.id,
  }))
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = projectsData.find((p: Project) => p.id === params.id)

  if (!project) {
    return {
      title: 'Project Not Found',
    }
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: project.image ? [project.image] : [],
    },
  }
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = projectsData.find((p: Project) => p.id === params.id)

  if (!project) {
    notFound()
  }

  return (
    <div className="py-16">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Back Link */}
          <Link
            href="/projects"
            className="inline-flex items-center text-primary-600 dark:text-primary-400 hover:underline mb-8 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Projects
          </Link>

          {/* Project Header */}
          <article>
            <header className="mb-8">
              <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
                {project.title}
              </h1>
              <p className="text-xl text-slate-600 dark:text-slate-400 mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </header>

            {/* Project Image */}
            {project.image && project.image.startsWith('http') && (
              <div className="relative h-96 mb-12 rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-800">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}

            {/* Project Details */}
            <div className="prose prose-slate dark:prose-invert max-w-none">
              <section className="mb-12">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  Overview
                </h2>
                <p className="text-slate-700 dark:text-slate-300">{project.longDescription}</p>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  Challenges
                </h2>
                <ul className="space-y-3">
                  {project.challenges.map((challenge, index) => (
                    <li
                      key={index}
                      className="flex items-start text-slate-700 dark:text-slate-300"
                    >
                      <span className="text-primary-600 dark:text-primary-400 mr-3 mt-1">▸</span>
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  Outcomes & Results
                </h2>
                <ul className="space-y-3">
                  {project.outcomes.map((outcome, index) => (
                    <li
                      key={index}
                      className="flex items-start text-slate-700 dark:text-slate-300"
                    >
                      <span className="text-green-600 dark:text-green-400 mr-3 mt-1">✓</span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  Technologies Used
                </h2>
                <div className="flex flex-wrap gap-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          </article>

          {/* Other Projects */}
          <div className="mt-16 pt-16 border-t border-slate-200 dark:border-slate-800">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 text-center">
              Other Projects
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {projectsData
                .filter((p: Project) => p.id !== project.id)
                .slice(0, 2)
                .map((otherProject: Project) => (
                  <Link
                    key={otherProject.id}
                    href={`/projects/${otherProject.id}`}
                    className="card p-6 block hover:shadow-lg transition-shadow"
                  >
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                      {otherProject.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3 line-clamp-2">
                      {otherProject.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {otherProject.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
