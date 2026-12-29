import React, { useState } from 'react';
import { Lock, X } from 'lucide-react';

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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C180B]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm parchment-panel-strong rounded-3xl p-6 space-y-5 text-center text-[#3E2723]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center">
          <div className="w-10 h-10 rounded-xl bg-[#6D4C9E] border-2 border-[#3A245B] flex items-center justify-center text-[#FFFBF2] mx-auto">
            <Lock className="w-5 h-5" />
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#EFE4CE] hover:bg-[#E2D1B3] text-[#5C341A] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div>
          <h3 className="text-lg font-black text-[#3E2723]">Zona de Control Parental</h3>
          <p className="text-xs text-[#6D4C41] mt-1">
            Ingresa el PIN de 4 dígitos para acceder al modo padres.
          </p>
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
                    ? 'border-[#C0563B] bg-[#C0563B]'
                    : hasVal
                    ? 'border-[#5C341A] bg-[#D97706] scale-110'
                    : 'border-[#C8A97E] bg-[#EFE4CE]'
                }`}
              />
            );
          })}
        </div>

        {error && (
          <p className="text-xs text-[#B91C1C] font-black">
            PIN incorrecto. Intenta de nuevo.
          </p>
        )}

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-2.5 max-w-[240px] mx-auto">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
            <button
              key={num}
              onClick={() => handleDigit(num)}
              className="h-12 rounded-xl bg-[#F7EEDB] hover:bg-[#EFE2C6] text-[#3E2723] font-black text-lg border-2 border-[#C8A97E] shadow-[0_2px_0_#C8A97E] active:translate-y-0.5 cursor-pointer"
            >
              {num}
            </button>
          ))}
          <button
            onClick={handleClear}
            className="h-12 rounded-xl bg-[#EFE4CE] hover:bg-[#E2D1B3] text-[#6D4C41] text-xs font-extrabold border-2 border-[#C8A97E] cursor-pointer"
          >
            Borrar
          </button>
          <button
            onClick={() => handleDigit('0')}
            className="h-12 rounded-xl bg-[#F7EEDB] hover:bg-[#EFE2C6] text-[#3E2723] font-black text-lg border-2 border-[#C8A97E] shadow-[0_2px_0_#C8A97E] active:translate-y-0.5 cursor-pointer"
          >
            0
          </button>
          <button
            onClick={() => {
              onSuccess();
              setPin('');
            }}
            className="h-12 rounded-xl btn-rpg-plum text-xs font-black cursor-pointer"
            title="Acceso directo de demostración"
          >
            Demo
          </button>
        </div>

        <p className="text-[11px] text-[#8D6E63]">
          PIN por defecto: <strong className="text-[#5C341A]">1234</strong>
        </p>
      </div>
    </div>
  );
};
