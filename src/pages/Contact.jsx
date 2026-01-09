import React from "react";

export default function Contact() {
  // WhatsApp contact function
  const openWhatsApp = () => {
    const phoneNumber = "+94782879933";
    const message = "Hello VIDASWIN, I would like to inquire about admissions.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  // Email contact function
  const sendEmail = () => {
    window.location.href = "mailto:info@vidaswin.edu.lk?subject=Inquiry%20About%20Admissions&body=Hello%20VIDASWIN%20Team,";
  };

  // Call function
  const makeCall = () => {
    window.location.href = "tel:+94112345678";
  };

  // Open Google Maps with your location
  const openGoogleMaps = () => {
    window.open("https://maps.app.goo.gl/TPFfPFd3jinkuFEE8", "_blank");
  };

  // Your specific Google Maps embed URL (converted from short link)
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.7980437500005!2d79.8722746!3d6.914090599999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25963120b150d%3A0x93e4e7e50cae5d6c!2sVidaswin%20Educational%20Institute!5e0!3m2!1sen!2slk!4v1704567890123!5m2!1sen!2slk";

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>Contact VIDASWIN</h1>
        <p style={styles.subtitle}>Quality Education for Future Leaders</p>
      </div>

      {/* Main Content */}
      <div style={styles.content}>
        {/* Contact Information Cards */}
        <div style={styles.contactGrid}>
          {/* Call Card */}
          <div style={styles.contactCard} onClick={makeCall}>
            <div style={styles.cardIcon}>📞</div>
            <h3 style={styles.cardTitle}>Call Us</h3>
            <p style={styles.cardDetail}>+94 78 287 9933</p>
          </div>

     

          {/* Email Card */}
          <div style={styles.contactCard} onClick={sendEmail}>
            <div style={styles.cardIcon}>✉️</div>
            <h3 style={styles.cardTitle}>Email Us</h3>
            <p style={styles.cardDetail}>dileepabalasooriya2000@gmail.com</p>
          </div>

          {/* Location Card */}
          <div style={styles.contactCard} onClick={openGoogleMaps}>
            <div style={styles.cardIcon}>📍</div>
            <h3 style={styles.cardTitle}>Address</h3>
            <p style={styles.cardDetail}>178/A3 Yatiyana, Minuwangoda</p>
          </div>
        </div>

        {/* Location Map Section */}
        <div style={styles.mapSection}>
          <h2 style={styles.mapTitle}>Our Location</h2>
          <p style={styles.mapDescription}>
            Visit our institute for admissions, consultations, or a institute tour
          </p>
          
          <div style={styles.mapContainer}>
            {/* Google Maps Embed */}
            <iframe
              src={mapEmbedUrl}
              style={styles.mapIframe}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="VIDASWIN Educational Institute Location"
            ></iframe>
          </div>

          <div style={styles.addressCard}>
            <div style={styles.addressIcon}>🏫</div>
            <div style={styles.addressInfo}>
              <h3 style={styles.addressTitle}>VIDASWIN Educational Institute</h3>
              <p style={styles.addressDetail}>178/A3 Yatiyana, Minuwangoda</p>
              <button style={styles.directionsButton} onClick={openGoogleMaps}>
                <span style={styles.directionsIcon}>🧭</span>
                Get Directions
              </button>
            </div>
          </div>
        </div>

        

        {/* WhatsApp Quick Chat */}
        <div style={styles.whatsappSection}>
          <div style={styles.whatsappContent}>
            <div style={styles.whatsappIcon}>💬</div>
            <div>
              <h3 style={styles.whatsappTitle}>Need Quick Assistance?</h3>
              <p style={styles.whatsappText}>
                Chat with us on WhatsApp for instant responses to your questions
              </p>
            </div>
          </div>
          <button style={styles.whatsappButton} onClick={openWhatsApp}>
            <span style={styles.whatsappButtonIcon}>💬</span>
            Message on WhatsApp
          </button>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <div style={styles.floatingButton} onClick={openWhatsApp}>
        <span style={styles.floatingIcon}>💬</span>
        WhatsApp
      </div>

     
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0a192f 0%, #172a45 100%)',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  },
  header: {
    background: 'linear-gradient(135deg, #0a192f 0%, #172a45 100%)',
    color: 'rgba(100, 255, 218, 1)',
    padding: '3rem 1rem',
    textAlign: 'center',
    borderBottom: '1px solid rgba(100, 255, 218, 0.3)'
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '700',
    marginBottom: '0.5rem',
    color: 'rgba(100, 255, 218, 1)'
  },
  subtitle: {
    fontSize: '1.1rem',
    color: 'rgba(100, 255, 218, 0.8)'
  },
  content: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem 1rem'
  },
  contactGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
    marginBottom: '3rem'
  },
  contactCard: {
    background: 'rgba(23, 42, 69, 0.8)',
    borderRadius: '16px',
    padding: '2rem',
    textAlign: 'center',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    border: '1px solid rgba(100, 255, 218, 0.3)'
  },
  cardIcon: {
    fontSize: '3rem',
    marginBottom: '1rem',
    color: 'rgba(100, 255, 218, 1)'
  },
  cardTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: 'rgba(100, 255, 218, 1)',
    marginBottom: '0.5rem'
  },
  cardDetail: {
    fontSize: '1.1rem',
    color: 'rgba(100, 255, 218, 0.8)',
    fontWeight: '600',
    marginBottom: '0.25rem'
  },
  cardDescription: {
    color: 'rgba(100, 255, 218, 0.6)',
    fontSize: '0.9rem',
    marginBottom: '0.5rem'
  },
  mapSection: {
    background: 'rgba(23, 42, 69, 0.8)',
    borderRadius: '16px',
    padding: '2.5rem',
    marginBottom: '2rem',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    border: '1px solid rgba(100, 255, 218, 0.3)'
  },
  mapTitle: {
    fontSize: '1.75rem',
    fontWeight: '700',
    color: 'rgba(100, 255, 218, 1)',
    marginBottom: '0.5rem',
    textAlign: 'center'
  },
  mapDescription: {
    color: 'rgba(100, 255, 218, 0.8)',
    textAlign: 'center',
    marginBottom: '2rem',
    fontSize: '1rem'
  },
  mapContainer: {
    width: '100%',
    borderRadius: '12px',
    overflow: 'hidden',
    marginBottom: '2rem',
    border: '2px solid rgba(100, 255, 218, 0.3)',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
  },
  mapIframe: {
    width: '100%',
    height: '450px',
    border: 'none'
  },
  addressCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    background: 'rgba(10, 25, 47, 0.6)',
    padding: '1.5rem',
    borderRadius: '12px',
    border: '1px solid rgba(100, 255, 218, 0.3)'
  },
  addressIcon: {
    fontSize: '2.5rem',
    color: 'rgba(100, 255, 218, 1)'
  },
  addressInfo: {
    flex: 1
  },
  addressTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: 'rgba(100, 255, 218, 1)',
    marginBottom: '0.5rem'
  },
  addressDetail: {
    color: 'rgba(100, 255, 218, 0.8)',
    margin: '0.25rem 0',
    fontSize: '1rem'
  },
  directionsButton: {
    marginTop: '1rem',
    padding: '0.75rem 1.5rem',
    background: 'rgba(100, 255, 218, 0.1)',
    color: 'rgba(100, 255, 218, 1)',
    border: '1px solid rgba(100, 255, 218, 0.3)',
    borderRadius: '8px',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    transition: 'all 0.3s ease',
    fontSize: '0.9rem'
  },
  directionsIcon: {
    fontSize: '1rem',
    color: 'rgba(100, 255, 218, 1)'
  },
  hoursSection: {
    background: 'rgba(23, 42, 69, 0.8)',
    borderRadius: '16px',
    padding: '2rem',
    marginBottom: '2rem',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    border: '1px solid rgba(100, 255, 218, 0.3)'
  },
  hoursTitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    color: 'rgba(100, 255, 218, 1)',
    marginBottom: '1.5rem',
    textAlign: 'center'
  },
  hoursGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
    maxWidth: '600px',
    margin: '0 auto'
  },
  hourItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '1rem',
    background: 'rgba(10, 25, 47, 0.6)',
    borderRadius: '12px',
    transition: 'all 0.3s ease',
    border: '1px solid rgba(100, 255, 218, 0.3)'
  },
  hourIcon: {
    fontSize: '1.5rem',
    color: 'rgba(100, 255, 218, 1)'
  },
  hourDay: {
    fontWeight: '600',
    color: 'rgba(100, 255, 218, 1)',
    marginBottom: '0.25rem'
  },
  hourTime: {
    color: 'rgba(100, 255, 218, 0.8)',
    fontSize: '0.9rem'
  },
  whatsappSection: {
    background: 'rgba(23, 42, 69, 0.8)',
    borderRadius: '16px',
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    color: 'rgba(100, 255, 218, 1)',
    boxShadow: '0 4px 15px rgba(100, 255, 218, 0.2)',
    border: '1px solid rgba(100, 255, 218, 0.3)'
  },
  whatsappContent: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    marginBottom: '1.5rem'
  },
  whatsappIcon: {
    fontSize: '2.5rem',
    color: 'rgba(100, 255, 218, 1)'
  },
  whatsappTitle: {
    fontSize: '1.5rem',
    fontWeight: '700',
    marginBottom: '0.5rem',
    color: 'rgba(100, 255, 218, 1)'
  },
  whatsappText: {
    fontSize: '1rem',
    color: 'rgba(100, 255, 218, 0.8)'
  },
  whatsappButton: {
    padding: '1rem 2rem',
    background: 'rgba(100, 255, 218, 0.1)',
    color: 'rgba(100, 255, 218, 1)',
    border: '1px solid rgba(100, 255, 218, 0.3)',
    borderRadius: '12px',
    fontSize: '1.1rem',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.75rem',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
    minWidth: '250px'
  },
  whatsappButtonIcon: {
    fontSize: '1.25rem',
    color: 'rgba(100, 255, 218, 1)'
  },
  floatingButton: {
    position: 'fixed',
    bottom: '2rem',
    right: '2rem',
    background: 'rgba(23, 42, 69, 0.9)',
    color: 'rgba(100, 255, 218, 1)',
    padding: '1rem 1.5rem',
    borderRadius: '50px',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontWeight: '600',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(100, 255, 218, 0.3)',
    zIndex: 1000,
    border: '1px solid rgba(100, 255, 218, 0.3)',
    fontSize: '1rem',
    transition: 'all 0.3s ease'
  },
  floatingIcon: {
    fontSize: '1.25rem',
    color: 'rgba(100, 255, 218, 1)'
  },
  directionsFloatingButton: {
    position: 'fixed',
    bottom: '2rem',
    right: '10rem',
    background: 'rgba(23, 42, 69, 0.9)',
    color: 'rgba(100, 255, 218, 1)',
    padding: '1rem 1.5rem',
    borderRadius: '50px',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontWeight: '600',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(100, 255, 218, 0.3)',
    zIndex: 1000,
    border: '1px solid rgba(100, 255, 218, 0.3)',
    fontSize: '1rem',
    transition: 'all 0.3s ease'
  },
  directionsFloatingIcon: {
    fontSize: '1.25rem',
    color: 'rgba(100, 255, 218, 1)'
  }
};

// Add hover effects
if (typeof window !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    .contact-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 20px rgba(100, 255, 218, 0.3);
      border-color: rgba(100, 255, 218, 0.6) !important;
    }
    
    .whatsapp-button:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 20px rgba(100, 255, 218, 0.4) !important;
      background: rgba(100, 255, 218, 0.2) !important;
    }
    
    .directions-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(100, 255, 218, 0.3) !important;
      background: rgba(100, 255, 218, 0.2) !important;
    }
    
    .floating-button:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 20px rgba(100, 255, 218, 0.4) !important;
      border-color: rgba(100, 255, 218, 0.6) !important;
    }
    
    .directions-floating-button:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 20px rgba(100, 255, 218, 0.4) !important;
      border-color: rgba(100, 255, 218, 0.6) !important;
    }
    
    .hour-item:hover {
      background: rgba(100, 255, 218, 0.1) !important;
      transform: translateY(-2px);
      border-color: rgba(100, 255, 218, 0.6) !important;
    }
    
    @media (max-width: 768px) {
      .contact-grid {
        grid-template-columns: 1fr;
      }
      
      .hours-grid {
        grid-template-columns: 1fr;
      }
      
      .whatsapp-section {
        padding: 1.5rem;
      }
      
      .whatsapp-content {
        flex-direction: column;
        text-align: center;
      }
      
      .directions-floating-button {
        bottom: 2rem;
        right: 7rem;
        padding: 1rem;
      }
      
      .floating-button {
        bottom: 2rem;
        right: 2rem;
        padding: 1rem;
      }
    }
    
    @media (max-width: 480px) {
      .directions-floating-button {
        display: none;
      }
      
      .map-iframe {
        height: 300px;
      }
    }
  `;
  document.head.appendChild(styleSheet);
}