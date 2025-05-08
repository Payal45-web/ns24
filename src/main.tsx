import './index.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ProjectDetails from './components/ProjectDetail';
import App from './App';
import About from './components/About';
import Projects from './components/Projects';

// Placeholder components for routes that don't have components yet
const Agents = () => <div>Agents Page (Placeholder)</div>;
const Blogs = () => <div>Blogs Page (Placeholder)</div>;
const Contact = () => <div>Contact Page (Placeholder)</div>;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<Layout><App /></Layout>} />
        <Route path="/about" element={<Layout><About /></Layout>} />
        <Route path="/properties" element={<Layout><Projects /></Layout>} />
        <Route path="/agents" element={<Layout><Agents /></Layout>} />
        <Route path="/blogs" element={<Layout><Blogs /></Layout>} />
        <Route path="/contact" element={<Layout><Contact /></Layout>} />
        <Route path="/project/:id" element={<Layout><ProjectDetails /></Layout>} />
      </Routes>
    </Router>
  </React.StrictMode>
);