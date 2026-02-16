'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Contact() {
  return (
    <section 
    className="py-24 bg-cover bg-center" 
    style={{ backgroundImage: 'url(/contact-bg.jpeg)' }}
    >
          <motion.div 
          className="max-w-3xl mx-auto px-4 text-center bg-white/90 p-12" 
          initial={{ opacity: 0, scale: 0.9 }} 
          whileInView={{ opacity: 1, scale: 1 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-6 text-[#3D3930]/70 font-[var(--font-cormorant)]">Contact</h2>
            <div className="relative inline-block mb-8">
              <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-black" />
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-black" />
              <h3 className="text-2xl font-bold px-12 py-2 font-[var(--font-playfair)] text-black">問い合わせ</h3>
            </div>
            <p className="mb-8 text-black leading-relaxed">商品に関するお問い合わせは<br />下記お問い合わせフォームよりお問い合わせください。</p>
            <Link href="/contact">
            <button className="bg-[#614E13] hover:bg-[#7a6318] text-white px-8 py-4 transition-all duration-300 box-shadow-dark">お問い合わせ</button>
            </Link>
            
          </motion.div>
        </section>
  )
}
