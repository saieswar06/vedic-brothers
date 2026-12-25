import { useState } from 'react'
import { ArrowRight, Camera, Check, MessageCircle } from 'lucide-react'

function ContactPage() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <div className="content-page">
      <section className="content-page__hero">
        <div className="container">
          <span className="section-label section-label--light">Contact Us</span>
          <h1>Connect With Vedic Brothers</h1>
          <p>Begin your Vedic learning journey, enquire about a course or book a Vedic service.</p>
        </div>
      </section>
      <section className="section contact-page">
        <div className="container contact-page__grid">
          <div>
            <span className="section-label">Get in touch</span>
            <h2>We would be glad to hear from you.</h2>
            <p>Share the course, service or programme you are interested in and the team will guide you.</p>
            <a className="contact-method" href="https://www.instagram.com/vedic_brothers/" target="_blank" rel="noreferrer">
              <span><Camera size={20} /></span>
              <div><small>Follow & message</small><strong>@vedic_brothers</strong></div>
              <ArrowRight size={17} />
            </a>
            <a className="contact-method" href="https://www.instagram.com/vedic_brothers/" target="_blank" rel="noreferrer">
              <span><MessageCircle size={20} /></span>
              <div><small>WhatsApp enquiries</small><strong>Contact through Instagram</strong></div>
              <ArrowRight size={17} />
            </a>
          </div>
          <div className="contact-form-card">
            {sent ? (
              <div className="form-success" role="status">
                <Check size={24} />
                <h3>Thank you for your enquiry.</h3>
                <p>The form is ready for backend connection in the next implementation stage.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <label>Your name<input name="name" required placeholder="Enter your full name" /></label>
                <label>Email or phone<input name="contact" required placeholder="How should we reach you?" /></label>
                <label>
                  Enquiry type
                  <select name="interest" defaultValue="">
                    <option value="" disabled>Select an option</option>
                    <option>Course Enquiry</option>
                    <option>Book a Vedic Service</option>
                    <option>Learning Resources</option>
                    <option>General Enquiry</option>
                  </select>
                </label>
                <label>Message<textarea name="message" rows="5" required placeholder="Tell us how we can help..." /></label>
                <button className="button button--primary" type="submit">Send Enquiry <ArrowRight size={16} /></button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
