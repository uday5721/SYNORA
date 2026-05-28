
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-content container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
        >
          <h4 className="hero-subtitle">The New Era of Luxury</h4>
          <h1 className="hero-title">SYNARO</h1>
          <p className="hero-description">
            Experience fashion that transcends boundaries. Redefining modern streetwear with cinematic elegance and unparalleled craftsmanship.
          </p>
          <div className="hero-actions">
            <button className="btn-primary">Explore Collection</button>
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      >
        <div className="mouse">
          <div className="wheel"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
