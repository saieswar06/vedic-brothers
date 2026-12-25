import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'

function ContentPage({ page }) {
  const reduceMotion = useReducedMotion()

  return (
    <div className="content-page">
      <section className="content-page__hero">
        <div className="container">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <span className="section-label section-label--light">{page.kicker}</span>
            <h1>{page.title}</h1>
            <p>{page.intro}</p>
          </motion.div>
        </div>
      </section>

      <section className="content-page__body section">
        <div className="container">
          <div className="content-page__grid">
            {page.sections.map((section, index) => (
              <motion.article
                className="content-card"
                key={section.title}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h2>{section.title}</h2>
                <p>{section.text}</p>
                <CheckCircle2 size={18} />
              </motion.article>
            ))}
          </div>

          <div className="content-page__cta">
            <div>
              <span className="section-label">Begin your journey</span>
              <h2>Take the next step with Vedic Brothers.</h2>
            </div>
            <Link className="button button--gold" to="/contact">
              Contact Us <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContentPage
