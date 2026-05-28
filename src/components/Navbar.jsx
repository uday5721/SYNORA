import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Menu } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      className={`navbar ${scrolled ? 'scrolled glass' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
    >
      <div className="navbar-container container">
        <div className="nav-brand">
          <a href="#">SYNARO</a>
        </div>
        
        <div className="nav-links">
          <a href="#collections">Collections</a>
          <a href="#about">About</a>
          <a href="#journal">Journal</a>
        </div>

        <div className="nav-actions">
          <button className="icon-btn">
            <ShoppingBag size={20} />
          </button>
          <button className="icon-btn mobile-menu">
            <Menu size={20} />
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
