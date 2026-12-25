import { Camera, Mail, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from './Logo'

function Footer() {
  return (
    <footer className="public-footer">
      <div className="public-footer__inner">
        <div className="public-footer__about">
          <Logo light />
          <p>
            Learning and preserving the Vedas through traditional Gurukula values,
            dedicated teaching and spiritual practice.
          </p>
          <div className="public-footer__social">
            <a href="https://www.instagram.com/vedic_brothers/" target="_blank" rel="noreferrer" aria-label="Vedic Brothers on Instagram">
              <Camera size={18} />
            </a>
          </div>
        </div>

        <div>
          <h3>Explore</h3>
          <Link to="/about">About Us</Link>
          <Link to="/courses">Our Courses</Link>
          <Link to="/methodology">Teaching Methodology</Link>
          <Link to="/acharyas">Our Acharyas</Link>
          <Link to="/resources">Learning Resources</Link>
          <Link to="/gallery">Gallery</Link>
        </div>

        <div>
          <h3>Programs</h3>
          <Link to="/courses">Veda Adhyayanam</Link>
          <Link to="/courses">Sanskrit Learning</Link>
          <Link to="/services">Pooja & Havan</Link>
          <Link to="/events">Events & Activities</Link>
        </div>

        <div>
          <h3>Connect</h3>
          <p><MapPin size={16} /> Hyderabad, India</p>
          <a href="https://www.instagram.com/vedic_brothers/" target="_blank" rel="noreferrer">
            <Mail size={16} /> Message on Instagram
          </a>
          <Link to="/contact">Send an enquiry</Link>
        </div>
      </div>
      <div className="public-footer__bottom">
        <span>© {new Date().getFullYear()} Vedic Brothers. All rights reserved.</span>
        <span>Vedo’khilo dharmamūlam</span>
      </div>
    </footer>
  )
}

export default Footer
