import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";

export default function App() {
  const [showPhotos, setShowPhotos] = useState(false);
  const [fullscreenPhoto, setFullscreenPhoto] = useState(null);

  return (
    <div className="app-container">
      {/* Floating Hearts Background */}
      <div className="hearts">
        {Array.from({ length: 20 }).map((_, i) => (
          <span 
            key={i} 
            style={{ 
              left: `${Math.random() * 100}%`, 
              animationDelay: `${Math.random() * 10}s`,
              fontSize: `${Math.random() * (30 - 15) + 15}px`
            }}
          >
            ❤️
          </span>
        ))}
      </div>

      <motion.div
        className="card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="title">Happy Birthday, Baby kooo 🎂</h1>

        <p className="letter">
          Dear Love,
          <br /><br />
          Happy birthday to the most beautiful person in my life.
          Thank you for being my happiness, my comfort, and my inspiration.
          I made this little page just for you and I hope it makes you smile
          the same way you always make me smile babyyy mwa!!
        </p>

        {/* Button below the letter */}
        <button
          className="photo-button"
          onClick={() => setShowPhotos(!showPhotos)}
        >
          {showPhotos ? "Hide Our Pictures 💕" : "View Our Pictures 📸"}
        </button>

        {/* Slideshow Section */}
        <AnimatePresence>
          {showPhotos && (
            <motion.div
              className="slideshow"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 250 }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Using direct src - make sure these files are in your 'public' folder */}
              <img src="images/pic1.jpg" alt="1" onClick={() => setFullscreenPhoto("images/pic1.jpg")} />
              <img src="images/pic2.jpg" alt="2" onClick={() => setFullscreenPhoto("images/pic2.jpg")} />
              <img src="images/pic3.jpg" alt="3" onClick={() => setFullscreenPhoto("images/pic3.jpg")} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Spotify Section */}
        <div className="spotify">
          <iframe
            src="https://open.spotify.com/embed/track/1udOOSbJnytCdgvbgYOF5s?utm_source=oembed" 
            width="100%"
            height="80"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          ></iframe>
        </div>

        <div className="footer-heart">❤️</div>
      </motion.div>

      {/* Fullscreen Overlay */}
      <AnimatePresence>
        {fullscreenPhoto && (
          <motion.div
            className="fullscreen-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreenPhoto(null)}
          >
            <motion.img
              src={fullscreenPhoto}
              alt="fullscreen"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}