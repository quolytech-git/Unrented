import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { StarburstIcon } from './Navbar'
import unrentedCrmImg from '../assets/unrented-crm.jpg'
import unrentedReelPosterImg from '../assets/unrented-reel-poster.jpg'
import './FilmReelSection.css'

const REEL_SCENES = [
  {
    id: '01',
    eyebrow: '01 / 04 — THE PROBLEM',
    headline: 'STOP PAYING MONTHLY RENT.',
    sub: 'CRMs, forms, analytics, automation and docs you host yourself. Coming soon.',
    image: unrentedReelPosterImg,
  },
  {
    id: '02',
    eyebrow: '02 / 04 — OWNERSHIP',
    headline: 'OWN EVERY KEY & DATABASE.',
    sub: 'Your Postgres, your domain, your backups—zero vendor lock-in.',
    image: unrentedCrmImg,
  },
  {
    id: '03',
    eyebrow: '03 / 04 — COMING SOON',
    headline: 'ONE SHARED AI BALANCE.',
    sub: 'One balance for every AI-enabled tool, or your own local models.',
    image: unrentedReelPosterImg,
  },
  {
    id: '04',
    eyebrow: '04 / 04 — QUOLYTECH',
    headline: 'TOOLS YOU OWN, NOT RENT.',
    sub: 'Free, open-source software, coming to unrented.quolytech.com.',
    image: unrentedCrmImg,
  },
]

const SCENE_DURATION = 4200

export default function FilmReelSection() {
  const [sceneIdx, setSceneIdx] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [muted, setMuted] = useState(true)
  const [progress, setProgress] = useState(0)
  const audioRef = useRef(null)

  useEffect(() => {
    if (!playing) return
    const start = performance.now()
    let rafId

    const loop = (now) => {
      const pct = Math.min(100, ((now - start) / SCENE_DURATION) * 100)
      setProgress(pct)
      if (pct >= 100) {
        setSceneIdx((prev) => (prev + 1) % REEL_SCENES.length)
      } else {
        rafId = requestAnimationFrame(loop)
      }
    }

    rafId = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafId)
  }, [sceneIdx, playing])

  const toggleSound = () => {
    if (muted) {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext
        const ctx = audioRef.current?.ctx || new AudioCtx()
        if (ctx.state === 'suspended') ctx.resume()
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.value = 110
        gain.gain.value = 0.025
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start()
        audioRef.current = { ctx, osc, gain }
      } catch {
        // Ignore audio errors if blocked by browser policy
      }
      setMuted(false)
    } else {
      try {
        audioRef.current?.osc?.stop()
      } catch {
        // Ignore stop errors
      }
      setMuted(true)
    }
  }

  useEffect(() => {
    return () => {
      try {
        audioRef.current?.osc?.stop()
      } catch {
        // Cleanup on unmount
      }
    }
  }, [])

  const scene = REEL_SCENES[sceneIdx]

  return (
    <section id="explore" className="reel-wrapper">
      <div className="reel-card section-card-shell">
        {/* Background Keyframe with Smooth Ken Burns */}
        <AnimatePresence mode="wait">
          <motion.img
            key={scene.id}
            src={scene.image}
            alt=""
            className="reel-bg-img"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 0.58, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
        </AnimatePresence>
        <div className="reel-scrim" aria-hidden="true" />

        {/* Top HUD */}
        <div className="reel-top">
          <div className="reel-brand mono-label">
            <span className="reel-brand__dot" aria-hidden="true" />
            <span>THE UNRENTED FILM</span>
          </div>

          <div className="reel-controls">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="reel-ctrl-btn mono-label"
            >
              {playing ? 'PAUSE' : 'PLAY'}
            </button>
            <button
              type="button"
              onClick={toggleSound}
              className="reel-ctrl-btn mono-label"
            >
              {muted ? 'UNMUTE' : 'MUTE'}
            </button>
          </div>
        </div>

        {/* Center Kinetic Title */}
        <div className="reel-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={scene.id}
              className="reel-scene-copy"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="mono-label reel-scene-eyebrow">
                <StarburstIcon size={14} /> {scene.eyebrow}
              </span>
              <h2 className="reel-scene-title">{scene.headline}</h2>
              <p className="reel-scene-sub">{scene.sub}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom 4-Chapter Scrubber */}
        <div className="reel-chapters">
          {REEL_SCENES.map((item, idx) => {
            const isCurrent = idx === sceneIdx
            const isDone = idx < sceneIdx
            return (
              <button
                key={item.id}
                type="button"
                className="reel-chapter-btn"
                onClick={() => {
                  setSceneIdx(idx)
                  setProgress(0)
                }}
              >
                <div className="reel-chapter-track">
                  <div
                    className="reel-chapter-fill"
                    style={{
                      width: isDone ? '100%' : isCurrent ? `${progress}%` : '0%',
                    }}
                  />
                </div>
                <span className="mono-label reel-chapter-label">
                  {item.id}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
