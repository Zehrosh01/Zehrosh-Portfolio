// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { FiMail, FiMapPin, FiGithub, FiLinkedin, FiTwitter, FiInstagram } from 'react-icons/fi';
// import useWeb3Forms from '@web3forms/react';
// import Button from '../components/Button';
// import Input from '../components/Input';

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     message: '',
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   // Replace with your Web3Forms access key from https://web3forms.com
//   const { submit } = useWeb3Forms({
//     access_key: 'YOUR_WEB3FORMS_ACCESS_KEY_HERE',
//     settings: {
//       from_name: 'Portfolio Contact Form',
//       subject: 'New Contact Form Submission',
//     },
//     onSuccess: (message, data) => {
//       setIsSubmitting(false);
//       alert('Message sent successfully! I\'ll get back to you soon.');
//       setFormData({ name: '', email: '', message: '' });
//     },
//     onError: (message, data) => {
//       setIsSubmitting(false);
//       alert('Oops! Something went wrong. Please try again.');
//     },
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);
//     await submit(formData);
//   };

//   const contactInfo = [
//     {
//       icon: <FiMail className="text-2xl" />,
//       label: 'Email',
//       value: 'zehrotech@outlook.com',
//       link: 'mailto:your.zehrotech@outlook.com',
//     },
//     {
//       icon: <FiMapPin className="text-2xl" />,
//       label: 'Location',
//       value: 'Hyderabad, India',
//     },
//   ];

//   const socialLinks = [
//     { icon: <FiGithub className="text-2xl" />, label: 'GitHub', url: 'https://github.com/Zehrosh01' },
//     { icon: <FiLinkedin className="text-2xl" />, label: 'LinkedIn', url: 'https://www.linkedin.com/in/zehrosh-sheikh-507b01231' },
//     { icon: <FiTwitter className="text-2xl" />, label: 'Twitter', url: 'https://twitter.com/yourusername' },
//     { icon: <FiInstagram className="text-2xl" />, label: 'Instagram', url: 'https://www.instagram.com/zehrotech.ai?igsh=ZHFsZjFmM2g4cW56' },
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
//           <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
//             Get In Touch
//           </h1>
//           <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//             Have a question or want to work together? I'd love to hear from you. Send me a message and I'll respond as soon as possible.
//           </p>
//         </motion.div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//           {/* Contact Form */}
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.6, delay: 0.2 }}
//             className="bg-white rounded-2xl shadow-xl p-8"
//           >
//             <h2 className="text-2xl font-bold text-gray-900 mb-6">Send a Message</h2>
//             <form onSubmit={handleSubmit} className="space-y-6">
//               <Input
//                 label="Full Name"
//                 type="text"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 placeholder="John Doe"
//                 required
//               />

//               <Input
//                 label="Email Address"
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 placeholder="john@example.com"
//                 required
//               />

//               <Input
//                 label="Message"
//                 type="textarea"
//                 name="message"
//                 value={formData.message}
//                 onChange={handleChange}
//                 placeholder="Tell me about your project..."
//                 required
//               />

//               <Button 
//                 type="submit" 
//                 variant="primary" 
//                 disabled={isSubmitting}
//                 className="w-full"
//               >
//                 {isSubmitting ? 'Sending...' : 'Send Message'}
//               </Button>
//             </form>
//           </motion.div>

//           {/* Contact Information */}
//           <motion.div
//             initial={{ opacity: 0, x: 30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.6, delay: 0.4 }}
//             className="space-y-8"
//           >
//             {/* Contact Details */}
//             <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl shadow-xl p-8 text-white">
//               <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
//               <div className="space-y-6">
//                 {contactInfo.map((item, index) => (
//                   <div key={index} className="flex items-start">
//                     <div className="flex-shrink-0 mr-4">{item.icon}</div>
//                     <div>
//                       <p className="font-semibold mb-1">{item.label}</p>
//                       {item.link ? (
//                         <a href={item.link} className="hover:underline">
//                           {item.value}
//                         </a>
//                       ) : (
//                         <p>{item.value}</p>
//                       )}
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Social Links */}
//               <div className="mt-8 pt-8 border-t border-indigo-400">
//                 <h3 className="font-semibold mb-4">Connect With Me</h3>
//                 <div className="flex space-x-4">
//                   {socialLinks.map((social, index) => (
//                     <a
//                       key={index}
//                       href={social.url}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all"
//                       aria-label={social.label}
//                     >
//                       {social.icon}
//                     </a>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Additional Info */}
//             <div className="bg-white rounded-2xl shadow-xl p-8">
//               <h3 className="text-xl font-bold text-gray-900 mb-4">
//                 Why Work With Me?
//               </h3>
//               <ul className="space-y-3 text-gray-600">
//                 <li className="flex items-start">
//                   <span className="text-secondary mr-2">✓</span>
//                   <span>Quick response time (usually within 24 hours)</span>
//                 </li>
//                 <li className="flex items-start">
//                   <span className="text-secondary mr-2">✓</span>
//                   <span>Clear communication throughout the project</span>
//                 </li>
//                 <li className="flex items-start">
//                   <span className="text-secondary mr-2">✓</span>
//                   <span>High-quality, maintainable code</span>
//                 </li>
//                 <li className="flex items-start">
//                   <span className="text-secondary mr-2">✓</span>
//                   <span>Flexible and collaborative approach</span>
//                 </li>
//               </ul>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Contact;




import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiGithub, FiLinkedin, FiTwitter, FiInstagram } from 'react-icons/fi';
import emailjs from '@emailjs/browser';
import Button from '../components/Button';
import Input from '../components/Input';

const Contact = () => {
  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize EmailJS with your Public Key - USE QUOTES!
  useEffect(() => {
    emailjs.init('wnT_6fBs5FPdUoYsa'); // ✅ Direct string value
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send email using EmailJS - USE QUOTES!
      const result = await emailjs.send(
        'service_0vxi3e3',    // ✅ Service ID as string
        'template_kd9559i',   // ✅ Template ID as string
        {
          from_name: formData.from_name,
          from_email: formData.from_email,
          message: formData.message,
          to_email: 'sheikhzehrosh@gmail.com',
        }
      );

      console.log('Email sent successfully:', result.text);
      alert('Message sent successfully! I\'ll get back to you soon.');
      
      // Reset form
      setFormData({
        from_name: '',
        from_email: '',
        message: '',
      });
    } catch (error) {
      console.error('Email send error:', error);
      alert('Oops! Something went wrong. Please try again or email me directly at sheikhzehrosh@gmail.com');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <FiMail className="text-2xl" />,
      label: 'Email',
      value: 'sheikhzehrosh@gmail.com',
      link: 'mailto:sheikhzehrosh@gmail.com',
    },
    {
      icon: <FiMapPin className="text-2xl" />,
      label: 'Location',
      value: 'Hyderabad, India',
    },
  ];

  const socialLinks = [
    { icon: <FiGithub className="text-2xl" />, label: 'GitHub', url: 'https://github.com/Zehrosh01' },
    { icon: <FiLinkedin className="text-2xl" />, label: 'LinkedIn', url: 'https://www.linkedin.com/in/zehrosh-sheikh-507b01231' },
    { icon: <FiTwitter className="text-2xl" />, label: 'Twitter', url: 'https://twitter.com/yourusername' },
    { icon: <FiInstagram className="text-2xl" />, label: 'Instagram', url: 'https://www.instagram.com/zehrotech.ai' },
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
            Get In Touch
          </h1>
          <p className="text-lg text-gray-600 dark:text-dark-text-secondary max-w-2xl mx-auto">
            Have a question or want to work together? I'd love to hear from you. Send me a message and I'll respond as soon as possible.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white dark:bg-dark-card rounded-2xl shadow-xl p-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-dark-text mb-6">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                label="Full Name"
                type="text"
                name="from_name"
                value={formData.from_name}
                onChange={handleChange}
                placeholder="John Doe"
                required
              />

              <Input
                label="Email Address"
                type="email"
                name="from_email"
                value={formData.from_email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
              />

              <Input
                label="Message"
                type="textarea"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                required
              />

              <Button 
                type="submit" 
                variant="primary" 
                disabled={isSubmitting}
                className="w-full"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Contact Details */}
            <div className="bg-gradient-to-br from-primary to-secondary dark:from-neon-blue dark:to-neon-purple rounded-2xl shadow-xl p-8 text-white">
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-start">
                    <div className="flex-shrink-0 mr-4">{item.icon}</div>
                    <div>
                      <p className="font-semibold mb-1">{item.label}</p>
                      {item.link ? (
                        <a href={item.link} className="hover:underline">
                          {item.value}
                        </a>
                      ) : (
                        <p>{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="mt-8 pt-8 border-t border-indigo-400 dark:border-neon-purple">
                <h3 className="font-semibold mb-4">Connect With Me</h3>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all"
                      aria-label={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-white dark:bg-dark-card rounded-2xl shadow-xl p-8">
              <h3 className="text-xl font-bold text-gray-900 dark:text-dark-text mb-4">
                Why Work With Me?
              </h3>
              <ul className="space-y-3 text-gray-600 dark:text-dark-text-secondary">
                <li className="flex items-start">
                  <span className="text-secondary dark:text-neon-green mr-2">✓</span>
                  <span>Quick response time (usually within 24 hours)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary dark:text-neon-green mr-2">✓</span>
                  <span>Clear communication throughout the project</span>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary dark:text-neon-green mr-2">✓</span>
                  <span>High-quality, maintainable code</span>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary dark:text-neon-green mr-2">✓</span>
                  <span>Flexible and collaborative approach</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
