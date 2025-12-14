import React, { useState } from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  clearable?: boolean;
}

export const Input: React.FC<InputProps> = ({ type = 'text', clearable = false, ...props }) => {
  const [value, setValue] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleClear = () => setValue('');
  const togglePassword = () => setShowPassword((prev) => !prev);

  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;

  return (
    <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
      <input
        {...props}
        type={inputType}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{ paddingRight: isPassword || clearable ? '2rem' : undefined }}
      />

      {isPassword && (
        <button
          type="button"
          onClick={togglePassword}
          style={{
            position: 'absolute',
            right: clearable ? '2rem' : '0.5rem',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          {showPassword ? '🙈' : '👁️'}
        </button>
      )}

      {clearable && value && (
        <button
          type="button"
          onClick={handleClear}
          style={{
            position: 'absolute',
            right: '0.5rem',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          ❌
        </button>
      )}
    </div>
  );
};
