import { InputHTMLAttributes, ReactNode, ChangeEvent } from 'react';
import { motion } from 'motion/react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  icon?: ReactNode;
  key?: string | number;
}

export const Button = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  type = 'button',
  icon
}: ButtonProps) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-300 rounded-full disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-brand-primary text-white hover:bg-brand-button-hover shadow-lg hover:shadow-xl',
    secondary: 'bg-brand-secondary text-brand-primary hover:opacity-90 shadow-lg hover:shadow-xl',
    outline: 'bg-transparent border border-zinc-200 text-brand-primary hover:bg-zinc-50 hover:border-zinc-300',
    ghost: 'bg-transparent text-zinc-500 hover:bg-zinc-100 hover:text-brand-primary'
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-8 py-3 text-base',
    lg: 'px-10 py-4 text-lg'
  };

  return (
    <motion.button
      whileHover={{ 
        y: -4, 
        scale: 1.02, 
        boxShadow: '0 25px 30px -5px rgb(0 0 0 / 0.15), 0 10px 15px -6px rgb(0 0 0 / 0.1)' 
      }}
      whileTap={{ scale: 0.95, y: -1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
      {icon && <span className="ml-2">{icon}</span>}
    </motion.button>
  );
};

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
  value?: string | number | readonly string[];
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  className?: string;
  readOnly?: boolean;
  disabled?: boolean;
}

export const Input = ({ label, error, icon, className = '', ...props }: InputProps) => {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider ml-1">
          {label}
        </label>
      )}
      <div className="relative group">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-brand-primary transition-colors">
            {icon}
          </div>
        )}
        <input
          {...props}
          className={`
            w-full px-5 py-4 rounded-2xl border transition-all duration-300 outline-none font-medium
            ${icon ? 'pl-12' : ''}
            ${error 
              ? 'border-red-500 bg-red-50 focus:bg-white' 
              : 'border-zinc-100 bg-zinc-50 focus:bg-white focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10'
            }
            ${className}
          `}
        />
      </div>
      {error && (
        <p className="text-xs text-red-500 mt-1 ml-1 flex items-center gap-1">
          <span className="w-1 h-1 bg-red-500 rounded-full" /> {error}
        </p>
      )}
    </div>
  );
};

interface BadgeProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'outline';
  className?: string;
}

export const Badge = ({ children, variant = 'primary', className = '' }: BadgeProps) => {
  const variants = {
    primary: 'bg-brand-secondary/30 text-brand-primary border-brand-secondary/20',
    secondary: 'bg-zinc-100 text-zinc-800 border-zinc-200',
    success: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    warning: 'bg-amber-50 text-amber-700 border-amber-100',
    error: 'bg-red-50 text-red-700 border-red-100',
    outline: 'bg-transparent border border-zinc-200 text-zinc-600'
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};
