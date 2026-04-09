import React from 'react'

interface QuantitySelectorProps {
  quantity: number
  setQuantity: (q: number) => void
}

const QuantitySelector: React.FC<QuantitySelectorProps> = ({ quantity, setQuantity }) => {
  const shortcuts = [5, 10, 25, 50, 100, 150, 300, 400]

  const handleIncrement = () => setQuantity(q => q + 1)
  const handleDecrement = () => setQuantity(q => Math.max(1, q - 1))
  const handleShortcut = (value: number) => setQuantity(value)

  return (
    <div className="bg-[#0D0D0D] rounded-2xl p-8 neon-border-subtle">
      <h2 className="text-xl font-bold mb-4">Selecione suas cotas</h2>
      <p className="text-sm text-[#666] mb-6">Mais cotas = mais chances de ganhar!</p>

      <div className="bg-[#050505] rounded-xl p-8 border border-[rgba(57,255,20,0.1)]">
        <div className="flex items-center justify-center gap-4 mb-6">
          <button
            onClick={handleDecrement}
            className="w-14 h-14 rounded-full border border-[rgba(57,255,20,0.3)] bg-transparent text-2xl font-bold text-[#F0F0F0] neon-border-hover transition-all duration-200"
          >
            –
          </button>

          <input
            type="number"
            value={quantity}
            onChange={(e) => {
              const val = parseInt(e.target.value) || 1
              setQuantity(Math.max(1, val))
            }}
            className="text-7xl font-black text-center bg-transparent border-none neon-text w-36 focus:outline-none appearance-none"
            min="1"
          />

          <button
            onClick={handleIncrement}
            className="w-14 h-14 rounded-full border border-[rgba(57,255,20,0.3)] bg-transparent text-2xl font-bold text-[#F0F0F0] neon-border-hover transition-all duration-200"
          >
            +
          </button>
        </div>

        <p className="text-xs uppercase tracking-[0.3em] text-[#444] text-center">
          COTAS SELECIONADAS
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-6 max-w-lg mx-auto">
          {shortcuts.map((value) => (
            <button
              key={value}
              onClick={() => handleShortcut(value)}
              className={`bg-[#111] border border-[rgba(255,255,255,0.06)] rounded-lg h-11 text-sm font-semibold text-[#888] neon-border-hover transition-all duration-200 ${value === 10 ? 'neon-border text-[#39FF14]' : ''}`}
            >
              {value} Cotas
              {value === 10 && (
                <span className="absolute -top-3 animate-bounce inline-block ml-2">
                  🔥
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default QuantitySelector