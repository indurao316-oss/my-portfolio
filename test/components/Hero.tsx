'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      <div className="container">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6">
              Hi, I&apos;m <span className="text-primary-600 dark:text-primary-400">Indu Rao</span>
            </h1>
            <p className="text-xl sm:text-2xl text-slate-700 dark:text-slate-300 mb-4">
              Software Engineer
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-2xl">
              I build high-performance, SEO-friendly, and accessible web experiences with 4 years of
              hands-on expertise in WordPress, Shopify, React, and modern web technologies.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="btn btn-primary btn-lg"
                aria-label="View my projects"
              >
                View My Work
              </Link>
              <Link
                href="/contact"
                className="btn btn-secondary btn-lg"
                aria-label="Get in touch with me"
              >
                Get In Touch
              </Link>
              <a
                href="/resume.pdf"
                download
                className="btn btn-secondary btn-lg"
                aria-label="Download my resume"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Download Resume
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative elements */}
      <div
        className="absolute top-0 right-0 -z-10 w-96 h-96 bg-primary-100 dark:bg-primary-900/20 rounded-full blur-3xl opacity-30"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 -z-10 w-96 h-96 bg-purple-100 dark:bg-purple-900/20 rounded-full blur-3xl opacity-30"
        aria-hidden="true"
      />
    </section>
  )
}
