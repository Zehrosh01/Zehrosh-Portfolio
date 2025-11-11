import React from 'react';
import { motion } from 'framer-motion';
import { FiBook, FiCode, FiHeart, FiTarget } from 'react-icons/fi';

const About = () => {
  const timeline = [
    {
      year: '2025-Present',
      title: 'Freelance Developer',
      description: 'Building custom web solutions for clients worldwide, specializing in React and modern frontend technologies.',
    },
    {
      year: '2024-2025',
      title: 'Graduate Student',
      description: 'Pursuing advanced studies in Computer Science while working on personal and freelance projects.',
    },
    {
      year: '2019-2023',
      title: 'Bachelor\'s Degree',
      description: 'Completed undergraduate degree in Computer Science with focus on web development and software engineering.',
    },
    {
      year: '2019',
      title: 'Started Coding Journey',
      description: 'Began learning programming and web development, falling in love with creating digital experiences.',
    },
  ];

  const values = [
    {
      icon: <FiCode className="text-3xl" />,
      title: 'Quality First',
      description: 'I believe in writing clean, maintainable code that stands the test of time.',
    },
    {
      icon: <FiHeart className="text-3xl" />,
      title: 'User-Centric',
      description: 'Every project starts with understanding user needs and creating delightful experiences.',
    },
    {
      icon: <FiTarget className="text-3xl" />,
      title: 'Continuous Learning',
      description: 'Technology evolves rapidly, and I\'m committed to staying current and growing my skills.',
    },
    {
      icon: <FiBook className="text-3xl" />,
      title: 'Knowledge Sharing',
      description: 'I enjoy contributing to the developer community through open source and mentorship.',
    },
  ];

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
            About Me
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Get to know the person behind the code
          </p>
        </motion.div>

        {/* Bio Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image Placeholder */}
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary to-secondary shadow-2xl flex items-center justify-center text-white">
                <div className="text-center">
                  <div className="text-8xl mb-4">👨‍💻</div>
                  <p className="text-xl font-semibold">Zehrosh Ahmed</p>
                </div>
              </div>
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-secondary opacity-20 rounded-full blur-xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary opacity-20 rounded-full blur-xl" />
            </div>

            {/* Bio Text */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Hello! I'm a passionate developer
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  I'm a <strong className="text-gray-900">graduate student</strong> and{' '}
                  <strong className="text-gray-900">freelance frontend developer</strong> with a
                  passion for creating beautiful, functional web experiences. My journey in web
                  development started with curiosity and has evolved into a career I truly love.
                </p>
                <p>
                  I specialize in building <strong className="text-gray-900">responsive</strong>,{' '}
                  <strong className="text-gray-900">accessible</strong>, and{' '}
                  <strong className="text-gray-900">user-friendly</strong> web applications using
                  modern technologies like React, Tailwind CSS, and Node.js. I believe that great
                  design and clean code go hand in hand.
                </p>
                <p>
                  When I'm not coding, you'll find me exploring new technologies, contributing to
                  open source projects, or sharing knowledge with the developer community. I'm
                  always excited to take on new challenges and collaborate on innovative projects.
                </p>
                <p>
                  Currently, I'm focused on expanding my expertise in full-stack development and
                  planning to launch my own startup in the near future.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Timeline Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            My Journey
          </h2>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary to-secondary hidden md:block" />

            {/* Timeline Items */}
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`flex flex-col md:flex-row items-center ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content */}
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                      <span className="inline-block px-3 py-1 bg-primary text-white text-sm rounded-full mb-3">
                        {item.year}
                      </span>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>

                  {/* Center Dot */}
                  <div className="w-full md:w-2/12 flex justify-center my-4 md:my-0">
                    <div className="w-4 h-4 bg-primary rounded-full ring-4 ring-indigo-100" />
                  </div>

                  {/* Spacer */}
                  <div className="hidden md:block w-5/12" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Values Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            My Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow"
              >
                <div className="inline-block p-4 bg-indigo-50 rounded-full text-primary mb-4">
                  {value.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default About;
