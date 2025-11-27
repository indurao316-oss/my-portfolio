import type { Metadata } from 'next'
import Timeline from '@/components/Timeline'
import experienceData from '@/data/experience.json'
import { Experience } from '@/types'

export const metadata: Metadata = {
  title: 'Experience',
  description: 'Professional work experience as a Software Engineer at Western Union and Aeccentric AISolutions.',
}

export default function ExperiencePage() {
  return (
    <div className="py-16">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="section-title">Work Experience</h1>
            <p className="section-subtitle mx-auto">
              My professional journey building high-performance web experiences
            </p>
          </div>

          <Timeline experiences={experienceData as Experience[]} />

          <div className="mt-16 card p-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 text-center">
              Key Achievements
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start">
                <span className="text-3xl mr-4">🚀</span>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-1">
                    Performance Optimization
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Improved Core Web Vitals from &quot;needs improvement&quot; to &quot;good&quot; across multiple
                    high-traffic pages
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-3xl mr-4">⏱️</span>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-1">
                    Build Time Reduction
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Reduced new page build time by 45% through reusable components and WP REST
                    integrations
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-3xl mr-4">♿</span>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-1">
                    Accessibility Compliance
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Built WCAG 2.2 AA compliant components that passed all internal accessibility
                    audits
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-3xl mr-4">💰</span>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-1">Cost Savings</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Saved $500/month by building app-free Shopify solutions with native functionality
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-3xl mr-4">🔒</span>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-1">
                    Security Excellence
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Zero high-severity security issues in quarterly scans through secure coding
                    practices
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-3xl mr-4">📈</span>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-1">
                    SEO Improvements
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Improved organic visibility through structured data, sitemaps, and technical SEO
                    optimizations
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
