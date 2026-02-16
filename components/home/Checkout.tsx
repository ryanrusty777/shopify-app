'use client';

import { useState } from 'react';

type Props = {
  variantId: string;
  shopDomain: string;
};

export default function Checkout({ variantId }: Props) {
  const [quantity, setQuantity] = useState(1);

  const handleCheckout = () => {
    const url = `https://${process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN!}/cart/${variantId}:${quantity}`;
    window.location.href = url;
  };

  return (
    <div>
      <div className='mb-2'>
        <input
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
            className="
              w-14 md:w-16
              text-center
              bg-transparent
              text-[#D0C5A3]
              font-semibold
              text-sm md:text-base
              outline-none
              border border-[#D0C5A3]/30
              appearance-none
            "
          />
        </div>
        <div className='mb-2'>
          <button 
          onClick={handleCheckout}
          className="w-full bg-[#D0C5A3] hover:bg-[#E8D9B8] text-black py-2 md:py-3 px-4 text-sm md:text-base font-semibold transition-all duration-300 hover:shadow-lg"
          >
            購入する
          </button>
      </div>
    </div>
  );
}
