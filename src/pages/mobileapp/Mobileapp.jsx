import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import "../mobileapp/Mobileapp.css"

export default function MobileApp() {
  const currentYear = new Date().getFullYear()

  useEffect(() => {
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

  const scrollToFeatures = () => {
    const featuresSection = document.querySelector('.team-profiles')
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div>
      {/* Header */}
      <header className="header">
        <div className="container">
          <Link to="/" className="logo">
            <img src="perfectlysalon.jpg" alt="Perfectly Salon Logo" width="45" height="45" />
            <span>Perfectly Salon</span>
          </Link>

          <nav className="nav-menu">
            <Link to="/" className="nav-link">
              Home
            </Link>
            <Link to="/announcements" className="nav-link">
              Announcements
            </Link>
            <Link to="/mobile-app" className="nav-link">
              Mobile App
            </Link>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="team-hero">
          <div className="container">
            <div className="section-header">
              <div className="badge">
                Our Mobile Experience
              </div>
              <h1>Mobile App Guide</h1>
              <p>
                Discover how easy it is to book appointments, manage your profile, and access exclusive features through
                our mobile application. Explore the features below, then download to get started!
              </p>
              <div className="cta-buttons">
                <button 
                  onClick={scrollToFeatures}
                  className="btn btn-outline btn-lg"
                >
                  View Features ↓
                </button>
                <a 
                  href="https://expo.dev/accounts/felarca/projects/perfectly-salon/builds/44703f62-e659-4b39-bf32-31e3d86abd56" 
                  className="btn btn-primary btn-lg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download Now
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="team-profiles">
          <div className="container">
            {/* Feature 1 - Log In */}
            <div className="profile-card fade-in">
              <div className="profile-content">
                <div className="profile-text">
                  <div className="profile-badge">
                    Authentication
                  </div>
                  <h2 className="profile-name">
                    Log In Page
                  </h2>
                  <p className="profile-description">
                    Access your account securely by entering your username and password. New users can easily create an account by clicking the "Create one" link at the bottom.
                  </p>
                  <p className="profile-description">
                    The login page features a clean, modern design with password visibility toggle and "Remember Me" option for convenience. All your salon bookings, preferences, and history are just a tap away.
                  </p>
                </div>
                <div className="profile-image-container">
                  <img src="login.jpg" alt="Log In Page" className="profile-image" />
                </div>
              </div>
            </div>

            {/* Feature 2 - Sign Up */}
            <div className="profile-card fade-in reverse">
              <div className="profile-content">
                <div className="profile-text">
                  <div className="profile-badge">
                    Registration
                  </div>
                  <h2 className="profile-name">
                    Sign Up Page
                  </h2>
                  <p className="profile-description">
                    Create your account in a simple 3-step process. Provide your full name, age, and phone number to get started. The intuitive interface guides you through each step with clear progress indicators.
                  </p>
                  <p className="profile-description">
                    Registration takes less than a minute and unlocks exclusive member benefits, personalized recommendations, and special promotions. Already have an account? Simply click "Login" to access your profile.
                  </p>
                </div>
                <div className="profile-image-container">
                  <img src="signup.jpg" alt="Sign Up Page" className="profile-image" />
                </div>
              </div>
            </div>

            {/* Feature 3 - Dashboard */}
            <div className="profile-card fade-in">
              <div className="profile-content">
                <div className="profile-text">
                  <div className="profile-badge">
                    Home Dashboard
                  </div>
                  <h2 className="profile-name">
                    Dashboard Page
                  </h2>
                  <p className="profile-description">
                    Your personalized dashboard provides quick access to all essential features. View your account overview, manage bookings, and stay updated with the latest salon news and announcements in one convenient location.
                  </p>
                  <p className="profile-description">
                    The dashboard includes Quick Actions for booking appointments, viewing your bookings, managing your account, and contacting the salon. Stay informed with real-time notifications and personalized recommendations.
                  </p>
                </div>
                <div className="profile-image-container">
                  <img src="dashboard.jpg" alt="Dashboard Page" className="profile-image" />
                </div>
              </div>
            </div>

            {/* Feature 4 - Book Services */}
            <div className="profile-card fade-in reverse">
              <div className="profile-content">
                <div className="profile-text">
                  <div className="profile-badge">
                    Booking System
                  </div>
                  <h2 className="profile-name">
                    Book Services
                  </h2>
                  <p className="profile-description">
                    Browse through our comprehensive range of beauty services including hair styling, nail care, waxing, and facial treatments. Each service displays detailed descriptions, pricing, and estimated duration.
                  </p>
                  <p className="profile-description">
                    Select your desired services, choose a convenient date and time, and confirm your booking with just a few taps. The intuitive interface makes scheduling your beauty appointments effortless and enjoyable.
                  </p>
                </div>
                <div className="profile-image-container">
                  <img src="servicesbook.jpg" alt="Book Services Page" className="profile-image" />
                </div>
              </div>
            </div>

            {/* Feature 5 - Menu Navigation */}
            <div className="profile-card fade-in">
              <div className="profile-content">
                <div className="profile-text">
                  <div className="profile-badge">
                    Navigation
                  </div>
                  <h2 className="profile-name">
                    Menu Navigation
                  </h2>
                  <p className="profile-description">
                    Access all app features through the clean, organized menu. Navigate seamlessly between Home, Services, My Bookings, and Account settings with a single tap from the hamburger menu.
                  </p>
                  <p className="profile-description">
                    The minimalist design ensures you can find what you need quickly. Log out securely when you're done, and return anytime to manage your beauty appointments with ease.
                  </p>
                </div>
                <div className="profile-image-container">
                  <img src="dashboard1.jpg" alt="Menu Navigation" className="profile-image" />
                </div>
              </div>
            </div>

            {/* Feature 6 - Services */}
            <div className="profile-card fade-in reverse">
              <div className="profile-content">
                <div className="profile-text">
                  <div className="profile-badge">
                    Service Catalog
                  </div>
                  <h2 className="profile-name">
                    Expert Beauty Services
                  </h2>
                  <p className="profile-description">
                    Explore our complete range of professional beauty services. From hair styling and nail care to waxing and facial treatments, each service card features beautiful imagery and clear descriptions.
                  </p>
                  <p className="profile-description">
                    Our professional team delivers exceptional results in every service. Simply tap "Book Now" on any service card to schedule your appointment and experience the Perfectly Salon difference.
                  </p>
                </div>
                <div className="profile-image-container">
                  <img src="services.jpg" alt="Services Page" className="profile-image" />
                </div>
              </div>
            </div>

            {/* Feature 7 - Notifications */}
            <div className="profile-card fade-in">
              <div className="profile-content">
                <div className="profile-text">
                  <div className="profile-badge">
                    Alerts & Updates
                  </div>
                  <h2 className="profile-name">
                    Notifications
                  </h2>
                  <p className="profile-description">
                    Stay informed with real-time notifications about your booking confirmations, appointment reminders, and special offers. The notification center displays all updates in an organized, easy-to-read format.
                  </p>
                  <p className="profile-description">
                    Manage your notifications efficiently with options to mark individual notifications as read or clear all at once. Never miss important updates about your salon appointments and exclusive promotions.
                  </p>
                </div>
                <div className="profile-image-container">
                  <img src="notif.jpg" alt="Notifications" className="profile-image" />
                </div>
              </div>
            </div>

            {/* Feature 8 - Booking Appointment */}
            <div className="profile-card fade-in reverse">
              <div className="profile-content">
                <div className="profile-text">
                  <div className="profile-badge">
                    Appointment Scheduling
                  </div>
                  <h2 className="profile-name">
                    Book Appointment
                  </h2>
                  <p className="profile-description">
                    Complete your booking with an elegant calendar interface. View your selected services, total cost, and user information at a glance. The interactive calendar makes it easy to find and select your preferred appointment date.
                  </p>
                  <p className="profile-description">
                    Your booking details including order number, services, and pricing are clearly displayed. Navigate through months effortlessly and choose from available dates to schedule your perfect salon visit.
                  </p>
                </div>
                <div className="profile-image-container">
                  <img src="books.jpg" alt="Booking Appointment" className="profile-image" />
                </div>
              </div>
            </div>

            {/* Feature 9 - Account */}
            <div className="profile-card fade-in">
              <div className="profile-content">
                <div className="profile-text">
                  <div className="profile-badge">
                    Profile Management
                  </div>
                  <h2 className="profile-name">
                    Account Settings
                  </h2>
                  <p className="profile-description">
                    Manage your personal information with ease. View and update your full name, username, email, contact number, and age all in one place. The clean interface displays your profile information clearly.
                  </p>
                  <p className="profile-description">
                    Quick Actions let you edit your profile or change your password securely. The refresh button ensures you always see the most up-to-date information. Keep your account details current for a seamless booking experience.
                  </p>
                </div>
                <div className="profile-image-container">
                  <img src="account.jpg" alt="Account Settings" className="profile-image" />
                </div>
              </div>
            </div>

            {/* Feature 10 - Announcements */}
            <div className="profile-card fade-in reverse">
              <div className="profile-content">
                <div className="profile-text">
                  <div className="profile-badge">
                    News & Offers
                  </div>
                  <h2 className="profile-name">
                    Announcements
                  </h2>
                  <p className="profile-description">
                    Stay updated with all salon news, promotions, and events. Filter announcements by category - view All, Promotions only, Events, or Notices. Each announcement is color-coded and dated for easy reference.
                  </p>
                  <p className="profile-description">
                    Discover exclusive promotions with discount percentages and validity dates. Learn about new services, special events, and important notices. Never miss out on limited-time offers and salon updates.
                  </p>
                </div>
                <div className="profile-image-container">
                  <img src="announcement.jpg" alt="Announcements" className="profile-image" />
                </div>
              </div>
            </div>

            {/* Feature 11 - My Bookings */}
            <div className="profile-card fade-in">
              <div className="profile-content">
                <div className="profile-text">
                  <div className="profile-badge">
                    Booking History
                  </div>
                  <h2 className="profile-name">
                    My Bookings
                  </h2>
                  <p className="profile-description">
                    Track all your appointments in one convenient location. Filter bookings by status - view All, Pending, Confirmed, or Completed appointments. Each booking displays comprehensive details including order number, date, time, and payment method.
                  </p>
                  <p className="profile-description">
                    Review your selected services with itemized pricing and total cost. Manage active bookings with the option to cancel if needed. The status badge clearly indicates whether your appointment is confirmed, pending, or completed.
                  </p>
                </div>
                <div className="profile-image-container">
                  <img src="booking.jpg" alt="My Bookings" className="profile-image" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta">
          <div className="container">
            <div className="cta-content">
              <h2>Ready to Experience Our Mobile App?</h2>
              <p>Download our app today and enjoy seamless booking with exclusive mobile-only offers.</p>
              <div className="cta-buttons">
                <a 
                  href="https://expo.dev/accounts/felarca/projects/perfectly-salon/builds/44703f62-e659-4b39-bf32-31e3d86abd56" 
                  className="btn btn-primary btn-lg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download Mobile App
                </a>
                <a href="/#book-now" className="btn btn-outline btn-lg">
                  Book Appointment
                </a>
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
              <Link to="/" className="logo">
                <img src="perfectlysalon.jpg" alt="Perfectly Salon Logo" width="32" height="32" />
                <span>Perfectly Salon</span>
              </Link>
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
              <div className="link-group">
                <h4>Services</h4>
                <a href="/#services">Hair</a>
                <a href="/#services">Nails</a>
                <a href="/#services">Skin</a>
                <a href="/#services">Massage</a>
              </div>
              <div className="link-group">
                <h4>About</h4>
                <a href="#">Our Story</a>
                <a href="#">Team</a>
                <a href="#">Careers</a>
                <a href="#">Press</a>
              </div>
              <div className="link-group">
                <h4>Info</h4>
                <a href="#">Hours</a>
                <a href="#">Location</a>
                <a href="#">FAQ</a>
                <a href="#">Contact</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {currentYear} Perfectly Salon. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}