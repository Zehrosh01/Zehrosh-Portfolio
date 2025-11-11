import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiCode, 
  FiLayout, 
  FiSmartphone, 
  FiShoppingCart, 
  FiZap, 
  FiCheck,
  FiArrowRight,
  FiTool,
  FiGlobe,
  FiDatabase
} from 'react-icons/fi';
import Button from '../components/Button';

const Services = () => {
  const services = [
    {
      icon: <FiLayout className="text-4xl" />,
      title: 'Web Development',
      description: 'Custom, responsive websites built with modern technologies like React, Tailwind CSS, and Node.js.',
      features: [
        'Responsive Design',
        'SEO Optimization',
        'Fast Loading Speed',
        'Cross-browser Compatible'
      ],
      iconColor: 'text-primary dark:text-neon-blue'
    },
    {
      icon: <FiSmartphone className="text-4xl" />,
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive user interfaces that provide excellent user experiences across all devices.',
      features: [
        'Modern Design',
        'User-Centered Approach',
        'Wireframing & Prototyping',
        'Accessibility Standards'
      ],
      iconColor: 'text-purple-600 dark:text-neon-purple'
    },
    {
      icon: <FiShoppingCart className="text-4xl" />,
      title: 'E-Commerce Solutions',
      description: 'Full-featured online stores with payment integration, inventory management, and admin dashboards.',
      features: [
        'Payment Gateway Integration',
        'Product Management',
        'Shopping Cart',
        'Order Tracking'
      ],
      iconColor: 'text-secondary dark:text-neon-green'
    },
    {
      icon: <FiCode className="text-4xl" />,
      title: 'Full-Stack Development',
      description: 'End-to-end application development with both frontend and backend expertise.',
      features: [
        'RESTful APIs',
        'Database Design',
        'Authentication & Security',
        'Cloud Deployment'
      ],
      iconColor: 'text-blue-600 dark:text-neon-cyan'
    },
    {
      icon: <FiTool className="text-4xl" />,
      title: 'Website Maintenance',
      description: 'Ongoing support, updates, and improvements to keep your website running smoothly.',
      features: [
        'Bug Fixes',
        'Security Updates',
        'Performance Optimization',
        'Content Updates'
      ],
      iconColor: 'text-amber-500 dark:text-yellow-400'
    },
    {
      icon: <FiGlobe className="text-4xl" />,
      title: 'API Integration',
      description: 'Connect your application with third-party services and APIs for enhanced functionality.',
      features: [
        'Third-party APIs',
        'Custom API Development',
        'Data Synchronization',
        'Real-time Updates'
      ],
      iconColor: 'text-pink-600 dark:text-neon-pink'
    },
  ];

  const pricingPlans = [
    {
      name: 'Starter',
      price: '₹15,000',
      duration: 'per project',
      description: 'Perfect for small projects and landing pages',
      features: [
        'Responsive Design',
        'Up to 5 Pages',
        'Basic SEO',
        'Contact Form',
        '1 Month Support',
        'Source Code'
      ],
      popular: false
    },
    {
      name: 'Professional',
      price: '₹35,000',
      duration: 'per project',
      description: 'Ideal for business websites and portfolios',
      features: [
        'Everything in Starter',
        'Up to 15 Pages',
        'Advanced SEO',
        'CMS Integration',
        'API Integration',
        'Analytics Setup',
        '3 Months Support',
        'Priority Support'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      duration: 'contact for quote',
      description: 'For complex applications and e-commerce',
      features: [
        'Everything in Professional',
        'Unlimited Pages',
        'E-Commerce Features',
        'Custom Backend',
        'Database Design',
        'Payment Gateway',
        '6 Months Support',
        'Dedicated Support',
        'Training Sessions'
      ],
      popular: false
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description: 'We discuss your requirements, goals, and vision for the project.'
    },
    {
      step: '02',
      title: 'Design & Prototype',
      description: 'Create wireframes and mockups for your approval before development.'
    },
    {
      step: '03',
      title: 'Development',
      description: 'Build your website using modern technologies and best practices.'
    },
    {
      step: '04',
      title: 'Testing & Launch',
      description: 'Thorough testing followed by deployment and go-live support.'
    }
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
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-dark-text mb-4">
            Services I Offer
          </h1>
          <p className="text-lg text-gray-600 dark:text-dark-text-secondary max-w-3xl mx-auto">
            From concept to deployment, I provide comprehensive web development solutions tailored to your needs
          </p>
        </motion.div>

        {/* Services Grid */}
        <section className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-dark-card rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 group"
              >
                {/* Icon with rounded background */}
                <div className="mb-6">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-dark-hover group-hover:scale-110 transition-transform ${service.iconColor}`}>
                    {service.icon}
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 dark:text-dark-text mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-dark-text-secondary mb-6">
                  {service.description}
                </p>

                {/* Features List */}
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700 dark:text-dark-text-secondary">
                      <FiCheck className="text-secondary dark:text-neon-green mr-2 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-dark-text mb-4">
              Transparent Pricing
            </h2>
            <p className="text-lg text-gray-600 dark:text-dark-text-secondary">
              Choose a plan that fits your project needs and budget
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative bg-white dark:bg-dark-card rounded-2xl shadow-lg p-8 transition-all duration-300 ${
                  plan.popular 
                    ? 'border-2 border-primary dark:border-neon-blue transform scale-105' 
                    : 'border-2 border-transparent hover:border-primary dark:hover:border-neon-blue hover:scale-105'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-primary to-secondary dark:from-neon-blue dark:to-neon-purple text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-dark-text mb-2">
                    {plan.name}
                  </h3>
                  <div className="mb-2">
                    <span className="text-4xl font-bold text-primary dark:text-neon-blue">
                      {plan.price}
                    </span>
                    <span className="text-gray-600 dark:text-dark-text-secondary ml-2">
                      {plan.duration}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-dark-text-secondary">
                    {plan.description}
                  </p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-gray-700 dark:text-dark-text-secondary">
                      <FiCheck className="text-secondary dark:text-neon-green mr-2 mt-1 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link to="/contact">
                  <Button 
                    variant={plan.popular ? 'primary' : 'outline'} 
                    className="w-full"
                  >
                    Get Started <FiArrowRight className="inline ml-2" />
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Process Section */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-dark-text mb-4">
              My Process
            </h2>
            <p className="text-lg text-gray-600 dark:text-dark-text-secondary">
              A streamlined approach to bring your vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-white dark:bg-dark-card rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="text-5xl font-bold text-primary dark:text-neon-blue opacity-20 mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-dark-text mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-dark-text-secondary text-sm">
                    {item.description}
                  </p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <FiArrowRight className="text-2xl text-gray-300 dark:text-dark-border" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary to-secondary dark:from-neon-blue dark:to-neon-purple rounded-2xl shadow-2xl p-12 text-center text-white"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Let's discuss your requirements and bring your ideas to life
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button variant="outline" className="bg-white text-primary hover:bg-gray-100 dark:text-neon-blue border-white">
                Get Free Quote <FiArrowRight className="inline ml-2" />
              </Button>
            </Link>
            <Link to="/projects">
              <Button variant="outline" className="border-white text-white hover:bg-white/10">
                View My Work
              </Button>
            </Link>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Services;








// import React from 'react';
// import { Link } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import { 
//   FiCode, 
//   FiLayout, 
//   FiSmartphone, 
//   FiShoppingCart, 
//   FiZap, 
//   FiCheck,
//   FiArrowRight,
//   FiTool,
//   FiGlobe,
//   FiDatabase
// } from 'react-icons/fi';
// import Button from '../components/Button';

// const services = [
//   {
//     icon: <FiLayout className="text-4xl" />,
//     title: 'Web Development',
//     description: 'Custom, responsive websites built with modern technologies like React, Tailwind CSS, and Node.js.',
//     features: [
//       'Responsive Design',
//       'SEO Optimization',
//       'Fast Loading Speed',
//       'Cross-browser Compatible'
//     ],
//     iconColor: 'text-primary dark:text-neon-blue' // Individual color per service
//   },
//   {
//     icon: <FiSmartphone className="text-4xl" />,
//     title: 'UI/UX Design',
//     description: 'Beautiful, intuitive user interfaces that provide excellent user experiences across all devices.',
//     features: [
//       'Modern Design',
//       'User-Centered Approach',
//       'Wireframing & Prototyping',
//       'Accessibility Standards'
//     ],
//     iconColor: 'text-purple-600 dark:text-neon-purple'
//   },
//   {
//     icon: <FiShoppingCart className="text-4xl" />,
//     title: 'E-Commerce Solutions',
//     description: 'Full-featured online stores with payment integration, inventory management, and admin dashboards.',
//     features: [
//       'Payment Gateway Integration',
//       'Product Management',
//       'Shopping Cart',
//       'Order Tracking'
//     ],
//     iconColor: 'text-secondary dark:text-neon-green'
//   },
//   {
//     icon: <FiCode className="text-4xl" />,
//     title: 'Full-Stack Development',
//     description: 'End-to-end application development with both frontend and backend expertise.',
//     features: [
//       'RESTful APIs',
//       'Database Design',
//       'Authentication & Security',
//       'Cloud Deployment'
//     ],
//     iconColor: 'text-blue-600 dark:text-neon-cyan'
//   },
//   {
//     icon: <FiTool className="text-4xl" />,
//     title: 'Website Maintenance',
//     description: 'Ongoing support, updates, and improvements to keep your website running smoothly.',
//     features: [
//       'Bug Fixes',
//       'Security Updates',
//       'Performance Optimization',
//       'Content Updates'
//     ],
//     iconColor: 'text-amber-500 dark:text-yellow-400'
//   },
//   {
//     icon: <FiGlobe className="text-4xl" />,
//     title: 'API Integration',
//     description: 'Connect your application with third-party services and APIs for enhanced functionality.',
//     features: [
//       'Third-party APIs',
//       'Custom API Development',
//       'Data Synchronization',
//       'Real-time Updates'
//     ],
//     iconColor: 'text-pink-600 dark:text-neon-pink'
//   },
// ];


//   const pricingPlans = [
//     {
//       name: 'Starter',
//       price: '₹15,000',
//       duration: 'per project',
//       description: 'Perfect for small projects and landing pages',
//       features: [
//         'Responsive Design',
//         'Up to 5 Pages',
//         'Basic SEO',
//         'Contact Form',
//         '1 Month Support',
//         'Source Code'
//       ],
//       popular: false
//     },
//     {
//       name: 'Professional',
//       price: '₹35,000',
//       duration: 'per project',
//       description: 'Ideal for business websites and portfolios',
//       features: [
//         'Everything in Starter',
//         'Up to 15 Pages',
//         'Advanced SEO',
//         'CMS Integration',
//         'API Integration',
//         'Analytics Setup',
//         '3 Months Support',
//         'Priority Support'
//       ],
//       popular: true
//     },
//     {
//       name: 'Enterprise',
//       price: 'Custom',
//       duration: 'contact for quote',
//       description: 'For complex applications and e-commerce',
//       features: [
//         'Everything in Professional',
//         'Unlimited Pages',
//         'E-Commerce Features',
//         'Custom Backend',
//         'Database Design',
//         'Payment Gateway',
//         '6 Months Support',
//         'Dedicated Support',
//         'Training Sessions'
//       ],
//       popular: false
//     }
//   ];

//   const process = [
//     {
//       step: '01',
//       title: 'Discovery & Planning',
//       description: 'We discuss your requirements, goals, and vision for the project.'
//     },
//     {
//       step: '02',
//       title: 'Design & Prototype',
//       description: 'Create wireframes and mockups for your approval before development.'
//     },
//     {
//       step: '03',
//       title: 'Development',
//       description: 'Build your website using modern technologies and best practices.'
//     },
//     {
//       step: '04',
//       title: 'Testing & Launch',
//       description: 'Thorough testing followed by deployment and go-live support.'
//     }
//   ];

//   return (
//     <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-16"
//         >
//           <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-dark-text mb-4">
//             Services I Offer
//           </h1>
//           <p className="text-lg text-gray-600 dark:text-dark-text-secondary max-w-3xl mx-auto">
//             From concept to deployment, I provide comprehensive web development solutions tailored to your needs
//           </p>
//         </motion.div>

//         {/* Services Grid */}
//         <section className="mb-20">
// <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//   {services.map((service, index) => (
//     <motion.div
//       key={index}
//       initial={{ opacity: 0, y: 30 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5, delay: index * 0.1 }}
//       viewport={{ once: true }}
//       className="bg-white dark:bg-dark-card rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 group"
//     >

//       {/* Icon with colored rounded background */}
//       <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 group-hover:scale-110 transition-transform`}>
//         <div className={`w-full h-full flex items-center justify-center rounded-2xl bg-primary/10 dark:bg-neon-blue/10 ${service.iconColor}`}>
//           {service.icon}
//         </div>
//       </div>


//       <h3 className="text-2xl font-bold text-gray-900 dark:text-dark-text mb-3">
//         {service.title}
//       </h3>
//       <p className="text-gray-600 dark:text-dark-text-secondary mb-6">
//         {service.description}
//       </p>

//       {/* Features List */}
//       <ul className="space-y-2">
//         {service.features.map((feature, idx) => (
//           <li key={idx} className="flex items-center text-gray-700 dark:text-dark-text-secondary">
//             <FiCheck className="text-secondary dark:text-neon-green mr-2 flex-shrink-0" />
//             <span className="text-sm">{feature}</span>
//           </li>
//         ))}
//       </ul>
//     </motion.div>
//   ))}
// </div>

//         </section>

//         {/* Pricing Section */}
//         <section className="mb-20">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//             className="text-center mb-12"
//           >
//             <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-dark-text mb-4">
//               Transparent Pricing
//             </h2>
//             <p className="text-lg text-gray-600 dark:text-dark-text-secondary">
//               Choose a plan that fits your project needs and budget
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {pricingPlans.map((plan, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5, delay: index * 0.1 }}
//                 viewport={{ once: true }}
//                 className={`relative bg-white dark:bg-dark-card rounded-2xl shadow-lg p-8 ${
//                   plan.popular 
//                     ? 'border-2 border-primary dark:border-neon-blue transform scale-105' 
//                     : ''
//                 }`}
//               >
//                 {plan.popular && (
//                   <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
//                     <span className="bg-gradient-to-r from-primary to-secondary dark:from-neon-blue dark:to-neon-purple text-white px-4 py-1 rounded-full text-sm font-semibold">
//                       Most Popular
//                     </span>
//                   </div>
//                 )}

//                 <div className="text-center mb-6">
//                   <h3 className="text-2xl font-bold text-gray-900 dark:text-dark-text mb-2">
//                     {plan.name}
//                   </h3>
//                   <div className="mb-2">
//                     <span className="text-4xl font-bold text-primary dark:text-neon-blue">
//                       {plan.price}
//                     </span>
//                     <span className="text-gray-600 dark:text-dark-text-secondary ml-2">
//                       {plan.duration}
//                     </span>
//                   </div>
//                   <p className="text-sm text-gray-600 dark:text-dark-text-secondary">
//                     {plan.description}
//                   </p>
//                 </div>

//                 <ul className="space-y-3 mb-8">
//                   {plan.features.map((feature, idx) => (
//                     <li key={idx} className="flex items-start text-gray-700 dark:text-dark-text-secondary">
//                       <FiCheck className="text-secondary dark:text-neon-green mr-2 mt-1 flex-shrink-0" />
//                       <span className="text-sm">{feature}</span>
//                     </li>
//                   ))}
//                 </ul>

//                 <Link to="/contact">
//                   <Button 
//                     variant={plan.popular ? 'primary' : 'outline'} 
//                     className="w-full"
//                   >
//                     Get Started <FiArrowRight className="inline ml-2" />
//                   </Button>
//                 </Link>
//               </motion.div>
//             ))}
//           </div>
//         </section>

//         {/* Process Section */}
//         <section className="mb-20">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//             className="text-center mb-12"
//           >
//             <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-dark-text mb-4">
//               My Process
//             </h2>
//             <p className="text-lg text-gray-600 dark:text-dark-text-secondary">
//               A streamlined approach to bring your vision to life
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {process.map((item, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5, delay: index * 0.1 }}
//                 viewport={{ once: true }}
//                 className="relative"
//               >
//                 <div className="bg-white dark:bg-dark-card rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
//                   <div className="text-5xl font-bold text-primary dark:text-neon-blue opacity-20 mb-4">
//                     {item.step}
//                   </div>
//                   <h3 className="text-xl font-bold text-gray-900 dark:text-dark-text mb-3">
//                     {item.title}
//                   </h3>
//                   <p className="text-gray-600 dark:text-dark-text-secondary text-sm">
//                     {item.description}
//                   </p>
//                 </div>
//                 {index < process.length - 1 && (
//                   <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
//                     <FiArrowRight className="text-2xl text-gray-300 dark:text-dark-border" />
//                   </div>
//                 )}
//               </motion.div>
//             ))}
//           </div>
//         </section>

//         {/* CTA Section */}
//         <motion.section
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           viewport={{ once: true }}
//           className="bg-gradient-to-r from-primary to-secondary dark:from-neon-blue dark:to-neon-purple rounded-2xl shadow-2xl p-12 text-center text-white"
//         >
//           <h2 className="text-3xl sm:text-4xl font-bold mb-4">
//             Ready to Start Your Project?
//           </h2>
//           <p className="text-lg mb-8 opacity-90">
//             Let's discuss your requirements and bring your ideas to life
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <Link to="/contact">
//               <Button variant="outline" className="bg-white text-primary hover:bg-gray-100 dark:text-neon-blue border-white">
//                 Get Free Quote <FiArrowRight className="inline ml-2" />
//               </Button>
//             </Link>
//             <Link to="/projects">
//               <Button variant="outline" className="border-white text-white hover:bg-white/10">
//                 View My Work
//               </Button>
//             </Link>
//           </div>
//         </motion.section>
//       </div>
//     </div>
//   );
// };

// export default Services;

