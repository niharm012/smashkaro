import { motion } from "framer-motion";
import "./SummerCamp.css";
import heroImg from "../assets/hero-summercamp.jpg"; // 🔸 desktop hero image
import heroMobile from "../assets/hero-summercamp-mobile.jpg"; // 🔸 mobile hero
import kidsImg from "../assets/summercamp-kids.jpg"; // 🔸 kids training photo
import drillsImg from "../assets/summercamp-drills.jpg"; // 🔸 drills photo
import tshirtImg from "../assets/summercamp-tshirt.jpg"; // 🔸 free t-shirt image
import trophyImg from "../assets/trophy.jpg"; // 🔸 reused footer background

export default function SummerCamp() {
  return (
    <motion.section
      className="summercamp-page"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* === HERO === */}
      <div
        className="hero-banner"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="overlay">
          <h1>Summer Holiday Badminton Camp 2026</h1>
          <p>Smash, Rally, and Rise this Summer ☀️</p>
          <a
  href="https://wa.me/61435245552"
  target="_blank"
  rel="noopener noreferrer"
  className="btn-primary"
>
  REGISTER NOW
</a>

        </div>
      </div>

      {/* === INTRODUCTION === */}
      <div className="overview">
        <h2>SmashKaro Summer Camp 2026</h2>
        <p>
          Join SmashKaro’s annual <strong>Badminton Holiday Camp</strong> — a fun, skill-building
          program designed for kids and teens aged <strong>5 to 16</strong>. 
          Our camp helps players improve their footwork, consistency, and match play 
          while enjoying the thrill of friendly games and teamwork.
        </p>
        <p>
          With structured daily sessions, group coaching, and professional feedback,
          each participant gains confidence, focus, and friendship on and off the court.
        </p>
      </div>

      {/* === DETAILS SECTION === */}
      <div className="details-section">
        <div className="detail-card">
          <h3>📅 Dates</h3>
          <p><strong>8–20 January 2026</strong></p>
        </div>
        <div className="detail-card">
          <h3>📍 Venue</h3>
          <p>
            <strong>ABC Badminton Centre</strong><br />
            18 Flockhart St, Abbotsford VIC
          </p>
        </div>
        <div className="detail-card">
          <h3>👦 Ages</h3>
          <p>5 – 16 years old</p>
        </div>
        <div className="detail-card">
          <h3>💲 Early Bird Offer</h3>
          <p>$225 (Register before 25 Nov)</p>
        </div>
      </div>

      {/* === HIGHLIGHTS === */}
      <div className="highlights">
        <h2>Camp Highlights</h2>
        <div className="highlight-grid">
          <div>
            <h4>🎾 Professional Coaching</h4>
            <p>Led by qualified coaches with years of experience in youth development.</p>
          </div>
          <div>
            <h4>🔥 Skill Drills & Match Play</h4>
            <p>Develop footwork, agility, and shot precision through structured practice.</p>
          </div>
          <div>
            <h4>🎉 Holiday Fun & Friendship</h4>
            <p>Build confidence, make friends, and enjoy an engaging group environment.</p>
          </div>
          <div>
            <h4>👕 Free Custom Camp T-Shirt</h4>
            <p>All participants receive an exclusive <strong>SmashKaro 2026 Camp T-shirt!</strong></p>
          </div>
        </div>
      </div>

      {/* === PHOTO STRIP === */}
      <div className="photo-strip">
        <img src={kidsImg} alt="Kids Training" />
        <img src={drillsImg} alt="Skill Drills" />
        <img src={tshirtImg} alt="Camp T-shirt" />
      </div>

      {/* === MAP === */}
      <div id="register" className="location-section">
        <h2>Camp Location</h2>
        <div className="map-container">
          <iframe
            title="ABC Badminton Centre Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.678364942166!2d144.99557547572717!3d-37.80618993351409!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642cf0db2a4b9%3A0x4b19575c5c3514b9!2sAbbotsford%20Badminton%20Club!5e0!3m2!1sen!2sau!4v1695053707123!5m2!1sen!2sau"
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </div>

      {/* === CTA === */}
      <div className="cta-section" style={{ backgroundImage: `url(${trophyImg})` }}>
        <div className="cta-overlay">
          <h2>Limited Spots Available!</h2>
          <p>Scan the QR or contact us today to secure your place in SmashKaro Summer Camp 2026.</p>
          <div className="cta-buttons">
            <a href="https://wa.me/61435245552" target="_blank" rel="noopener noreferrer" className="btn-primary">
              WhatsApp Us
            </a>
            <a href="tel:+61435245552" className="btn-secondary">
              Call 0435 245 552
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
