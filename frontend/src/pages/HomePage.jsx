import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUp,
  Camera,
  Check,
  ChevronRight,
  HeartHandshake,
  Landmark,
  MessageCircle,
  Play,
  Sparkles,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const vedas = [
  {
    name: 'Rig Veda',
    Sanskrit: 'ऋग्वेद',
    description: 'The oldest sacred collection, preserving hymns and inspired knowledge.',
    icon: '१',
  },
  {
    name: 'Yajur Veda',
    Sanskrit: 'यजुर्वेद',
    description: 'The guide to sacred ritual, prayer and disciplined ceremonial practice.',
    icon: '२',
  },
  {
    name: 'Sama Veda',
    Sanskrit: ' सामवेद',
    description: 'A musical tradition where sacred verses are expressed through melody.',
    icon: '३',
  },
  {
    name: 'Atharva Veda',
    Sanskrit: 'अथर्ववेद',
    description: 'A wide collection of hymns addressing wellbeing, society and daily life.',
    icon: '४',
  },
]

const vedangas = [
  ['Śikṣā', 'Pronunciation'],
  ['Vyākaraṇa', 'Grammar'],
  ['Chandas', 'Meter'],
  ['Nirukta', 'Etymology'],
  ['Jyotiṣa', 'Astronomy'],
  ['Kalpa', 'Ritual'],
]

const activities = [
  {
    title: 'Veda Parayanam',
    text: 'Traditional recitation that preserves rhythm, pronunciation and living oral wisdom.',
    image: '/images/activity-1.jpg',
  },
  {
    title: 'Daily Learning',
    text: 'Guided study of scriptures, Sanskrit, meditation and essential Vedic values.',
    image: '/images/activity-2.jpg',
  },
  {
    title: 'Surya Namaskaram',
    text: 'A weekly practice encouraging discipline, wellbeing and cultural expression.',
    image: '/images/activity-3.jpg',
  },
]

const galleryImages = [
  'story',
  'gallery-1',
  'gallery-2',
  'gallery-3',
  'gallery-4',
  'gallery-5',
]

const heroSlides = [
  {
    src: '/images/hero.jpg',
    alt: 'Vedic scholars practising traditional learning in a sacred space',
  },
  {
    src: '/images/story.jpg',
    alt: 'Vedic Brothers teaching in a traditional learning environment',
  },
  {
    src: '/images/activity-1.jpg',
    alt: 'Vedic Brothers sharing sacred knowledge',
  },
  {
    src: '/images/gallery-1.jpg',
    alt: 'Vedic learning and spiritual practice',
  },
]

function Reveal({ children, className = '', delay = 0 }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function HomePage() {
  const [sent, setSent] = useState(false)
  const [activeSlide, setActiveSlide] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return undefined

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length)
    }, 6500)

    return () => window.clearInterval(timer)
  }, [reduceMotion])

  const handleSubmit = (event) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <>
      <section className="hero-section">
        <AnimatePresence initial={false}>
          <motion.img
            key={heroSlides[activeSlide].src}
            className="hero-section__image"
            src={heroSlides[activeSlide].src}
            alt={heroSlides[activeSlide].alt}
            initial={reduceMotion ? false : { opacity: 0, x: '18%', scale: 1.06 }}
            animate={{ opacity: 1, x: 0, scale: 1.035 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: '-8%' }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          />
        </AnimatePresence>
        <div className="hero-section__overlay" />
        <div className="hero-section__ornament" aria-hidden="true">ॐ</div>
        <div className="container hero-section__content">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="hero-section__kicker"><Sparkles size={15} /> Welcome to Vedic Brothers</span>
            <h1>Preserving the Eternal<br /><em>Wisdom of the Vedas.</em></h1>
            <p>
              Discover the timeless knowledge of Sanatana Dharma. Learn, practice and
              experience Vedic traditions through authentic guidance.
            </p>
            <div className="hero-section__actions">
              <Link className="button button--gold" to="/courses">
                Explore Our Courses <ArrowRight size={17} />
              </Link>
              <Link className="button button--ghost" to="/community">
                <Play size={16} fill="currentColor" /> Join Our Vedic Community
              </Link>
            </div>
          </motion.div>
        </div>
        <a className="hero-section__scroll" href="#about">
          <span>Scroll to discover</span>
          <i />
        </a>
        <div className="hero-section__dots" aria-label="Hero image controls">
          {heroSlides.map((slide, index) => (
            <button
              type="button"
              key={slide.src}
              className={activeSlide === index ? 'active' : ''}
              aria-label={`Show hero image ${index + 1}`}
              aria-current={activeSlide === index ? 'true' : undefined}
              onClick={() => setActiveSlide(index)}
            />
          ))}
        </div>
      </section>

      <section className="intro-section section" id="about">
        <div className="container intro-section__grid">
          <Reveal className="intro-section__visual">
            <div className="intro-section__image">
              <img
                src="/images/story.jpg"
                alt="Vedic curriculum and traditional learning"
              />
            </div>
            <div className="intro-section__seal">
              <span>Since</span>
              <strong>ॐ</strong>
              <small>Vedic Learning</small>
            </div>
          </Reveal>
          <Reveal className="intro-section__copy" delay={0.12}>
            <span className="section-label">Our purpose</span>
            <h2>Preserving the Vedas through <em>living tradition.</em></h2>
            <p className="lead">
              Vedic Brothers is a Hyderabad-based community devoted to Pooja, Havan and
              other ritual services, while teaching the Vedas to learners across the world.
            </p>
            <p>
              Our approach brings traditional oral learning, disciplined practice and
              spiritual values into a welcoming environment for students of every age.
            </p>
            <div className="intro-section__points">
              <span><Check size={15} /> Authentic Vedic learning</span>
              <span><Check size={15} /> Online classes worldwide</span>
              <span><Check size={15} /> Ritual services</span>
            </div>
            <Link className="text-link" to="/about">
              Discover our story <ChevronRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="vedas-section section">
        <div className="container">
          <Reveal className="section-heading section-heading--center">
            <span className="section-label">Sacred knowledge</span>
            <h2>The four <em>Vedas</em></h2>
            <p>Four timeless streams of wisdom, each revealing a different dimension of Dharma.</p>
          </Reveal>
          <div className="veda-grid">
            {vedas.map((veda, index) => (
              <Reveal key={veda.name} delay={index * 0.08}>
                <article className="veda-card">
                  <div className="veda-card__number">{veda.icon}</div>
                  <span className="veda-card__sanskrit">{veda.Sanskrit}</span>
                  <h3>{veda.name}</h3>
                  <p>{veda.description}</p>
                  <Link to="/courses" aria-label={`Learn about ${veda.name}`}>
                    Explore <ArrowRight size={15} />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="vedangas-section section">
        <div className="container vedangas-section__grid">
          <Reveal className="vedangas-section__copy">
            <span className="section-label section-label--light">The limbs of Veda</span>
            <h2>Six <em>Vedaangas</em></h2>
            <p>
              The Vedaangas support the accurate study and understanding of Vedic knowledge,
              preserving its sound, structure, meaning and ritual application.
            </p>
            <Link className="button button--outline" to="/courses">
              Explore the Curriculum <ArrowRight size={16} />
            </Link>
          </Reveal>
          <div className="vedanga-list">
            {vedangas.map(([name, meaning], index) => (
              <Reveal key={name} delay={index * 0.06}>
                <div className="vedanga-item">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{name}</h3>
                    <p>{meaning}</p>
                  </div>
                  <ChevronRight size={18} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="activities-section section">
        <div className="container">
          <Reveal className="section-heading section-heading--split">
            <div>
              <span className="section-label">Learn • Practice • Serve</span>
              <h2>Our <em>activities</em></h2>
            </div>
            <p>From daily learning to sacred ceremonies, every activity strengthens a living connection with Vedic culture.</p>
          </Reveal>
          <div className="activity-grid">
            {activities.map((activity, index) => (
              <Reveal key={activity.title} delay={index * 0.08}>
                <article className="activity-card">
                  <div className="activity-card__image">
                    <img src={activity.image} alt="" loading="lazy" />
                    <span>{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="activity-card__copy">
                    <h3>{activity.title}</h3>
                    <p>{activity.text}</p>
                    <Link to="/events">Discover more <ArrowRight size={15} /></Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="facility-section section">
        <div className="container facility-section__grid">
          <Reveal className="facility-section__copy">
            <span className="section-label">Learning environment</span>
            <h2>A space for <em>focused learning.</em></h2>
            <p>
              Vedic learning flourishes through discipline, clarity and a supportive atmosphere.
              Our programs blend traditional guidance with accessible online learning.
            </p>
            <div className="facility-stats">
              <div><Users size={20} /><strong>18+</strong><span>Countries reached</span></div>
              <div><Landmark size={20} /><strong>Online</strong><span>Guided classes</span></div>
              <div><HeartHandshake size={20} /><strong>Seva</strong><span>Ritual services</span></div>
            </div>
          </Reveal>
          <Reveal className="facility-section__image" delay={0.12}>
            <img
              src="/images/facility.jpg"
              alt="Traditional Vedic learning facility"
              loading="lazy"
            />
            <span className="facility-section__caption">Learning with discipline and devotion</span>
          </Reveal>
        </div>
      </section>

      <section className="gallery-section section">
        <div className="container">
          <Reveal className="section-heading section-heading--split">
            <div>
              <span className="section-label">Glimpses of our journey</span>
              <h2>In pictures <em>& practice</em></h2>
            </div>
            <Link className="text-link" to="/gallery">View full gallery <ArrowRight size={16} /></Link>
          </Reveal>
          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <Reveal key={image} delay={index * 0.06}>
                <figure className={index === 0 || index === 5 ? 'gallery-grid__wide' : ''}>
                  <img
                    src={`/images/${image}.jpg`}
                    alt={`Vedic learning gallery image ${index + 1}`}
                    loading="lazy"
                  />
                  <figcaption><Camera size={15} /> Vedic Brothers</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="contribute-section section">
        <div className="container contribute-section__inner">
          <Reveal>
            <span className="section-label section-label--light">Support the tradition</span>
            <h2>Help preserve a <em>living heritage.</em></h2>
            <p>
              Contribute to the continuity of Vedic learning, cultural practice and meaningful
              spiritual service.
            </p>
            <Link className="button button--gold" to="/contact">
              Enquire About Contribution <ArrowRight size={16} />
            </Link>
          </Reveal>
          <div className="contribute-section__symbol" aria-hidden="true">ॐ</div>
        </div>
      </section>

      <section className="contact-section section" id="contact">
        <div className="container contact-section__grid">
          <Reveal className="contact-section__copy">
            <span className="section-label">Begin a conversation</span>
            <h2>We would be glad to <em>hear from you.</em></h2>
            <p>
              Ask about online Vedic classes, ritual services or programmes. We will help you
              find the right path for your enquiry.
            </p>
            <a className="contact-method" href="https://www.instagram.com/vedic_brothers/" target="_blank" rel="noreferrer">
              <span><Camera size={20} /></span>
              <div><small>Follow & message</small><strong>@vedic_brothers</strong></div>
              <ArrowRight size={17} />
            </a>
            <a className="contact-method" href="https://wa.me/" target="_blank" rel="noreferrer">
              <span><MessageCircle size={20} /></span>
              <div><small>WhatsApp</small><strong>Contact through Instagram</strong></div>
              <ArrowRight size={17} />
            </a>
          </Reveal>

          <Reveal className="contact-form-card" delay={0.12}>
            <div className="contact-form-card__heading">
              <span>Send an enquiry</span>
              <h3>How can we help?</h3>
            </div>
            {sent ? (
              <div className="form-success" role="status">
                <Check size={22} />
                <h3>Thank you for your enquiry.</h3>
                <p>The form is ready for backend connection in the next implementation stage.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <label>
                  Your name
                  <input name="name" type="text" placeholder="Enter your full name" required />
                </label>
                <label>
                  Email or phone
                  <input name="contact" type="text" placeholder="How should we reach you?" required />
                </label>
                <label>
                  I am interested in
                  <select name="interest" defaultValue="">
                    <option value="" disabled>Select an option</option>
                    <option>Online Vedic Classes</option>
                    <option>Pooja & Havan Services</option>
                    <option>Vedic Programs</option>
                    <option>General Enquiry</option>
                  </select>
                </label>
                <label>
                  Message
                  <textarea name="message" rows="4" placeholder="Tell us a little more..." required />
                </label>
                <button className="button button--primary" type="submit">
                  Send Enquiry <ArrowRight size={16} />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      <a className="back-to-top" href="#top" aria-label="Back to top">
        <ArrowUp size={17} />
      </a>
    </>
  )
}

export default HomePage
