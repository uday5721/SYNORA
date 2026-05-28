import { Suspense } from 'react';
import Scene from './components/Scene';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ShopSection from './components/ShopSection';
import Footer from './components/Footer';

function App() {
  return (
    <>
      {/* 3D Background */}
      <div className="canvas-container">
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </div>

      {/* Main UI Overlay */}
      <div className="overlay">
        <Navbar />
        <main>
          <Hero />
          <ShopSection />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
