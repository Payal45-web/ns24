import React from 'react';
import { Construction, PencilRuler } from 'lucide-react';

const services = [
  {
    title: 'Construction',
    items: [
      'Residential Building',
      'Commercial Building',
      'Water Tank',
      'Retaining Wall',
      'Trimix Flooring',
      'Compound Wall',
      'Paving Block',
      'All Fabrication',
      'Water Proofing',
      'Renovation',
      'Chainlink Fence',
    ],
    icon: Construction,
    gradient: 'from-blue-600 to-blue-900',
    image: '/dist/construction.jpg',  // Image for the Construction block
  },
  {
    title: 'Design',
    items: [
      'Residential Building',
      'Commercial Building',
      'Architectural Planning',
      'Retaining Wall',
      'Industrial Shed',
      'Water Tank',
      'Structural Audit',
      'Interior Design',
    ],
    icon: PencilRuler,
    gradient: 'from-blue-400 to-blue-700',
    image: '/dist/assets/design.jpg',  // Image for the Design block
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive construction and design solutions tailored to your needs
          </p>
        </div>

        {/* Services Cards */}
        <div className="grid md:grid-cols-2 gap-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-gray-200 hover:border-blue-500 transform transition-transform duration-500 hover:scale-105 hover:rotate-1 hover:shadow-2xl"
            >
              {/* Default Visible Image */}
              <div className="absolute inset-0 z-10 transform scale-90 group-hover:opacity-0 transition-all duration-500">
                <img
                  src={service.image} // Use the image for each block
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Card Content */}
              <div className="relative z-20 p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 group-hover:z-30">
                {/* Card Header with Icon */}
                <div className="flex items-center mb-6">
                  <service.icon className="w-10 h-10 text-gray-700 group-hover:text-black transition-colors duration-500 mr-4" />
                  <h3 className="text-3xl font-bold text-gray-900 group-hover:text-black transition-colors duration-500">
                    {service.title}
                  </h3>
                </div>

                {/* List of Items */}
                <ul className="space-y-4">
                  {service.items.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-center text-lg text-gray-700 group-hover:text-black transition-all duration-500"
                    >
                      <span className="w-3 h-3 bg-blue-500 rounded-full mr-3 group-hover:scale-125 group-hover:shadow-md transition-transform duration-500"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
