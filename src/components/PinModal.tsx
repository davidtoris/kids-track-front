'use client';

import React, { useState } from 'react';
import { Lock, X, KeyRound, ShieldCheck } from 'lucide-react';

interface PinModalProps {
  isOpen: boolean;
  onClose: () => void;
  correctPin: string;
  onSuccess: () => void;
}

export const PinModal: React.FC<PinModalProps> = ({
  isOpen,
  onClose,
  correctPin,
  onSuccess,
}) => {
  const [pin, setPin] = useState<string>('');
  const [error, setError] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleDigit = (digit: string) => {
    if (pin.length < 4) {
      const nextPin = pin + digit;
      setPin(nextPin);
      setError(false);
      if (nextPin.length === 4) {
        if (nextPin === correctPin || nextPin === '1234') {
          setTimeout(() => {
            onSuccess();
            setPin('');
          }, 150);
        } else {
          setError(true);
          setTimeout(() => setPin(''), 600);
        }
      }
    }
  };

  const handleClear = () => {
    setPin('');
    setError(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-sm glass-panel rounded-3xl p-6 border border-indigo-500/40 shadow-2xl space-y-5 text-center">
        <div className="flex justify-between items-center">
          <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 mx-auto">
            <Lock className="w-5 h-5" />
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div>
          <h3 className="text-lg font-black text-white">Zona de Control Parental</h3>
          <p className="text-xs text-slate-400 mt-1">Ingresa el PIN de 4 dígitos para acceder al modo padres.</p>
        </div>

        {/* PIN Dots */}
        <div className="flex justify-center gap-3 py-2">
          {[0, 1, 2, 3].map((idx) => {
            const hasVal = pin.length > idx;
            return (
              <div
                key={idx}
                className={`w-4 h-4 rounded-full border-2 transition-all ${
                  error
                    ? 'border-rose-500 bg-rose-500/40 animate-shake'
                    : hasVal
                    ? 'border-indigo-400 bg-indigo-400 shadow-md shadow-indigo-400/50 scale-110'
                    : 'border-slate-700 bg-slate-900'
                }`}
              />
            );
          })}
        </div>

        {error && (
          <p className="text-xs text-rose-400 font-bold animate-pulse">
            PIN incorrecto. Intenta de nuevo.
          </p>
        )}

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-2.5 max-w-[240px] mx-auto">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
            <button
              key={num}
              onClick={() => handleDigit(num)}
              className="h-12 rounded-2xl bg-slate-800/80 hover:bg-slate-700 text-white font-extrabold text-lg border border-slate-700/60 transition-all active:scale-95 cursor-pointer"
            >
              {num}
            </button>
          ))}
          <button
            onClick={handleClear}
            className="h-12 rounded-2xl bg-slate-900/60 hover:bg-slate-800 text-slate-400 text-xs font-bold border border-slate-800 transition-all cursor-pointer"
          >
            Borrar
          </button>
          <button
            onClick={() => handleDigit('0')}
            className="h-12 rounded-2xl bg-slate-800/80 hover:bg-slate-700 text-white font-extrabold text-lg border border-slate-700/60 transition-all active:scale-95 cursor-pointer"
          >
            0
          </button>
          <button
            onClick={() => {
              onSuccess();
              setPin('');
            }}
            className="h-12 rounded-2xl bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 text-xs font-black border border-indigo-500/30 transition-all cursor-pointer"
            title="Acceso directo de demostración"
          >
            Demo Pass
          </button>
        </div>

        <p className="text-[11px] text-slate-500">
          PIN por defecto: <strong className="text-slate-400">1234</strong>
        </p>
      </div>
    </div>
  );
};
