import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ActionButton from './ActionButton'
import { useTools } from '../context/ToolsContext'
import { isReleased, toolName } from '../tools'
import unrentedCrmImg from '../assets/unrented-crm.jpg'
import './FeaturedWork.css'

export default function FeaturedWork() {
  const { tools } = useTools()
  return (
    <section className="featured-work">
      <div className="container">
        <div className="featured-work__header">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="eyebrow featured-work__eyebrow">
              [ FREE ALTERNATIVES — COMING SOON ]
            </span>
            <h2 className="display-section">
              Drop paid apps<span className="accent-dot">.</span>
            </h2>
          </motion.div>

          <motion.div
            className="featured-work__header-right"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="featured-work__sub">
              We&apos;re building free, open-source alternatives to the apps you
              rent every month. These are the first five.
            </p>
            <ActionButton to="/work" variant="dark">
              SEE ALL TOOLS
            </ActionButton>
          </motion.div>
        </div>

        <div className="bento-work-grid">
          {tools.slice(0, 5).map((project, index) => (
            <motion.article
              key={project.slug}
              className={`work-card work-card--${project.layout}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                duration: 0.75,
                delay: (index % 2) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Link to={`/work/${project.slug}`} className="work-card__link">
                <img
                  src={project.image}
                  alt={project.title}
                  className="work-card__img"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null
                    e.currentTarget.src = unrentedCrmImg
                  }}
                />
                <div className="work-card__gradient" aria-hidden="true" />

                <div className="work-card__top">
                  <span className="work-pill work-pill--dark">
                    {project.category}
                  </span>
                  <span className="work-pill work-pill--cream">
                    {isReleased(project) ? project.year : 'COMING SOON'}
                  </span>
                </div>

                <div className="work-card__bottom">
                  <span className="mono-label work-card__client">
                    {isReleased(project) ? project.client : `ALTERNATIVE TO ${project.replacesApp}`}
                  </span>
                  <h3 className="work-card__title">{isReleased(project) ? project.title : toolName(project)}</h3>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
