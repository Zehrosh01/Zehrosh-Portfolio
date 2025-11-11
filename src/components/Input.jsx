// import React from 'react';

// const Input = ({ 
//   label, 
//   type = 'text', 
//   name, 
//   value, 
//   onChange, 
//   placeholder, 
//   required = false,
//   error,
//   className = '',
//   ...props 
// }) => {
//   const inputClasses = `w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
//     error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary focus:border-transparent'
//   } ${className}`;

//   return (
//     <div className="mb-4">
//       {label && (
//         <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-2">
//           {label} {required && <span className="text-red-500">*</span>}
//         </label>
//       )}
      
//       {type === 'textarea' ? (
//         <textarea
//           id={name}
//           name={name}
//           value={value}
//           onChange={onChange}
//           placeholder={placeholder}
//           required={required}
//           rows={5}
//           className={inputClasses}
//           aria-required={required}
//           aria-invalid={error ? 'true' : 'false'}
//           aria-describedby={error ? `${name}-error` : undefined}
//           {...props}
//         />
//       ) : (
//         <input
//           type={type}
//           id={name}
//           name={name}
//           value={value}
//           onChange={onChange}
//           placeholder={placeholder}
//           required={required}
//           className={inputClasses}
//           aria-required={required}
//           aria-invalid={error ? 'true' : 'false'}
//           aria-describedby={error ? `${name}-error` : undefined}
//           {...props}
//         />
//       )}
      
//       {error && (
//         <p id={`${name}-error`} className="mt-1 text-sm text-red-500" role="alert">
//           {error}
//         </p>
//       )}
//     </div>
//   );
// };

// export default Input;


import React from 'react';

const Input = ({ 
  label, 
  type = 'text', 
  name, 
  value, 
  onChange, 
  placeholder, 
  required = false,
  error,
  className = '',
  ...props 
}) => {
  const inputClasses = `w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all bg-white dark:bg-dark-hover text-gray-900 dark:text-dark-text ${
    error 
      ? 'border-red-500 focus:ring-red-500' 
      : 'border-gray-300 dark:border-dark-border focus:ring-primary dark:focus:ring-neon-blue focus:border-transparent'
  } ${className}`;

  return (
    <div className="mb-4">
      {label && (
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 dark:text-dark-text mb-2">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      
      {type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          rows={5}
          className={inputClasses}
          aria-required={required}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${name}-error` : undefined}
          {...props}
        />
      ) : (
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={inputClasses}
          aria-required={required}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${name}-error` : undefined}
          {...props}
        />
      )}
      
      {error && (
        <p id={`${name}-error`} className="mt-1 text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
