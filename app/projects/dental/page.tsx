import { ProjectSection } from 'app/components/project-section'

export const metadata = { title: 'Dental Anatomy XR' }

export default function DentalPage() {
  return (
    <article className="project-page">
        {/* Add your introduction, images, and videos below. */}
        {/* Files in public/videos/ can be used as /videos/filename.mp4. */}
        <h1 className="page-title">Dental Anatomy XR</h1>
        <figure>
        {/* Banner Video */}
        <video
        src="/videos/dental-banner.mp4"
        poster="/images/dental-banner.png"
        autoPlay
        muted
        loop
        playsInline
        className="block w-full"
        /> 
        </figure>
        <ProjectSection title="Tooth assets preparation">
         <p>We started with open-source models, which did not satisfy the level of detail the dental. Then we've tried blue-laser scanning and intraoral scanning for 32 teeth in 3 iterations.</p>
          <figure>
            <img src="/images/scanning-pipeline.png" alt="Scanning pipeline for preparing tooth assets" />
          </figure>
        </ProjectSection>
    </article>
  )
}
