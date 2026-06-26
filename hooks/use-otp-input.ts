'use client';

import * as React from 'react';

type UseOtpInputParams = {
  length: number;
  onChange: (value: string) => void;
  value: string;
};

export const useOtpInput = ({ length, onChange, value }: UseOtpInputParams) => {
  const inputRefs = React.useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length }, (_, index) => value[index] ?? '');

  const setInputRef = (index: number) => (node: HTMLInputElement | null) => {
    inputRefs.current[index] = node;
  };

  const updateDigit = (index: number, digit: string) => {
    const nextDigits = [...digits];
    nextDigits[index] = digit;
    onChange(nextDigits.join('').slice(0, length));

    if (digit && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleChange = (
    index: number,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    updateDigit(index, event.target.value.replace(/\D/g, '').slice(-1));
  };

  const handleKeyDown = (
    index: number,
    digit: string,
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === 'Backspace' && !digit && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();

    const nextValue = event.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, length);

    onChange(nextValue);
    inputRefs.current[Math.min(nextValue.length, length - 1)]?.focus();
  };

  return {
    digits,
    handleChange,
    handleKeyDown,
    handlePaste,
    setInputRef,
  };
};
