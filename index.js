import React, { useEffect, useState, useRef } from 'react';

const FloatingCircle = ({ text, top, left, right, delay }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    setIsVisible(true);
    let time = 0;
    let animationId;
    
    const animate = () => {
      time += 0.008;
      const x = Math.sin(time) * 25;
      const y = Math.cos(time * 0.8) * 25;
      setPosition({ x, y });
      animationId = requestAnimationFrame(animate);
    };
    
    const timeoutId = setTimeout(() => {
      animate();
    }, delay);
    
    return () => {
      clearTimeout(timeoutId);
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [delay]);
  
  return (
    <div 
      className="absolute rounded-full shadow-2xl backdrop-blur-sm"
      style={{
        top,
        left,
        right,
        backgroundColor: '#FFFFFF',
        transform: `translate(${position.x}px, ${position.y}px)`,
        transition: 'transform 0.5s ease-out',
        width: '180px',
        height: '180px',
        display: isVisible ? 'flex' : 'none',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 20px 60px rgba(255, 255, 255, 0.2)',
        padding: '24px',
        zIndex: 5
      }}
    >
      <p style={{ 
        fontSize: '13px', 
        fontWeight: '500', 
        color: '#b0b0b0',
        textAlign: 'center',
        lineHeight: '1.4'
      }}>
        {text}
      </p>
    </div>
  );
};

const AuroraBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div 
        className="absolute w-[800px] h-[800px] rounded-full opacity-30 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(67, 67, 67, 0.4) 0%, transparent 70%)',
          top: '-200px',
          left: '-200px',
          animation: 'aurora1 20s ease-in-out infinite alternate'
        }}
      />
      <div 
        className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(67, 67, 67, 0.3) 0%, transparent 70%)',
          top: '30%',
          right: '-100px',
          animation: 'aurora2 25s ease-in-out infinite alternate'
        }}
      />
      <div 
        className="absolute w-[700px] h-[700px] rounded-full opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(67, 67, 67, 0.35) 0%, transparent 70%)',
          bottom: '-150px',
          left: '20%',
          animation: 'aurora3 30s ease-in-out infinite alternate'
        }}
      />
      <style>{`
        @keyframes aurora1 {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(50px, 100px) scale(1.1); }
          100% { transform: translate(100px, 50px) scale(1); }
        }
        @keyframes aurora2 {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-80px, 50px) scale(1.15); }
          100% { transform: translate(-40px, -50px) scale(1); }
        }
        @keyframes aurora3 {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-50px, -80px) scale(1.2); }
          100% { transform: translate(50px, -30px) scale(1); }
        }
      `}</style>
    </div>
  );
};

export default function SwiftPortWebsite() {
  const [visibleSections, setVisibleSections] = useState({});
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const observerRef = useRef(null);
  
  useEffect(() => {
    // Load fonts
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Outfit:wght@400;500;600;700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    
    // Intersection Observer for scroll animations
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setVisibleSections(prev => ({ 
            ...prev, 
            [entry.target.id]: entry.isIntersecting 
          }));
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -100px 0px' }
    );
    
    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => {
      if (observerRef.current) {
        observerRef.current.observe(section);
      }
    });
    
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);
  
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };
  
  const circles = [
    { text: "Real-time tracking with live ETAs that update based on traffic", top: "15%", left: "65%", delay: 0, duration: 8000 },
    { text: "Smart route optimization reduces fuel costs", top: "25%", right: "8%", delay: 800, duration: 9000 },
    { text: "Same-day and next-day delivery across major cities", top: "50%", right: "5%", delay: 1600, duration: 7500 },
    { text: "Multi-platform integrations with your store", top: "70%", right: "12%", delay: 2400, duration: 8500 },
    { text: "End-to-end delivery from warehouse to doorstep", top: "20%", left: "8%", delay: 3200, duration: 9500 },
    { text: "Automated shipment creation and label printing", top: "60%", left: "5%", delay: 4000, duration: 8200 },
    { text: "One dashboard to track orders and dispatch drivers", top: "80%", left: "60%", delay: 4800, duration: 7800 }
  ];

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ 
      fontFamily: "'DM Sans', sans-serif",
      backgroundColor: '#080808',
      color: '#FFFFFF'
    }}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50" style={{
        backgroundColor: 'rgba(8, 8, 8, 0.8)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(67, 67, 67, 0.3)'
      }}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold" style={{ 
              fontFamily: "'Outfit', sans-serif",
              color: '#FFFFFF'
            }}>
              SwiftPort
            </h1>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => scrollToSection('home')} 
                style={{ color: '#FFFFFF' }}
                className="hover:opacity-70 transition-opacity"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('about')} 
                style={{ color: '#FFFFFF' }}
                className="hover:opacity-70 transition-opacity"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('features')} 
                style={{ color: '#FFFFFF' }}
                className="hover:opacity-70 transition-opacity"
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection('cta')} 
                className="px-6 py-2 rounded-full transition-all hover:opacity-80 hover:scale-105"
                style={{ 
                  backgroundColor: '#434343',
                  color: '#FFFFFF',
                  boxShadow: '0 4px 15px rgba(67, 67, 67, 0.4)'
                }}
              >
                Get Started
              </button>
            </div>
            
            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden"
              style={{ color: '#FFFFFF' }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
          
          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-4">
              <button 
                onClick={() => scrollToSection('home')} 
                className="block hover:opacity-70 transition-opacity"
                style={{ color: '#FFFFFF' }}
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('about')} 
                className="block hover:opacity-70 transition-opacity"
                style={{ color: '#FFFFFF' }}
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('features')} 
                className="block hover:opacity-70 transition-opacity"
                style={{ color: '#FFFFFF' }}
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection('cta')} 
                className="block px-6 py-2 rounded-full text-left"
                style={{ 
                  backgroundColor: '#434343',
                  color: '#FFFFFF'
                }}
              >
                Get Started
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        <AuroraBackground />
        
        {/* Floating Circles */}
        <div className="absolute inset-0 hidden xl:block pointer-events-none overflow-hidden">
          {circles.map((circle, index) => (
            <FloatingCircle 
              key={index}
              text={circle.text}
              top={circle.top}
              left={circle.left}
              right={circle.right}
              delay={circle.delay}
              duration={circle.duration}
            />
          ))}
        </div>
        
        {/* Main Content */}
        <div className="max-w-2xl z-20 relative">
          <div className={`transition-all duration-1000 ease-out ${visibleSections['home'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight" style={{ 
              fontFamily: "'Outfit', sans-serif",
              color: '#FFFFFF',
              textShadow: '0 0 40px rgba(255, 255, 255, 0.1)'
            }}>
              Scale your delivery operations without hiring more riders
            </h1>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed" style={{ 
              color: '#FFFFFF',
              opacity: 0.9
            }}>
              One dashboard to track orders, dispatch drivers, and keep customers informed.
            </p>
            <button 
              onClick={() => scrollToSection('cta')}
              className="px-8 py-4 rounded-full font-semibold text-lg transition-all hover:opacity-80 hover:scale-105"
              style={{ 
                backgroundColor: '#434343',
                color: '#FFFFFF',
                boxShadow: '0 8px 30px rgba(67, 67, 67, 0.5)'
              }}
            >
              Get started for free
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative px-6 py-32 max-w-6xl mx-auto">
        <AuroraBackground />
        <div className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ease-out ${visibleSections['about'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div>
            <h2 className="text-4xl font-bold mb-6" style={{ 
              fontFamily: "'Outfit', sans-serif",
              color: '#FFFFFF'
            }}>
              Move goods smarter, faster, and without friction
            </h2>
            <p className="text-lg leading-relaxed" style={{ 
              color: '#FFFFFF',
              opacity: 0.9
            }}>
              SwiftPort Logistics is a modern delivery and fulfillment network built to help businesses ship products across cities with speed and transparency. We combine real-time tracking, optimized routes, and intelligent dispatching to reduce delivery costs and improve customer experience.
            </p>
          </div>
          <div className="p-8 rounded-3xl backdrop-blur-sm" style={{ 
            backgroundColor: 'rgba(67, 67, 67, 0.3)',
            border: '1px solid rgba(67, 67, 67, 0.5)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
          }}>
            <h3 className="text-2xl font-bold mb-4" style={{ 
              fontFamily: "'Outfit', sans-serif",
              color: '#FFFFFF'
            }}>
              We help businesses
            </h3>
            <ul className="space-y-3" style={{ color: '#FFFFFF' }}>
              <li className="flex items-start">
                <span className="mr-2">→</span>
                <span>Deliver faster</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">→</span>
                <span>Manage less</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">→</span>
                <span>Scale efficiently</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative px-6 py-32" style={{ backgroundColor: '#080808' }}>
        <AuroraBackground />
        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className={`text-4xl font-bold mb-16 text-center transition-all duration-1000 ease-out ${visibleSections['features'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ 
            fontFamily: "'Outfit', sans-serif",
            color: '#FFFFFF'
          }}>
            What we do
          </h2>
          
          <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1000 ease-out delay-200 ${visibleSections['features'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {[
              { title: "End-to-End Delivery", text: "From warehouse pick-up to doorstep delivery, SwiftPort handles the entire journey. No third-party complications, no lost parcels, no guessing." },
              { title: "Real-Time Tracking", text: "Track shipments live, receive status notifications, and see delivery ETAs that actually update based on traffic, not hope." },
              { title: "Smart Routes", text: "Our system analyzes routes, distance, road conditions, and delivery clusters to reduce fuel cost and speed up fulfillment." },
              { title: "Same-Day Delivery", text: "With dispatch centers across major cities, merchants can offer same-day response without increasing overhead." },
              { title: "Multi-Platform", text: "Connect SwiftPort to your website, POS, or eCommerce store. Automate shipment creation and delivery updates." },
              { title: "Cost Efficient", text: "Reduce operational costs with optimized routing and automated dispatching. Scale without adding headcount." }
            ].map((feature, index) => (
              <div 
                key={index}
                className="p-8 rounded-2xl transition-all hover:scale-105 backdrop-blur-sm"
                style={{ 
                  backgroundColor: 'rgba(8, 8, 8, 0.5)',
                  border: '1px solid rgba(67, 67, 67, 0.5)',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
                }}
              >
                <h3 className="text-2xl font-bold mb-4" style={{ 
                  fontFamily: "'Outfit', sans-serif",
                  color: '#FFFFFF'
                }}>
                  {feature.title}
                </h3>
                <p style={{ 
                  color: '#FFFFFF',
                  opacity: 0.9
                }}>
                  {feature.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="relative px-6 py-32 text-center">
        <AuroraBackground />
        <div className={`max-w-3xl mx-auto relative z-10 transition-all duration-1000 ease-out ${visibleSections['cta'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-5xl font-bold mb-6" style={{ 
            fontFamily: "'Outfit', sans-serif",
            color: '#FFFFFF',
            textShadow: '0 0 40px rgba(255, 255, 255, 0.1)'
          }}>
            Ready to transform your delivery operations?
          </h2>
          <p className="text-xl mb-10" style={{ 
            color: '#FFFFFF',
            opacity: 0.9
          }}>
            Join businesses already shipping smarter with SwiftPort
          </p>
          <button className="px-10 py-5 rounded-full font-semibold text-lg transition-all hover:opacity-80 hover:scale-105" style={{ 
            backgroundColor: '#434343',
            color: '#FFFFFF',
            boxShadow: '0 8px 30px rgba(67, 67, 67, 0.5)'
          }}>
            Start shipping today
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12" style={{ borderTop: '1px solid rgba(67, 67, 67, 0.3)' }}>
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-2xl font-bold mb-2" style={{ 
            fontFamily: "'Outfit', sans-serif",
            color: '#FFFFFF'
          }}>
            SwiftPort Logistics
          </p>
          <p style={{ 
            color: '#FFFFFF',
            opacity: 0.8
          }}>
            Move goods smarter, faster, and without friction.
          </p>
        </div>
      </footer>
    </div>
  );
}