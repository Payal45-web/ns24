import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Navbar.css';

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="container">
        <div className="logo">
          <img src="/assets/logo.png" alt="NS24" />
          <span className="logo-text">NS24</span>
        </div>
        
        <div className="nav-links">
          <Link to="/" className="active">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/properties">Properties</Link>
          <Link to="/agents">Agents</Link>
          <Link to="/blogs">Blogs</Link>
        </div>
        
        <Link to="/contact" className="contact-button">
          <span className="status-dot"></span>
          Contact Us Now
          <ArrowRight size={16} />
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;