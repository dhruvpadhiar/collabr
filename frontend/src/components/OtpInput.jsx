import { useRef, useEffect } from 'react';
import './OtpInput.css';

export default function OtpInput({ value, onChange, length = 6, onComplete }) {
  const inputsRef = useRef([]);

  useEffect(() => {
    if (value.length === length && onComplete) {
      onComplete(value);
    }
  }, [value, length, onComplete]);

  const handleChange = (e, index) => {
    const char = e.target.value.replace(/[^0-9]/g, '').slice(-1);
    if (!char && e.target.value) return; // Prevent non-digits

    const newValue = value.split('');
    newValue[index] = char;
    const joined = newValue.join('');
    onChange(joined);

    if (char && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !value[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/[^0-9]/g, '').slice(0, length);
    if (pasted) {
      onChange(pasted);
      const nextIndex = Math.min(pasted.length, length - 1);
      inputsRef.current[nextIndex]?.focus();
    }
  };

  const getArray = () => {
    const arr = value.split('');
    while (arr.length < length) arr.push('');
    return arr.slice(0, length);
  };

  return (
    <div className="otp-group" onPaste={handlePaste}>
      {getArray().map((digit, i) => (
        <input
          key={i}
          ref={(el) => (inputsRef.current[i] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit || ''}
          onChange={(e) => handleChange(e, i)}
          onKeyDown={(e) => handleKeyDown(e, i)}
          autoFocus={i === 0}
          className={digit ? 'filled' : ''}
        />
      ))}
    </div>
  );
}
