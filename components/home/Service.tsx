'use client'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function Service() {
  return (
    <section className="py-24 bg-gradient-to-b from-black to-[#1a1512]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-center font-[var(--font-cormorant)] text-[#D0C5A3] mb-4">About us</h2>
              <div className="h-1 w-20 bg-gradient-to-r from-[#D0C5A3] to-transparent mx-auto" />
            </motion.div>

            <motion.div className="grid grid-cols-1 md:grid-cols-1 gap-8 max-w-2xl mx-auto" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <motion.div whileHover={{ y: -10, boxShadow: '0 25px 50px rgba(208, 197, 163, 0.15)' }} transition={{ duration: 0.3 }} className="group">
                <Link href="#service" className="block h-full">
                  <div className="relative bg-gradient-to-br from-[#242118] to-[#1a1512] border border-[#D0C5A3]/30 p-12 rounded-lg hover:border-[#D0C5A3]/70 transition-all duration-300 overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-[#D0C5A3]/10 rounded-full transform translate-x-8 -translate-y-8" />
                    <div className="relative z-10 text-center">
                      <div className="text-5xl mb-6">🏺</div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-4 text-[#D0C5A3] font-[var(--font-cormorant)]">Exclusive Products</h3>
                      <p className="text-gray-300 mb-6 leading-relaxed">
                        日本の美意識と伝統に着想を得た、特別なコレクションを展開するオンラインストアです。<br />
                        時代を超えて受け継がれてきた日本の美学や、洗練されたデザイン哲学にインスパイアされたプロダクトを厳選してご紹介しています。静かな気品と調和を大切にしたアイテムを通じて、現代のライフスタイルに上質な価値をお届けします。
                      </p>
                      <p className="text-xs text-gray-500">
                        本サイトは展示用のサンプルサイトです。掲載内容はすべてデモ用に作成されています。
                      </p>
                      <div className="flex items-center justify-center text-[#D0C5A3] group-hover:translate-x-2 transition-transform">
                        商品を見る <ArrowRight className="w-5 h-5 ml-2" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>
  )
}

