import React from 'react'
import { ShoppingCart } from 'lucide-react'

interface OrderSummaryProps {
  quantity: number
  pricePerNumber: number
  onCheckout: () => void
}

const OrderSummary: React.FC<OrderSummaryProps> = ({ quantity, pricePerNumber, onCheckout }) => {
  const totalPrice = quantity * pricePerNumber

  return (
    <div className="sticky top-24 bg-[#0D0D0D] rounded-2xl p-6 neon-border-subtle space-y-5">
      <h2 className="flex items-center gap-3">
        <ShoppingCart className="h-4 w-4 neon-text" />
        Resumo
      </h2>

      <div className="bg-[#050505] rounded-xl p-4 border border-[rgba(57,255,20,0.08)]">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 rounded-full bg-[rgba(57,255,20,0.1)] neon-text flex items-center justify-center text-xs font-bold">
            {quantity}
          </div>
          <div>
            <p className="font-semibold">Cotas de Participação</p>
            <p className="text-sm text-[#666]">Números enviados por e-mail</p>
          </div>
        </div>
      </div>

      <hr className="border-[#1A1A1A] my-4" />

      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-[#666]">Valor por cota</span>
          <span className="text-[#aaa]">R$ {pricePerNumber.toFixed(2).replace('.', ',')}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-[#666]">Quantidade</span>
          <span className="text-[#aaa]">{quantity}x</span>
        </div>
        <hr className="border-[#1A1A1A] my-2" />
        <div className="flex justify-between text-lg font-black">
          <span>Total</span>
          <span className="neon-text text-2xl">R$ {totalPrice.toFixed(2).replace('.', ',')}</span>
        </div>
      </div>

      <button
        onClick={onCheckout}
        disabled={quantity <= 0}
        className={`neon-glow-btn w-full py-4 rounded-xl text-base font-black uppercase tracking-widest ${quantity <= 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        Finalizar Pedido →
      </button>

      {/* Como Funciona section */}
      <div className="bg-[#080808] rounded-xl p-4 border border-[rgba(255,255,255,0.04)]">
        <h3 className="font-semibold text-sm mb-3">Como funciona?</h3>
        <div className="space-y-2 text-sm text-[#555]">
          <p>1. Escolha a quantidade de cotas</p>
          <p>2. Pague via PIX com segurança</p>
          <p>3. Receba seus números por e-mail</p>
        </div>
      </div>
    </div>
  )
}

export default OrderSummary