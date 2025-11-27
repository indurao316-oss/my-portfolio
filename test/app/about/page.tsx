import type { Metadata } from 'next'
import profileData from '@/data/profile.json'

export const metadata: Metadata = {
  title: 'About',
  description: `Learn more about ${profileData.name}, a Software Engineer specializing in WordPress, Shopify, React, and modern web development.`,
}

export default function AboutPage() {
  return (
    <div className="py-16">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <h1 className="section-title text-center">About Me</h1>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="md:col-span-1">
              <div className="card p-6 text-center">
                <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-purple-500 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                  {profileData.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                  {profileData.name}
                </h2>
                <p className="text-primary-600 dark:text-primary-400 mb-4">{profileData.title}</p>
                <div className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                  <p>{profileData.location}</p>
                  <p>
                    <a href={`mailto:${profileData.email}`} className="link">
                      {profileData.email}
                    </a>
                  </p>
                  <p>{profileData.phone}</p>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 space-y-6 text-slate-700 dark:text-slate-300">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  Professional Summary
                </h3>
                <p className="mb-4">{profileData.summary}</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  What I Do
                </h3>
                <div className="space-y-4">
                  <div className="card p-4">
                    <h4 className="font-bold text-slate-900 dark:text-white mb-2">
                      🎨 Frontend Development
                    </h4>
                    <p className="text-sm">
                      Building responsive, accessible web interfaces with React, Next.js, and modern
                      CSS frameworks. Focus on performance optimization and user experience.
                    </p>
                  </div>
                  <div className="card p-4">
                    <h4 className="font-bold text-slate-900 dark:text-white mb-2">
                      🔧 WordPress & Shopify
                    </h4>
                    <p className="text-sm">
                      Custom theme and plugin development for WordPress and Shopify. Creating
                      scalable, maintainable solutions for e-commerce and content platforms.
                    </p>
                  </div>
                  <div className="card p-4">
                    <h4 className="font-bold text-slate-900 dark:text-white mb-2">
                      ⚡ Performance & SEO
                    </h4>
                    <p className="text-sm">
                      Optimizing Core Web Vitals, implementing structured data, and improving page
                      speed. Experienced with Lighthouse, PageSpeed Insights, and SEO best practices.
                    </p>
                  </div>
                  <div className="card p-4">
                    <h4 className="font-bold text-slate-900 dark:text-white mb-2">
                      ♿ Web Accessibility
                    </h4>
                    <p className="text-sm">
                      Building WCAG 2.2 AA compliant components with keyboard navigation, screen
                      reader support, and proper ARIA implementation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card p-8">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Education</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">
                  Master&apos;s in Computer Technology
                </h4>
                <p className="text-slate-600 dark:text-slate-400">Eastern Illinois University</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">
                  Bachelor in Computer Science
                </h4>
                <p className="text-slate-600 dark:text-slate-400">Siddhartha Institute</p>
              </div>
            </div>
          </div>

          <div className="card p-8 mt-8">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Certifications
            </h3>
            <ul className="space-y-2 text-slate-700 dark:text-slate-300">
              <li className="flex items-start">
                <span className="text-primary-600 dark:text-primary-400 mr-2">✓</span>
                <span>Azure Data Fundamentals - AZ-900</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 dark:text-primary-400 mr-2">✓</span>
                <span>AWS Cloud Practitioner – CLF-C02</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
