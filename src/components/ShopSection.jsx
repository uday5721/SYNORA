
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './ShopSection.css';

const products = [
  {
    id: 1,
    name: 'Obsidian Trench Coat',
    price: '$850',
    image: '/jacket.png',
  },
  {
    id: 2,
    name: 'Signature Minimalist Tee',
    price: '$220',
    image: '/tshirt.png',
  }
];

const ShopSection = () => {
  return (
    <section className="shop-section" id="collections">
      <div className="container">
        <div className="shop-header">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Latest Arrivals
          </motion.h2>
          <a href="#" className="view-all">
            View All <ArrowRight size={16} />
          </a>
        </div>

        <div className="product-grid">
          {products.map((product, index) => (
            <motion.div 
              className="product-card" 
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <div className="product-image-container">
                <img src={product.image} alt={product.name} className="product-image" />
                <div className="product-overlay">
                  <button className="btn-primary">Quick View</button>
                </div>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopSection;
