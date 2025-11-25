import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import supabase from "../../../utils/supabase"
import "./AnnoucementPage.css"

export default function AnnouncementPage() {
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filterPriority, setFilterPriority] = useState('all')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'list'
  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null)
  const currentYear = new Date().getFullYear()

  useEffect(() => {
    fetchAnnouncements()
  }, [])

  const fetchAnnouncements = async () => {
    setLoading(true)
    setError(null)
    
    try {
      console.log('🔍 Fetching announcements...')
      const { data, error: supabaseError } = await supabase
        .from('announcements')
        .select('*')
        .order('created_at', { ascending: false })

      console.log('Response:', { data, error: supabaseError })

      if (supabaseError) {
        throw supabaseError
      }
      
      // Filter out expired announcements
      const validAnnouncements = data ? data.filter(announcement => {
        if (!announcement.valid_until) return true
        return new Date(announcement.valid_until) >= new Date()
      }) : []
      
      setAnnouncements(validAnnouncements)
    } catch (err) {
      setError(err.message)
      console.error('Error fetching announcements:', err)
    } finally {
      setLoading(false)
    }
  }

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'promotions':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
            <line x1="9" y1="9" x2="9.01" y2="9"></line>
            <line x1="15" y1="9" x2="15.01" y2="9"></line>
          </svg>
        )
      case 'events':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
        )
      case 'notices':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
          </svg>
        )
      default:
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
          </svg>
        )
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'promotions':
        return '#db2777' // Pink/Magenta
      case 'events':
        return '#10b981' // Green
      case 'notices':
        return '#f97316' // Orange
      default:
        return '#6b7280'
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return null
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  const handleCardClick = (announcement) => {
    setSelectedAnnouncement(announcement)
  }

  const handleCloseModal = () => {
    setSelectedAnnouncement(null)
  }

  const filteredAnnouncements = filterPriority === 'all' 
    ? announcements 
    : announcements.filter(a => a.priority === filterPriority)

  return (
    <div className="announcement-page">
      {/* Header - Same as Landing Page */}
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

      {/* Main Content */}
      <main className="announcement-main">
        {/* Hero Section - OUTSIDE container like Mobile App */}
        <section className="announcement-hero">
          <div className="container">
            <h2>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{display: 'inline-block', verticalAlign: 'middle', marginRight: '8px'}}>
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
              </svg>
              Stay Updated
            </h2>
            <p>Keep up with the latest news, promotions, and events at Perfectly Salon</p>
          </div>
        </section>

        {/* Rest of content in container */}
        <div className="container">
          {/* Filter Section */}
          <div className="filter-section">
            <div className="filter-buttons">
              <button 
                className={`filter-btn ${filterPriority === 'all' ? 'active' : ''}`}
                onClick={() => setFilterPriority('all')}
              >
                All Announcements
              </button>
              <button 
                className={`filter-btn ${filterPriority === 'promotions' ? 'active' : ''}`}
                onClick={() => setFilterPriority('promotions')}
                style={{ borderColor: filterPriority === 'promotions' ? getPriorityColor('promotions') : undefined }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{display: 'inline-block', verticalAlign: 'middle', marginRight: '4px'}}>
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                  <line x1="9" y1="9" x2="9.01" y2="9"></line>
                  <line x1="15" y1="9" x2="15.01" y2="9"></line>
                </svg>
                Promotions
              </button>
              <button 
                className={`filter-btn ${filterPriority === 'events' ? 'active' : ''}`}
                onClick={() => setFilterPriority('events')}
                style={{ borderColor: filterPriority === 'events' ? getPriorityColor('events') : undefined }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{display: 'inline-block', verticalAlign: 'middle', marginRight: '4px'}}>
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                Events
              </button>
              <button 
                className={`filter-btn ${filterPriority === 'notices' ? 'active' : ''}`}
                onClick={() => setFilterPriority('notices')}
                style={{ borderColor: filterPriority === 'notices' ? getPriorityColor('notices') : undefined }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{display: 'inline-block', verticalAlign: 'middle', marginRight: '4px'}}>
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                </svg>
                Notices
              </button>
            </div>
            <div className="filter-right">
              <div className="view-toggle">
                <button 
                  className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  title="Grid view"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7"></rect>
                    <rect x="14" y="3" width="7" height="7"></rect>
                    <rect x="14" y="14" width="7" height="7"></rect>
                    <rect x="3" y="14" width="7" height="7"></rect>
                  </svg>
                </button>
                <button 
                  className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  title="List view"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="8" y1="6" x2="21" y2="6"></line>
                    <line x1="8" y1="12" x2="21" y2="12"></line>
                    <line x1="8" y1="18" x2="21" y2="18"></line>
                    <line x1="3" y1="6" x2="3.01" y2="6"></line>
                    <line x1="3" y1="12" x2="3.01" y2="12"></line>
                    <line x1="3" y1="18" x2="3.01" y2="18"></line>
                  </svg>
                </button>
              </div>
              <div className="announcement-count">
                Showing {filteredAnnouncements.length} {filteredAnnouncements.length === 1 ? 'announcement' : 'announcements'}
              </div>
            </div>
          </div>

          {/* Announcements Grid/List */}
          <div className="announcements-section">
            {loading && (
              <div className="announcement-loading">
                <div className="spinner"></div>
                <p>Loading announcements...</p>
              </div>
            )}
            
            {error && (
              <div className="announcement-error">
                <p>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{display: 'inline-block', verticalAlign: 'middle', marginRight: '4px'}}>
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="15" y1="9" x2="9" y2="15"></line>
                    <line x1="9" y1="9" x2="15" y2="15"></line>
                  </svg>
                  Error: {error}
                </p>
                <button onClick={fetchAnnouncements} className="retry-btn">
                  Try Again
                </button>
              </div>
            )}
            
            {!loading && !error && filteredAnnouncements.length === 0 && (
              <div className="announcement-empty">
                <div className="empty-icon">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.35-4.35"></path>
                  </svg>
                </div>
                <h3>No announcements found</h3>
                <p>
                  {filterPriority === 'all' 
                    ? 'Stay tuned for exciting updates and special offers!' 
                    : `No ${filterPriority} announcements at this time.`}
                </p>
              </div>
            )}
            
            {!loading && !error && filteredAnnouncements.length > 0 && (
              <div className={`announcements-container ${viewMode === 'list' ? 'list-view' : 'grid-view'}`}>
                {filteredAnnouncements.map((announcement) => (
                  <div 
                    key={announcement.id} 
                    className={`announcement-card ${viewMode === 'list' ? 'list-card' : ''}`}
                    style={{ 
                      borderTopColor: getPriorityColor(announcement.priority),
                      borderLeftColor: viewMode === 'list' ? getPriorityColor(announcement.priority) : undefined,
                      cursor: 'pointer'
                    }}
                    onClick={() => handleCardClick(announcement)}
                  >
                    <div className="card-header">
                      <span className="announcement-icon">
                        {getPriorityIcon(announcement.priority)}
                      </span>
                      <span 
                        className="announcement-priority"
                        style={{ backgroundColor: getPriorityColor(announcement.priority) }}
                      >
                        {announcement.priority}
                      </span>
                    </div>
                    
                    <div className="card-content">
                      <h3 className="announcement-title">{announcement.title}</h3>
                      
                      {announcement.highlight && (
                        <div 
                          className="announcement-highlight"
                          style={{ 
                            backgroundColor: `${getPriorityColor(announcement.priority)}15`,
                            borderLeftColor: getPriorityColor(announcement.priority)
                          }}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{display: 'inline-block', verticalAlign: 'middle', marginRight: '4px'}}>
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                          </svg>
                          {announcement.highlight}
                        </div>
                      )}
                      
                      <p className="announcement-message">{announcement.message}</p>
                    </div>
                    
                    <div className="announcement-footer">
                      <span className="announcement-author">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{display: 'inline-block', verticalAlign: 'middle', marginRight: '4px'}}>
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                          <circle cx="12" cy="7" r="4"></circle>
                        </svg>
                        {announcement.author}
                      </span>
                      <span className="announcement-date">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{display: 'inline-block', verticalAlign: 'middle', marginRight: '4px'}}>
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                          <line x1="16" y1="2" x2="16" y2="6"></line>
                          <line x1="8" y1="2" x2="8" y2="6"></line>
                          <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        {formatDate(announcement.created_at)}
                      </span>
                      {announcement.valid_until && (
                        <span className="announcement-valid">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{display: 'inline-block', verticalAlign: 'middle', marginRight: '4px'}}>
                            <circle cx="12" cy="12" r="10"></circle>
                            <polyline points="12 6 12 12 16 14"></polyline>
                          </svg>
                          Valid until {formatDate(announcement.valid_until)}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Modal */}
      {selectedAnnouncement && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content announcement-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-header-content">
                <span className="announcement-icon-large">
                  {getPriorityIcon(selectedAnnouncement.priority)}
                </span>
                <div className="modal-title-section">
                  <h3 className="modal-title">{selectedAnnouncement.title}</h3>
                  <span 
                    className="announcement-priority modal-priority"
                    style={{ backgroundColor: getPriorityColor(selectedAnnouncement.priority) }}
                  >
                    {selectedAnnouncement.priority}
                  </span>
                </div>
              </div>
              <button 
                className="modal-close" 
                onClick={handleCloseModal}
                aria-label="Close modal"
              >
                &times;
              </button>
            </div>
            
            <div className="modal-body">
              {selectedAnnouncement.highlight && (
                <div 
                  className="announcement-highlight modal-highlight"
                  style={{ 
                    backgroundColor: `${getPriorityColor(selectedAnnouncement.priority)}15`,
                    borderLeftColor: getPriorityColor(selectedAnnouncement.priority)
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{display: 'inline-block', verticalAlign: 'middle', marginRight: '4px'}}>
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                  </svg>
                  {selectedAnnouncement.highlight}
                </div>
              )}
              
              <p className="announcement-message modal-message">
                {selectedAnnouncement.message}
              </p>
              
              <div className="modal-footer-info">
                <div className="info-item">
                  <span className="info-label">Posted by:</span>
                  <span className="info-value">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{display: 'inline-block', verticalAlign: 'middle', marginRight: '4px'}}>
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                    {selectedAnnouncement.author}
                  </span>
                </div>
                <div className="info-item">
                  <span className="info-label">Date:</span>
                  <span className="info-value">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{display: 'inline-block', verticalAlign: 'middle', marginRight: '4px'}}>
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                    {formatDate(selectedAnnouncement.created_at)}
                  </span>
                </div>
                {selectedAnnouncement.valid_until && (
                  <div className="info-item">
                    <span className="info-label">Valid Until:</span>
                    <span className="info-value valid-date">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{display: 'inline-block', verticalAlign: 'middle', marginRight: '4px'}}>
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                      </svg>
                      {formatDate(selectedAnnouncement.valid_until)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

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
    </div>
  )
}