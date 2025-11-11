import React from 'react';
import { motion } from 'framer-motion';
import SkillTag from '../components/SkillTag';
import { skills } from '../data/dummyData';

const Skills = () => {
  // Group skills by category
  const skillCategories = {
    'Frontend': [
      { name: 'React.js', icon: '⚛️', level: 90 },
      { name: 'HTML5', icon: '<h/>', level: 90 },
      { name: 'CSS3', icon: '©️', level: 90 },
      { name: 'JavaScript', icon: '🟨', level: 85 },
      { name: 'TypeScript', icon: '🔷', level: 70 },
      { name: 'Tailwind CSS', icon: '🎨', level: 88 },
      { name: 'Next.js', icon: '▲', level: 78 },
      { name: 'Responsive Design', icon: '📱', level: 92 },
    ],
    'Backend': [
      { name: 'Java', icon: '🅙', level: 80 },
      { name: 'SQL', icon: '💾🐬', level: 80 },
      { name: 'MySQL', icon: '🐬', level: 80 },
      { name: 'Node.js', icon: '🟢', level: 80 },
      { name: 'Express', icon: '🚂', level: 75 },
      { name: 'REST APIs', icon: '🔌', level: 82 },
      { name: 'MongoDB', icon: '🍃', level: 75 },
    ],
    'Tools & Others': [
      { name: 'Git', icon: '📦', level: 85 },
      { name: 'VS Code', icon: '💻', level: 90 },
      { name: 'Figma', icon: '🎨', level: 65 },
      { name: 'Postman', icon: '📮', level: 80 },
    ],
  };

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
            Skills & Technologies
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A comprehensive overview of my technical expertise and the tools I use to build amazing projects
          </p>
        </motion.div>

        {/* Skills by Category */}
        {Object.entries(skillCategories).map(([category, categorySkills], categoryIndex) => (
          <motion.section
            key={category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center md:text-left">
              {category}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {categorySkills.map((skill, index) => (
                <SkillTag key={index} skill={skill} index={index} />
              ))}
            </div>
          </motion.section>
        ))}

        {/* Additional Info Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl shadow-2xl p-8 md:p-12 text-white">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">15+</div>
                <p className="text-indigo-100">Technologies Mastered</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">30+</div>
                <p className="text-indigo-100">Projects Completed</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">100%</div>
                <p className="text-indigo-100">Client Satisfaction</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Learning Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 bg-white rounded-2xl shadow-xl p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Currently Learning
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {['Docker', 'GraphQL', 'AWS', 'React Native', 'Three.js'].map((tech, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="px-4 py-2 bg-gradient-to-r from-indigo-50 to-emerald-50 text-gray-700 rounded-full font-medium border-2 border-primary"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Skills;
