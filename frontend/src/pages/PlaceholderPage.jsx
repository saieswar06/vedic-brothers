import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

function PlaceholderPage({ title }) {
  const isNotFound = title === 'Page Not Found'

  return (
    <section className="page-placeholder">
      <span className="section-label">Vedic Brothers</span>
      <h1>{title}</h1>
      <p>
        {isNotFound
          ? 'The page you requested does not exist.'
          : 'This page is being prepared as part of the next design stage.'}
      </p>
      <Link className="button button--primary" to="/">
        <ArrowLeft size={17} /> Return to Home
      </Link>
    </section>
  )
}

export default PlaceholderPage
