import { motion } from 'framer-motion';

// Debugging: Log to confirm the Agents component is being rendered
console.log('Rendering Agents component from Agents.tsx');

const agents = [
  { name: 'John Doe', role: 'Senior Agent', image: 'https://randomuser.me/api/portraits/men/1.jpg' },
  { name: 'Jane Smith', role: 'Property Specialist', image: 'https://randomuser.me/api/portraits/women/2.jpg' },
  { name: 'Alex Brown', role: 'Real Estate Consultant', image: 'https://randomuser.me/api/portraits/men/3.jpg' },
];

const Agents = () => {
  return (
    <section id="agents" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl font-bold text-center text-gray-900 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Meet Our Agents
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {agents.map((agent, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-lg shadow-lg p-6 text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <motion.img
                src={agent.image}
                alt={agent.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                whileHover={{ scale: 1.1 }}
              />
              <h3 className="text-xl font-semibold">{agent.name}</h3>
              <p className="text-gray-600">{agent.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Agents;