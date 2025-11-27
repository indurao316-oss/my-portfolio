import Hero from '@/components/Hero'
import Link from 'next/link'
import projectsData from '@/data/projects.json'
import { Project } from '@/types'

export default function Home() {
  const featuredProjects = projectsData.filter((p: Project) => p.featured).slice(0, 3)

  return (
    <>
      <Hero />

      {/* Featured Projects */}
      <section className="py-16 bg-slate-50 dark:bg-slate-950">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle mx-auto">
              Some of my recent work showcasing performance optimization, accessibility, and modern
              web development
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {featuredProjects.map((project: Project) => (
              <Link key={project.id} href={`/projects/${project.id}`} className="card p-6 block">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag) => (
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

          <div className="text-center">
            <Link href="/projects" className="btn btn-primary btn-lg">
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container">
          <div className="card p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              Let&apos;s Work Together
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
              I&apos;m always interested in hearing about new projects and opportunities. Whether you have
              a question or just want to say hi, feel free to reach out!
            </p>
            <Link href="/contact" className="btn btn-primary btn-lg">
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
