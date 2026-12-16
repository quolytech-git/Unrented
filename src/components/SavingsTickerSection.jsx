import { useTools } from '../context/ToolsContext'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ActionButton from './ActionButton'
import './SavingsTickerSection.css'


export default function SavingsTickerSection() {
  const { tools } = useTools()
  const installs = tools.reduce((sum, tool) => sum + tool.installs7d, 0)
  const savedTotal = tools.reduce((sum, tool) => sum + tool.installs7d * tool.replacesPriceMo, 0)
  const pairs = tools.slice(0, 8).map(tool => ({
    slug: tool.slug, paid: tool.replacesApp, free: tool.title.split(' replaces ')[0],
    save: '$' + tool.replacesPriceMo + '/mo',
  }))

  return (
    <section className="savings-wrapper">
      <div className="savings-card section-card-shell">
        <div className="savings-top">
          <div>
            <span className="eyebrow savings-eyebrow">
              [ LIVE SAVINGS ESTIMATE ]
            </span>
            <motion.div
              className="savings-counter"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              ${savedTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              <span className="accent-dot"> saved</span>
            </motion.div>
            <p className="savings-methodology mono-label">
              {installs.toLocaleString('en-US')} REPORTED INSTALLS (7D) × MONTHLY COST OF EACH REPLACED APP.
            </p>
          </div>

          <ActionButton to="/unrented/pricing" variant="cream">
            CALCULATE YOUR SAVINGS
          </ActionButton>
        </div>

        <div className="savings-pairs">
          {pairs.map((pair) => (
            <Link
              key={pair.slug}
              to={`/unrented/work/${pair.slug}`}
              className="savings-pair-pill"
            >
              <span className="savings-pair-pill__paid">{pair.paid}</span>
              <span className="savings-pair-pill__arrow" aria-hidden="true">→</span>
              <span className="savings-pair-pill__free">{pair.free}</span>
              <span className="mono-label savings-pair-pill__save">
                {pair.save}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
