export interface Profile {
  name: string
  title: string
  email: string
  phone: string
  location: string
  summary: string
  social: {
    github?: string
    linkedin?: string
    twitter?: string
  }
  resumeUrl: string
}

export interface Skill {
  name: string
  skills: string[]
}

export interface Experience {
  company: string
  location: string
  position: string
  startDate: string
  endDate: string
  highlights: string[]
  technologies: string[]
}

export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  image: string
  tags: string[]
  featured: boolean
  completedDate: string
  challenges: string[]
  outcomes: string[]
}

export interface BlogPost {
  slug: string
  title: string
  date: string
  excerpt: string
  author: string
  tags: string[]
  coverImage: string
  content: string
}
