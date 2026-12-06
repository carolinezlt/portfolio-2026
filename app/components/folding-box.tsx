'use client'

import { useState, type CSSProperties } from 'react'

// Edit these values, save, and watch the box update.
const settings = {
  faceSize: 141, // pixels; a face is always a square
  pitch: 30, // rotate the whole object around X
  yaw: -15, // rotate the whole object around Y
  roll: -45, // rotate the whole object in the screen plane
  openFold: 30, // hinge angle when open: 0 = flat, 90 = closed
  duration: 1100, // milliseconds
}

export function FoldingBox() {
  const [isOpen, setIsOpen] = useState(false)
  const variables = {
    '--face-size': `${settings.faceSize}px`,
    '--pitch': `${settings.pitch}deg`,
    '--yaw': `${settings.yaw}deg`,
    '--roll': `${settings.roll}deg`,
    '--fold': `${isOpen ? settings.openFold : 90}deg`,
    '--duration': `${settings.duration}ms`,
  } as CSSProperties

  return (
    <section className="folding-box-demo" style={variables} aria-label="Folding box study">
      <div className="folding-box-stage">
        <button
          type="button"
          className="folding-box-scene"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close the box' : 'Unfold the box'}
          onClick={() => setIsOpen(!isOpen)}
        >
          {/* Each nested face inherits the rotation of its parent hinge.
              Flat net (six squares):
                    2
                  4 1 3
                6 5
          */}
          <span className="folding-box-face folding-box-base">
            <span className="folding-box-number">1</span>
            <span className="folding-box-face folding-box-north">
              <span className="folding-box-number">2</span>
            </span>
            <span className="folding-box-face folding-box-east">
              <span className="folding-box-number">3</span>
            </span>
            <span className="folding-box-face folding-box-west">
              <span className="folding-box-number">4</span>
              <span className="folding-box-face folding-box-south">
                <span className="folding-box-number">5</span>
                <span className="folding-box-face folding-box-west">
                  <span className="folding-box-number">6</span>
                </span>
              </span>
            </span>
          </span>
        </button>
          </div>
          <br></br>
          <br></br>
          <br></br>
          <br></br>
          <br></br>
      <button
        type="button"
        className="folding-box-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        {isOpen ? 'Close the box' : 'Unfold the box'}
      </button>
      <p className="folding-box-caption">Click the box or use the button. Faces are numbered for this study.</p>
    </section>
  )
}
