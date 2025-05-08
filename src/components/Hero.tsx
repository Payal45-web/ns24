import { useEffect } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  useEffect(() => {
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target') || '0');
      let count = 0;
      const speed = 50;
      const increment = target / 100;
      const updateCount = () => {
        count += increment;
        if (count < target) {
          stat.textContent = Math.ceil(count).toString();
          setTimeout(updateCount, speed);
        } else {
          stat.textContent = target.toString();
        }
      };
      updateCount();
    });
  }, []);

  const agents = [
    { name: 'Agent 1', image: 'https://randomuser.me/api/portraits/men/1.jpg' },
    { name: 'Agent 2', image: 'https://randomuser.me/api/portraits/women/2.jpg' },
    { name: 'Agent 3', image: 'https://randomuser.me/api/portraits/men/3.jpg' },
    { name: 'Agent 4', image: 'https://randomuser.me/api/portraits/women/4.jpg' },
  ];

  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="text-content">
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            FIND YOUR PERFECT HOME TODAY
          </motion.h1>
          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >
            We provide tailored real estate solutions, guiding you through every step with
            personalized experiences that meet your unique needs and aspirations.
          </motion.p>
          <motion.a
            href="#properties"
            className="hero-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Properties
            <span className="arrow-icon">
              <ArrowRight className="w-5 h-5" />
            </span>
          </motion.a>

          <div className="hero-stats">
            {[
              { value: 200, suffix: '+', label: 'Projects Complete' },
              { value: 70, suffix: '+', label: 'Happy Clients' },
              { value: 10, suffix: 'M+', label: 'Project Value' },
            ].map((stat, index) => (
              <div className="stat-item" key={index}>
                <h3 className="stat-number" data-target={stat.value}>0</h3>
                <p className="stat-label">{stat.suffix} {stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Agent Badge */}
      <motion.div
        className="agent-badge"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.3, delay: 1 }}
      >
        <div className="avatars">
          {agents.map((agent, i) => (
            <img
              key={i}
              src={agent.image}
              alt={agent.name}
              className="agent-avatar"
            />
          ))}
        </div>
        <div className="agent-info">
          <p className="agent-title">10+ Featured Agents</p>
          <div className="agent-rating">
            {[...Array(4)].map((_, i) => (
              <Star key={i} className="star" />
            ))}
            <Star className="star faded" />
            <span className="rating-value">4.8/5</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;