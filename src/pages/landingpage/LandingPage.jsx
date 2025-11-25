import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import supabase from "../../../utils/supabase"
import "./LandingPage.css"

// Service data with detailed offerings
const servicesData = {
  hairStyling: {
    title: "Hair Styling",
    image: "hair.jpg",
    description: "Turn heads with a fresh new look – let our expert stylists bring out the best in you!",
    offerings: [
      "Basic",
      "Premium With Style",
      "Color – Basic",
      "Color – Highlights",
      "Color – Balayage",
      "Color – Combi (3 Colors)"
    ]
  },
  nailCare: {
    title: "Nail Care",
    image: "nails.jpg",
    description: "Manicures, Pedicures. Keep your nails flawless and fabulous with our expert nail care services!",
    offerings: [
      "Manicure",
      "Pedicure",
      "Gel Manicure",
      "Gel Pedicure",
      "Extension (Full Set)",
      "Extension (Fill Design)"
    ]
  },
  waxing: {
    title: "Waxing",
    image: "waxing.jpg",
    description: "Get smooth, silky skin with our gentle and professional waxing services!",
    offerings: [
      "Eyebrow Waxing Threading",
      "Underarm Waxing",
      "Leg Waxing",
      "Full Leg Waxing"
    ]
  },
  facial: {
    title: "Facial",
    image: "facial.jpg",
    description: "Reveal your natural glow with our rejuvenating facial treatments!",
    offerings: [
      "Basic Facial",
      "Signature Facial",
      "Anti-Aging Facial",
      "Anti-Aging w/PDT (With Photo Dynamic Therapy)",
      "Facial w/Diamond Peel",
      "Diamond Peel",
      "ECT Warts per Area (Electrocautery Treatment)",
      "Milia Extraction (Per session)",
      "Milia Many (Multiple extractions)",
      "Eye Relaxing Treatment"
    ]
  },
  footcare: {
    title: "Footcare",
    image: "footspa.jpg",
    description: "Give your feet the care they deserve with our soothing and refreshing foot care services!",
    offerings: [
      "FootSpa",
      "FootSpa with Pedicure",
      "FootSpa with Pedi and Mani"
    ]
  },
  lashes: {
    title: "Lashes Services",
    image: "lashes.jpg",
    description: "Enhance your eyes with beautifully lifted, voluminous lashes by our expert technicians!",
    offerings: [
      "EyesLashes Extension (natural, mascara, cat eye)",
      "Lash Hair (Add)",
      "Lash Lift",
      "Lash Tint (Add)",
      "EyeLash Retouch",
      "Removal"
    ]
  }
}

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [announcementModalOpen, setAnnouncementModalOpen] = useState(false)
  const [serviceModalOpen, setServiceModalOpen] = useState(false)
  const [selectedService, setSelectedService] = useState(null)
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const currentYear = new Date().getFullYear()

  useEffect(() => {
    // Fade-in animation observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible")
        }
      })
    })

    document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const fetchAnnouncements = async () => {
    setLoading(true)
    setError(null)

    try {
      const { data, error: supabaseError } = await supabase
        .from("announcements")
        .select("*")
        .order("created_at", { ascending: false })

      if (supabaseError) {
        throw supabaseError
      }

      // Filter out expired announcements
      const validAnnouncements = data.filter((announcement) => {
        if (!announcement.valid_until) return true
        return new Date(announcement.valid_until) >= new Date()
      })

      setAnnouncements(validAnnouncements)
    } catch (err) {
      setError(err.message)
      console.error("Error fetching announcements:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleOpenAnnouncementModal = (e) => {
    e.preventDefault()
    setAnnouncementModalOpen(true)
    if (announcements.length === 0) {
      fetchAnnouncements()
    }
  }

  const handleCloseAnnouncementModal = () => {
    setAnnouncementModalOpen(false)
  }

  const handleOpenServiceModal = (serviceKey) => {
    setSelectedService(servicesData[serviceKey])
    setServiceModalOpen(true)
  }

  const handleCloseServiceModal = () => {
    setServiceModalOpen(false)
    setSelectedService(null)
  }

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case "promotions":
        return "🎉"
      case "events":
        return "📅"
      case "notices":
        return "📢"
      default:
        return "📋"
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "promotions":
        return "#db2777"
      case "events":
        return "#8b5cf6"
      case "notices":
        return "#3b82f6"
      default:
        return "#6b7280"
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return null
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <>
      {/* Service Modal */}
      {serviceModalOpen && selectedService && (
        <div className="modal-overlay" onClick={handleCloseServiceModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">{selectedService.title}</h3>
              <button className="modal-close" onClick={handleCloseServiceModal} aria-label="Close modal">
                ×
              </button>
            </div>
            <p style={{ color: '#6b7280', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
              {selectedService.description}
            </p>
            <h4 style={{ color: '#1f2937', marginBottom: '1rem', fontSize: '1.1rem' }}>Available Services:</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {selectedService.offerings.map((offering, index) => (
                <li
                  key={index}
                  style={{
                    background: '#fdf2f8',
                    padding: '0.75rem 1rem',
                    marginBottom: '0.5rem',
                    borderRadius: '0.5rem',
                    borderLeft: '3px solid #db2777',
                    color: '#4b5563',
                    fontSize: '0.9rem',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#fce7f3'
                    e.target.style.transform = 'translateX(5px)'
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = '#fdf2f8'
                    e.target.style.transform = 'translateX(0)'
                  }}
                >
                  {offering}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="header">
        <div className="container header-container">
          <div className="nav-brand">
            <a href="https://www.facebook.com/profile.php?id=61562087134485" className="logo">
              <img src="perfectlysalon.jpg" alt="Perfectly Salon Logo" width="45" height="45" />
              <span>Perfectly Salon</span>
            </a>
          </div>

          <nav className="nav-menu">
            <Link to="/" className="nav-link">
              Home
            </Link>
            <Link to="/announcements" className="nav-link announcement-link">
              Announcements
              <span className="announcement-badge">!</span>
            </Link>
            <Link to="/mobile-app" className="nav-link">
              Mobile App
            </Link>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section id="hero" className="hero">
          <div className="container">
            <div className="hero-content">
              <div className="hero-text">
                <h1>Spoil Yourself Today</h1>
                <p>
                  Experience the ultimate in personal care at Perfectly Salon, where we blend artistry and expertise to
                  help you look and feel your absolute best.
                </p>
                <div className="hero-buttons">
                  <Link to="/mobile-app" className="btn btn-primary btn-lg">
                    Mobile App
                  </Link>
                  <a href="#services" className="btn btn-outline btn-lg">
                    Explore Services
                  </a>
                </div>
              </div>
              <div className="hero-image">
                <img src="perfectlysalon1.jpg" alt="Perfectly Salon" width="550" height="400" />
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="services">
          <div className="container">
            <div className="section-header">
              <div className="badge">Our Services</div>
              <h2>Expert Beauty Services</h2>
              <p>From hair styling to skincare treatments, our professional team delivers exceptional results.</p>
            </div>
            <div className="services-grid">
              <div className="service-card fade-in" onClick={() => handleOpenServiceModal('hairStyling')} style={{ cursor: 'pointer' }}>
                <div className="service-image-wrapper">
                  <img src="hair.jpg" alt="Hair Styling" />
                </div>
                <h3>Hair Styling</h3>
                <p>Turn heads with a fresh new look – let our expert stylists bring out the best in you!</p>
              </div>
              <div className="service-card fade-in" onClick={() => handleOpenServiceModal('nailCare')} style={{ cursor: 'pointer' }}>
                <div className="service-image-wrapper">
                  <img src="nails.jpg" alt="Nail Care" />
                </div>
                <h3>Nail Care</h3>
                <p>Manicures, Pedicures. Keep your nails flawless and fabulous with our expert nail care services!</p>
              </div>
              <div className="service-card fade-in" onClick={() => handleOpenServiceModal('waxing')} style={{ cursor: 'pointer' }}>
                <div className="service-image-wrapper">
                  <img src="waxing.jpg" alt="Waxing" />
                </div>
                <h3>Waxing</h3>
                <p>Get smooth, silky skin with our gentle and professional waxing services!</p>
              </div>
              <div className="service-card fade-in" onClick={() => handleOpenServiceModal('facial')} style={{ cursor: 'pointer' }}>
                <div className="service-image-wrapper">
                  <img src="facial.jpg" alt="Facial" />
                </div>
                <h3>Facial</h3>
                <p>Reveal your natural glow with our rejuvenating facial treatments!</p>
              </div>
              <div className="service-card fade-in" onClick={() => handleOpenServiceModal('footcare')} style={{ cursor: 'pointer' }}>
                <div className="service-image-wrapper">
                  <img src="footspa.jpg" alt="Footcare" />
                </div>
                <h3>Footcare</h3>
                <p>Give your feet the care they deserve with our soothing and refreshing foot care services!</p>
              </div>
              <div className="service-card fade-in" onClick={() => handleOpenServiceModal('lashes')} style={{ cursor: 'pointer' }}>
                <div className="service-image-wrapper">
                  <img src="lashes.jpg" alt="Lashes" />
                </div>
                <h3>Lashes Services</h3>
                <p>Enhance your eyes with beautifully lifted, voluminous lashes by our expert technicians!</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="testimonials">
          <div className="container">
            <div className="section-header">
              <div className="badge">Testimonials</div>
              <h2>What Our Clients Say</h2>
              <p>Hear from our satisfied clients about their experiences at Perfectly Salon.</p>
            </div>
            <div className="testimonials-grid">
              <div className="testimonial-card fade-in">
                <p>
                  "The stylists at Perfectly Salon are true artists! My hair has never looked better, and the atmosphere
                  is so relaxing and welcoming."
                </p>
                <div className="testimonial-author">
                  <img src="profile.jpg" alt="Jessica Davis" width="64" height="64" />
                  <div>
                    <h4>Jessica Davis</h4>
                    <span>Regular Client</span>
                  </div>
                </div>
              </div>
              <div className="testimonial-card fade-in">
                <p>
                  "I've been coming here for years and have never been disappointed. The nail technicians are skilled
                  and the salon is always spotlessly clean."
                </p>
                <div className="testimonial-author">
                  <img src="profile.jpg" alt="Robert Thompson" width="64" height="64" />
                  <div>
                    <h4>Robert Thompson</h4>
                    <span>Loyal Customer</span>
                  </div>
                </div>
              </div>
              <div className="testimonial-card fade-in">
                <p>
                  "Their facial treatments are amazing! My skin has never looked better. The staff is knowledgeable and
                  always recommends the perfect products."
                </p>
                <div className="testimonial-author">
                  <img src="profile.jpg" alt="Amanda Wilson" width="64" height="64" />
                  <div>
                    <h4>Amanda Wilson</h4>
                    <span>Monthly Client</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        
        {/* Stylists Section */}
        <section id="stylists" className="stylists">
          <div className="container">
            <div className="section-header">
              <div className="badge">Our Team</div>
              <h2>Meet Our Expert Stylists</h2>
              <p>Our team of professionals is passionate about beauty and dedicated to your satisfaction.</p>
            </div>
            <div className="stylists-grid">
              <div className="stylist-card fade-in">
                <img src="profile.jpg" alt="Sophia Martinez" width="300" height="300" />
                <h3>Sophia Martinez</h3>
                <p className="position">Master Stylist</p>
                <p>
                  With over 10 years of experience, Sophia specializes in cutting-edge hair designs and color
                  techniques.
                </p>
              </div>
              <div className="stylist-card fade-in">
                <img src="profile.jpg" alt="Daniel Kim" width="300" height="300" />
                <h3>Daniel Kim</h3>
                <p className="position">Nail Art Specialist</p>
                <p>Daniel creates stunning nail designs and has won multiple awards for his creative techniques.</p>
              </div>
              <div className="stylist-card fade-in">
                <img src="profile.jpg" alt="Emma Johnson" width="300" height="300" />
                <h3>Emma Johnson</h3>
                <p className="position">Esthetician</p>
                <p>Emma is certified in advanced skincare treatments and specializes in anti-aging protocols.</p>
              </div>
              <div className="stylist-card fade-in">
                <img src="profile.jpg" alt="Marcus Williams" width="300" height="300" />
                <h3>Marcus Williams</h3>
                <p className="position">Massage Therapist</p>
                <p>Marcus combines various massage techniques to create personalized therapeutic experiences.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="book-now" className="cta">
          <div className="container">
            <div className="cta-content">
              <h2>Ready for Your Beauty Transformation?</h2>
              <p>Book your appointment today and experience the Perfectly Salon difference.</p>
              <div className="cta-buttons">
                <a href="../LOG IN PAGE/loginpage.html">
                  <button className="btn btn-primary btn-lg">Book Appointment →</button>
                </a>
                <button className="btn btn-outline btn-lg">Contact Us</button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <a href="#" className="logo">
                <img src="perfectlysalon.jpg" alt="Perfectly Salon Logo" width="32" height="32" />
                <span>Perfectly Salon</span>
              </a>
              <p>Where beauty meets expertise and relaxation.</p>
              <div className="social-links">
                <a href="#" aria-label="Instagram">
                  <img src="instagram.png" width="20" alt="Instagram" />
                </a>
                <a href="https://www.facebook.com/people/Perfectly-Salon/61562087134485/" aria-label="Facebook">
                  <img src="facebook.png" width="20" alt="Facebook" />
                </a>
                <a href="#" aria-label="TikTok">
                  <img src="tik-tok.png" width="20" alt="TikTok" />
                </a>
              </div>
            </div>
            <div className="footer-links">
              <span className="link-group">
                <h4>Services</h4>
                <a href="#services">Hair</a>
                <a href="#services">Nails</a>
                <a href="#services">Skin</a>
              </span>
              <span className="link-group">
                <h4>About</h4>
                <a href="#">Our Story</a>
                <a href="#">Team</a>
                <a href="#">Careers</a>
                <a href="#">Press</a>
              </span>
              <span className="link-group">
                <h4>Info</h4>
                <a href="#">Hours</a>
                <a href="#">Location</a>
                <a href="#">FAQ</a>
                <a href="#">Contact</a>
              </span>
            </div>
          </div>
          <div className="salon-hours">
            <h4>Salon Hours</h4>
            <div className="hours-grid">
              <div className="day">Monday - Friday</div>
              <div className="time">9:00 AM - 8:00 PM</div>
              <div className="day">Saturday</div>
              <div className="time">9:00 AM - 6:00 PM</div>
              <div className="day">Sunday</div>
              <div className="time">10:00 AM - 4:00 PM</div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {currentYear} Perfectly Salon. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  )
}