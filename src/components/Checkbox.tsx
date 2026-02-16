import type { InputHTMLAttributes } from 'react';

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Checkbox = ({ label, className = '', ...props }: CheckboxProps) => {
  return (
    <div className="flex items-center gap-2">
      <input
        type="checkbox"
        className={`
          w-4 h-4 rounded border-neutral-300
          cursor-pointer
          accent-neutral-900
          transition-all duration-200
          ${className}
        `}
        {...props}
      />
      {label && <label className="text-sm text-neutral-600 cursor-pointer">{label}</label>}
    </div>
  );
};
