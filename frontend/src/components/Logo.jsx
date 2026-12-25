import { Link } from 'react-router-dom'

function Logo({ light = false }) {
  return (
    <Link className={`brand-logo ${light ? 'brand-logo--light' : ''}`} to="/" aria-label="Vedic Brothers home">
      <img
        className="brand-logo__mark"
        src="/images/logo.jpg"
        alt=""
      />
      <span className="brand-logo__text">
        <strong>Vedic Brothers</strong>
        <small>Tradition • Learning • Service</small>
      </span>
    </Link>
  )
}

export default Logo
