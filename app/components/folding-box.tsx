'use client'

import { useRef, useState, type CSSProperties, type PointerEvent, type MouseEvent } from 'react'
import Link from 'next/link'
import { featuredProjects, projects, readingPaths } from 'app/projects/data'
import { usePortfolio } from './portfolio-state'

// Size lives in global.css. Angles are degrees; 0 = flat, 90 = closed.
const settings = { pitch: 30, yaw: -15, roll: -45, openFold: 30, duration: 1100 }
type Gesture = { id: number; x: number; y: number; pitch: number; yaw: number; moved: boolean }

export function FoldingBox() {
  const { ready, isOpen, animateBox, selectedPath, openBox, closeBox, choosePath } = usePortfolio()
  const [rotation, setRotation] = useState({ pitch: -22, yaw: -32 })
  const [dragging, setDragging] = useState(false)
  const [activeFace, setActiveFace] = useState<number | null>(null)
  const gesture = useRef<Gesture | null>(null)
  const suppressClick = useRef(false)
  const variables = {
    '--pitch': `${isOpen ? settings.pitch : rotation.pitch}deg`,
    '--yaw': `${isOpen ? settings.yaw : rotation.yaw}deg`,
    '--roll': `${isOpen ? settings.roll : -8}deg`,
    '--fold': `${isOpen ? settings.openFold : 90}deg`,
    '--duration': `${settings.duration}ms`,
  } as CSSProperties

  function beginDrag(event: PointerEvent<HTMLDivElement>) {
    suppressClick.current = false
    if (isOpen || !event.isPrimary || event.button !== 0 || !(event.target as HTMLElement).closest('.folding-box-number')) return
    event.preventDefault()
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, ...rotation, moved: false }
    event.currentTarget.setPointerCapture(event.pointerId)
    setDragging(true)
  }
  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const start = gesture.current
    if (!start || start.id !== event.pointerId) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.hypot(dx, dy) > 5) start.moved = true
    if (start.moved) setRotation({ pitch: Math.max(-70, Math.min(70, start.pitch - dy * .35)), yaw: start.yaw + dx * .35 })
  }
  function endDrag(event: PointerEvent<HTMLDivElement>, cancelled = false) {
    const start = gesture.current
    if (!start || start.id !== event.pointerId) return
    gesture.current = null
    setDragging(false)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
    suppressClick.current = true
    if (!cancelled && !start.moved) openBox()
  }
  function guardClick(event: MouseEvent) {
    if (suppressClick.current && event.detail > 0) {
      event.preventDefault()
      event.stopPropagation()
      suppressClick.current = false
    }
  }
  function face(index: number) {
    const project = projects[index]
    const featured = selectedPath === 'all' || featuredProjects[selectedPath]?.includes(project.slug)
    const className = `folding-box-number${isOpen && featured ? ' is-featured' : ''}${activeFace === index ? ' is-active' : ''}`
    return isOpen ? (
      <Link className={className} href={`/projects/${project.slug}`} aria-label={project.title}
        onPointerEnter={() => setActiveFace(index)} onPointerLeave={() => setActiveFace(null)}
        onFocus={() => setActiveFace(index)} onBlur={() => setActiveFace(null)}>
        <span className="sr-only">{project.title}</span>
      </Link>
    ) : (
      <button type="button" className={className} onClick={openBox} aria-label="Open to explore">
        <span className="sr-only">Open to explore</span>
      </button>
    )
  }
  const activeProject = isOpen && activeFace !== null ? projects[activeFace] : null
  return (
    <section className={`box-landing${isOpen ? ' is-open' : ''}${dragging ? ' is-dragging' : ''}${animateBox ? ' can-animate' : ''}`}
      style={variables} data-ready={ready} aria-label="Explore projects with the folding box">
      <div className="folding-box-stage" onPointerDown={beginDrag} onPointerMove={moveDrag}
        onPointerUp={event => endDrag(event)} onPointerCancel={event => endDrag(event, true)}
        onLostPointerCapture={event => endDrag(event, true)} onClickCapture={guardClick}>
        <div className="folding-box-scene">
          {/* Flat net:    2
                        4 1 3
                      6 5     Nested faces inherit their parent's hinge rotation. */}
          <div className="folding-box-face folding-box-base">
            {face(0)}
            <div className="folding-box-face folding-box-north">{face(1)}</div>
            <div className="folding-box-face folding-box-east">{face(2)}</div>
            <div className="folding-box-face folding-box-west">
              {face(3)}
              <div className="folding-box-face folding-box-south">
                {face(4)}
                <div className="folding-box-face folding-box-west">{face(5)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="box-controls">
        {isOpen && <>
          <div className="box-project-caption" aria-live="polite" aria-atomic="true">
            <p>{activeProject?.title || 'Move over a face to discover a project.'}</p>
            <p className="box-project-action">{activeProject ? 'Click to open project' : '\u00a0'}</p>
          </div>
          <div className="box-filters" role="group" aria-label="Selected reading path">
            <button type="button" aria-pressed={selectedPath === 'all'} onClick={() => choosePath('all')}>All</button>
            {readingPaths.map(path => <button type="button" key={path.slug} aria-pressed={selectedPath === path.slug} onClick={() => choosePath(path.slug)}>{path.title}</button>)}
          </div>
        </>}
        <button type="button" className="folding-box-toggle" onClick={() => { setActiveFace(null); isOpen ? closeBox() : openBox() }} aria-expanded={isOpen}>
          {isOpen ? 'Close the box' : 'Open to explore'}
        </button>
        {!isOpen && <p className="folding-box-caption">Drag to turn. Click to open.</p>}
      </div>
    </section>
  )
}
