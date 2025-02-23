import React, { useEffect, useState } from 'react';
import { CheckCircle } from 'lucide-react';

const About = () => {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true); // Trigger animation when in view
          }
        });
      },
      { threshold: 0.5 } // Trigger when 50% of the section is visible
    );

    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      observer.observe(aboutSection);
    }

    return () => {
      if (aboutSection) {
        observer.unobserve(aboutSection);
      }
    };
  }, []);

  return (
    <section
      id="about"
      className={`py-20 bg-white ${inView ? 'in-view' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6 about-heading">
              About NS 24
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              With years of experience in the construction industry, NS 24 has
              established itself as a leading provider of construction and design
              services. We combine expertise, innovation, and dedication to
              deliver exceptional results for every project.
            </p>
            <div className="space-y-4">
              <div className="flex items-center">
                <CheckCircle className="w-6 h-6 text-blue-900 mr-3 about-check-icon" />
                <span className="text-gray-700 about-check-text">
                  Expert Team of Professionals
                </span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-6 h-6 text-blue-900 mr-3 about-check-icon" />
                <span className="text-gray-700 about-check-text">
                  Quality Craftsmanship
                </span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-6 h-6 text-blue-900 mr-3 about-check-icon" />
                <span className="text-gray-700 about-check-text">
                  Timely Project Completion
                </span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-6 h-6 text-blue-900 mr-3 about-check-icon" />
                <span className="text-gray-700 about-check-text">
                  Customer Satisfaction Guaranteed
                </span>
              </div>
            </div>
          </div>
          <div className="relative h-96">
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
              alt="Construction site"
              className="absolute inset-0 w-full h-full object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
