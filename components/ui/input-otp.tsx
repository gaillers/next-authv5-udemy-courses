'use client';

import * as React from 'react';

import { useOtpInput } from '@/hooks/use-otp-input';
import { cn } from '@/lib/utils';

type InputOtpProps = {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  disabled?: boolean;
  className?: string;
};

export const InputOtp = ({
  value,
  onChange,
  length = 6,
  disabled,
  className,
}: InputOtpProps) => {
  const { digits, handleChange, handleKeyDown, handlePaste, setInputRef } =
    useOtpInput({ length, onChange, value });

  return (
    <div className={cn('flex items-center gap-2', className)}>
      {digits.map((digit, index) => (
        <React.Fragment key={index}>
          <input
            ref={setInputRef(index)}
            aria-label={`Digit ${index + 1}`}
            autoComplete={index === 0 ? 'one-time-code' : 'off'}
            className="h-10 w-10 rounded-md border border-input bg-transparent text-center text-base font-semibold shadow-xs outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
            disabled={disabled}
            inputMode="numeric"
            maxLength={1}
            onChange={(event) => handleChange(index, event)}
            onKeyDown={(event) => handleKeyDown(index, digit, event)}
            onPaste={handlePaste}
            type="text"
            value={digit}
          />

          {index === 2 && <span className="text-zinc-400">-</span>}
        </React.Fragment>
      ))}
    </div>
  );
};
