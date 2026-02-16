'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { getProducts } from '../../lib/shopifyProducts';
import type { Product, ShopDomain } from '../../lib/shopify.types';
import Checkout from './Checkout';

export default function ProductGallery() {
     const [products, setProducts] = useState<Product[]>([]);
     const [shop, setShop] = useState<ShopDomain>();
      useEffect(() => {
         async function fetchProducts() {
           const data = await getProducts();
            setProducts(data.products.nodes);
            setShop(data.shop);
         }
     
         fetchProducts();
       }, []);
       
  return (
    <section id="service" className="min-h-screen bg-black py-16 md:py-24 border-b border-[#D0C5A3]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center font-[var(--font-cormorant)] text-[#D0C5A3]">Exclusive Products</h2>
              <div className="h-1 w-20 bg-gradient-to-r from-[#D0C5A3] to-transparent mx-auto mb-6" />
              <p className="text-center text-xs text-gray-500">
                本サイトは展示用のサンプルサイトです。掲載内容はすべてデモ用に作成されています。
              </p>
              <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">
                日本の美意識と職人技に着想を得た、特別なコレクション。時代を超えて受け継がれるデザインと洗練された佇まいを、現代のライフスタイルに届けます。
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
                {[...products].reverse().map((product:Product) => {
                  const image = product.images?.nodes?.[0];
                  const variant = product.variants?.nodes?.[0];
                  return (
                  <motion.div
                    key={product.id}
                    className="bg-gradient-to-br from-[#242118] to-[#1a1512] border border-[#D0C5A3]/20 rounded-lg overflow-hidden hover:border-[#D0C5A3]/60 transition-all duration-300 flex flex-col"
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="relative aspect-square overflow-hidden">
                      <img
                        src={image?.url || ''}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    <div className="p-4 md:p-6 flex flex-col flex-grow">
                      <h4 className="text-base md:text-lg font-bold mb-2 text-[#D0C5A3] font-[var(--font-cormorant)]">
                        {product.title}
                      </h4>
                      <p 
                      className="text-xs md:text-[0.75rem] text-gray-400 mb-4 leading-[0.75rem] flex-grow whitespace-pre-line"
                      dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} 
                      />
                      <p className="text-xs text-gray-500">
                        展示用の架空の商品です。掲載内容はすべてデモ用に作成されています。
                        </p>

                      {variant && (
                        <>
                            <p className="text-lg text-gray-400 mb-4 leading-relaxed flex-grow whitespace-pre-line">
                              {Math.floor(Number(variant.price.amount))} 円
                              {/* {variant.price.currencyCode} */}
                            </p>
                          <Checkout
                              variantId={variant.id.split('/').pop()!}
                              shopDomain={shop?.primaryDomain?.host!}
                            />
                        </>
                        )}
                     
                    </div>
                  </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>
  )
}

