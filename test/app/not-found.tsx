import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="py-32">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-9xl font-bold text-primary-600 dark:text-primary-400 mb-4">404</h1>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            Page Not Found
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
            Sorry, the page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="btn btn-primary btn-lg">
              Go Home
            </Link>
            <Link href="/contact" className="btn btn-secondary btn-lg">
              Contact Me
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
