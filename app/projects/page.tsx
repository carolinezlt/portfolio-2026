import Link from 'next/link'
import { projects } from './data'

export const metadata = { title: 'All projects' }

export default function ProjectsPage() {
  return (
    <section>
      <h1 className="page-title">All projects</h1>
      <ul className="project-index">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link className="text-link" href={`/projects/${project.slug}`}>
              {project.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
