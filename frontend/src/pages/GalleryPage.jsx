import { motion, useReducedMotion } from 'framer-motion'
import { Camera } from 'lucide-react'

const images = [
  ['story', 'Learning Moments'],
  ['gallery-1', 'Pooja & Celebrations'],
  ['gallery-2', 'Events & Activities'],
  ['gallery-3', 'Our Acharyas in Action'],
  ['gallery-4', 'Learning Moments'],
  ['gallery-5', 'Vedic Journey'],
]

function GalleryPage() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="content-page">
      <section className="content-page__hero">
        <div className="container">
          <span className="section-label section-label--light">Gallery</span>
          <h1>Glimpses of Our Vedic Journey</h1>
          <p>Learning moments, Pooja, celebrations, events and the work of our Acharyas.</p>
        </div>
      </section>
      <section className="section gallery-page">
        <div className="container gallery-page__grid">
          {images.map(([image, label], index) => (
            <motion.figure
              key={image}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className={index === 0 || index === 5 ? 'gallery-page__wide' : ''}
            >
              <img src={`/images/${image}.jpg`} alt={label} loading="lazy" />
              <figcaption><Camera size={15} /> {label}</figcaption>
            </motion.figure>
          ))}
        </div>
      </section>
    </div>
  )
}

export default GalleryPage
