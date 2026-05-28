
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h2>SYNARO</h2>
            <p>The New Era of Luxury.</p>
          </div>
          <div className="footer-links">
            <div className="link-group">
              <h4>Shop</h4>
              <a href="#">All Products</a>
              <a href="#">New Arrivals</a>
              <a href="#">Collections</a>
            </div>
            <div className="link-group">
              <h4>Support</h4>
              <a href="#">FAQ</a>
              <a href="#">Shipping</a>
              <a href="#">Returns</a>
            </div>
            <div className="link-group">
              <h4>Social</h4>
              <a href="#">Instagram</a>
              <a href="#">Twitter</a>
              <a href="#">Tiktok</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} SYNARO. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
