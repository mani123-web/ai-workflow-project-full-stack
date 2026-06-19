"use client";

import { ReactNode } from "react";

interface InputProps {
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  size?: "sm" | "md" | "lg";
  icon?: ReactNode;
  className?: string;
}

export default function Input({
  type = "text",
  value,
  onChange,
  placeholder,
  label,
  error,
  required = false,
  disabled = false,
  fullWidth = true,
  size = "md",
  icon,
  className = ""
}: InputProps) {
  const sizeClasses = {
    sm: "px-2.5 py-1.5 text-xs sm:text-sm",
    md: "px-3 py-2 text-sm sm:text-base",
    lg: "px-4 py-2.5 text-base sm:text-lg"
  };

  const baseClasses = `
    border border-gray-300 rounded-lg 
    bg-white
    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
    disabled:bg-gray-100 disabled:cursor-not-allowed
    transition-colors duration-200
    ${error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : ''}
    ${icon ? 'pl-10' : ''}
    ${fullWidth ? 'w-full' : ''}
    ${sizeClasses[size]}
    ${className}
  `;

  return (
    <div className={fullWidth ? "w-full" : "inline-block"}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            {icon}
          </div>
        )}
        
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          className={baseClasses}
        />
      </div>
      
      {error && (
        <p className="mt-1 text-xs sm:text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}