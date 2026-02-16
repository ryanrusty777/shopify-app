'use client'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
          <div className="absolute inset-0">
            <motion.div
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.4 }}
              transition={{ duration: 2 }}
              className="absolute inset-0 w-full h-full"
            >
              <Image
                fill
                src="/hero-bg.jpeg"
                alt="Hero"
                className="object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
          </div>

          <motion.div
            className="relative z-10 text-center px-4 max-w-6xl py-32"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mb-12"
            >
              <div className="relative inline-block">
                <div className="absolute -top-3 -left-3 w-16 h-16 border-t-2 border-l-2 border-[#D0C5A3]/40" />
                <div className="absolute -bottom-3 -right-3 w-16 h-16 border-b-2 border-r-2 border-[#D0C5A3]/40" />
                <h1 className="text-[1.3rem] md:text-5xl lg:text-6xl font-bold text-white font-[var(--font-cormorant)] tracking-wider px-12 py-8">
                  Japan Heritage Collection
                </h1>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="space-y-6 mb-16"
            >
              <p className="text-2xl md:text-3xl text-[#D0C5A3] font-light leading-relaxed">
                The Japan Atelier - sample
              </p>
              <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                静かに受け継がれる、日本の美。
                <br />洗練された美意識とともに、特別なコレクションを
              </p>
              <p className="text-xs text-gray-500">
                本サイトは展示用のサンプルサイトです。掲載内容はすべてデモ用に作成されています。
              </p>
              <div className="flex items-center justify-center gap-4 pt-4">
                <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#D0C5A3]" />
                <Sparkles className="w-6 h-6 text-[#D0C5A3]" />
                <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#D0C5A3]" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link
                href="#service"
                className="group relative inline-flex items-center gap-3 bg-[#D0C5A3] hover:bg-[#E8D9B8] text-black px-12 py-5 font-semibold transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10">商品詳細</span>
                <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#E8D9B8] to-[#D0C5A3] opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 border-2 border-[#D0C5A3] hover:bg-[#D0C5A3]/10 text-[#D0C5A3] px-12 py-5 font-semibold transition-all duration-300"
              >
                お問い合わせ
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="flex flex-col items-center gap-2 text-[#D0C5A3]">
              <span className="text-xs tracking-widest">SCROLL</span>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </motion.div>
        </section>
  )
}