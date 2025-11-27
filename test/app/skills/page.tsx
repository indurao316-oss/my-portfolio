import type { Metadata } from 'next'
import skillsData from '@/data/skills.json'

export const metadata: Metadata = {
  title: 'Skills',
  description: 'Technical skills and expertise in web development, including WordPress, Shopify, React, TypeScript, and more.',
}

export default function SkillsPage() {
  return (
    <div className="py-16">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="section-title">Skills & Expertise</h1>
            <p className="section-subtitle mx-auto">
              Technologies and tools I use to build high-quality web experiences
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {skillsData.categories.map((category) => (
              <div key={category.name} className="card p-6">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                  <span className="w-2 h-2 bg-primary-600 dark:bg-primary-400 rounded-full mr-3" />
                  {category.name}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-md text-sm font-medium hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 card p-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 text-center">
              My Approach
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-primary-600 dark:text-primary-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">Performance First</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Optimizing every asset, request, and render for lightning-fast experiences
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-primary-600 dark:text-primary-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">Accessible to All</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Building inclusive interfaces that work for everyone, regardless of ability
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-primary-600 dark:text-primary-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">Security Conscious</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Writing secure code with proper validation, sanitization, and best practices
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
