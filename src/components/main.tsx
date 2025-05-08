import './index.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import ProjectDetails from './ProjectDetail';
import App from './App';
import About from './About';
import Projects from './Projects';
import Agents from './Agents';

// Debugging: Log to confirm the Agents component being used
console.log('Imported Agents component:', Agents);

// Placeholder components for routes that don't have components yet
const Blogs = () => <div>Blogs Page (Placeholder)</div>;
const Contact = () => <div>Contact Page (Placeholder)</div>;

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element not found');
}

ReactDOM.createRoot(rootElement).render(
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