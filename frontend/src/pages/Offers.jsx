import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Offers() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);

  const fetchOffers = () => {
    axios
      .get("http://localhost:3003/api/offers")
      .then((res) => {
        setOffers(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching offers:", err);
        setError("Failed to load offers. Please try again later.");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchOffers();

    // Spinner animation injected globally
    const style = document.createElement("style");
    style.innerHTML = `
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
      @media (max-width: 768px) {
        .offers-grid {
          grid-template-columns: 1fr !important;
        }
      }
    `;
    document.head.appendChild(style);
  }, []);

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p>Loading Offers...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.errorContainer}>
        <p style={styles.errorText}>{error}</p>
        <button style={styles.retryButton} onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Coffee Shop Specials</h2>
      <p style={styles.subHeader}>Savor the moment with our exclusive coffee deals!</p>

      {offers.length === 0 && (
        <p style={styles.noData}>No offers available at the moment. Check back soon for fresh brews!</p>
      )}

      <div style={styles.grid} className="offers-grid">
        {offers.map((offer) => (
          <div
            key={offer.offer_id}
            style={{
              ...styles.card,
              boxShadow: hoveredCard === offer.offer_id ? "0 8px 16px rgba(139, 69, 19, 0.3)" : "0 4px 8px rgba(139, 69, 19, 0.1)",
              transform: hoveredCard === offer.offer_id ? "translateY(-5px)" : "translateY(0)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={() => setHoveredCard(offer.offer_id)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div style={styles.content}>
              <div style={styles.iconWrapper}>
                <span style={styles.icon}>{offer.active ? "☕" : "🥐"}</span>
              </div>
              <h3 style={styles.title}>{offer.title}</h3>
              <p style={styles.description}>{offer.description}</p>

              <div style={styles.discountBar}>
                <span style={styles.discountText}>{offer.discount_percent}% Off</span>
                <div
                  style={{
                    ...styles.progressBar,
                    width: `${offer.discount_percent}%`,
                    backgroundColor: offer.active ? "#8B4513" : "#D2691E",
                  }}
                ></div>
              </div>

              <p style={styles.validity}>
                Valid: {offer.start_date} to {offer.end_date}
              </p>

              <p
                style={{
                  ...styles.status,
                  color: offer.active ? "#8B4513" : "#D2691E",
                }}
              >
                {offer.active ? "Available Now" : "Expired"}
              </p>

              {offer.active && (
                <button
                  style={{
                    ...styles.claimButton,
                    backgroundColor: hoveredCard === offer.offer_id ? "#A0522D" : "#8B4513",
                    transform: hoveredCard === offer.offer_id ? "scale(1.05)" : "scale(1)",
                  }}
                  onClick={() => alert(`Claiming offer: ${offer.title}`)}
                >
                  Claim Deal
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px 20px",
    maxWidth: "1400px",
    margin: "0 auto",
    fontFamily: "'Georgia', serif",
    background: "linear-gradient(135deg, #F5F5DC, #DEB887)",
    minHeight: "100vh",
    color: "#333",
  },
  header: {
    textAlign: "center",
    fontSize: "3rem",
    fontWeight: "700",
    marginBottom: "10px",
    textTransform: "uppercase",
    letterSpacing: "2px",
    color: "#8B4513",
  },
  subHeader: {
    textAlign: "center",
    fontSize: "1.2rem",
    marginBottom: "40px",
    fontStyle: "italic",
    color: "#5D4E37",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "30px",
    margin: "0 auto",
  },
  card: {
    background: "#FFF8DC",
    borderRadius: "15px",
    overflow: "hidden",
    cursor: "pointer",
    position: "relative",
    border: "1px solid #DEB887",
  },
  content: {
    padding: "25px",
    position: "relative",
  },
  iconWrapper: {
    textAlign: "center",
    marginBottom: "15px",
  },
  icon: {
    fontSize: "2.5rem",
  },
  title: {
    textAlign: "center",
    fontSize: "1.5rem",
    marginBottom: "10px",
    color: "#8B4513",
  },
  description: {
    textAlign: "center",
    fontSize: "1rem",
    marginBottom: "20px",
    color: "#5D4E37",
  },
  discountBar: {
    height: "20px",
    backgroundColor: "#F5F5DC",
    borderRadius: "10px",
    position: "relative",
    marginBottom: "15px",
    border: "1px solid #DEB887",
  },
  discountText: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    fontSize: "0.8rem",
    fontWeight: "700",
    zIndex: 2,
    color: "#333",
  },
  progressBar: {
    height: "100%",
    borderRadius: "10px",
    transition: "0.5s",
  },
  validity: {
    textAlign: "center",
    fontSize: "0.9rem",
    marginBottom: "15px",
    color: "#5D4E37",
  },
  status: {
    textAlign: "center",
    fontSize: "1rem",
    marginBottom: "20px",
    fontWeight: "700",
  },
  claimButton: {
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    fontSize: "1rem",
    fontWeight: "700",
    cursor: "pointer",
    transition: "0.3s",
    color: "#FFF",
  },
  noData: {
    textAlign: "center",
    fontSize: "1.2rem",
    marginTop: "50px",
    color: "#8B4513",
  },
  loadingContainer: {
    height: "50vh",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    justifyContent: "center",
    alignItems: "center",
    color: "#8B4513",
  },
  spinner: {
    width: "50px",
    height: "50px",
    border: "5px solid #DEB887",
    borderTop: "5px solid #8B4513",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },
  errorContainer: {
    height: "50vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    fontSize: "1.2rem",
    color: "#D2691E",
    marginBottom: "15px",
  },
  retryButton: {
    padding: "10px 20px",
    background: "#8B4513",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    fontWeight: "700",
    color: "#FFF",
  },
};
