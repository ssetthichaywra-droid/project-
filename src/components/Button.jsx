import React from 'react';

const Button = ({ href, label, className = 'bg-orange-500 text-white hover:bg-orange-600' }) => {
  return (
    <a
      href={href}
      className={`px-6 py-3 font-semibold rounded-lg transition ${className}`}
    >
      {label}
    </a>
  );
};

export default Button;