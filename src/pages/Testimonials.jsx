import React from 'react';
import { motion } from 'framer-motion';
import TestimonialCard from '../components/TestimonialCard';
import { testimonials } from '../data/dummyData';

const Testimonials = () => {
  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Client Testimonials
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Don't just take my word for it - here's what clients and colleagues have to say about working with me
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: '5+', label: 'Happy Clients' },
              { number: '4.8/5', label: 'Average Rating' },
              { number: '100%', label: 'Project Completion' },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-primary to-secondary rounded-xl p-8 text-center text-white shadow-xl"
              >
                <div className="text-4xl font-bold mb-2">{stat.number}</div>
                <p className="text-indigo-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl p-12 text-center"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Want to be my next success story?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Let's collaborate on your next project and create something amazing together!
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-primary text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl"
          >
            Start Your Project
          </a>
        </motion.section>
      </div>
    </div>
  );
};

export default Testimonials;
