'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Send, Mail, User, MessageSquare, Building2 } from 'lucide-react';


export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  
  return (
    <>
      <main className="pt-20 min-h-screen bg-gradient-to-b from-black via-[#1a1512] to-black">
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <img
              src="/contact-bg.jpeg"
              alt="Background"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-[#D0C5A3] font-[var(--font-cormorant)] tracking-wider">
                Contact
              </h1>
              <div className="h-1 w-20 bg-gradient-to-r from-[#D0C5A3] to-transparent mx-auto mb-8" />
              <p className="text-xl text-gray-300 leading-relaxed">
                お問い合わせ
              </p>
              <p className="text-gray-400 mt-4 max-w-2xl mx-auto leading-relaxed">
                商品に関してのお問い合わせは、
                下記のフォームよりお気軽にお問い合わせください。
              </p>
              <p className="text-xs text-gray-500">
                本サイトは展示用のサンプルサイトです。掲載内容はすべてデモ用に作成されています。<br />
                実際のお問い合わせは出来ません。
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-gradient-to-br from-[#242118] to-[#1a1512] border border-[#D0C5A3]/30 p-8 md:p-12 rounded-lg shadow-2xl"
            >
              <form className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="flex items-center text-[#D0C5A3] font-medium mb-2">
                    <User className="w-5 h-5 mr-2" />
                    お名前 <span className="text-red-400 ml-1">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black/30 border border-[#D0C5A3]/30 rounded focus:outline-none focus:border-[#D0C5A3] transition-colors text-white placeholder-gray-500"
                    placeholder="山田 太郎"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="flex items-center text-[#D0C5A3] font-medium mb-2">
                    <Mail className="w-5 h-5 mr-2" />
                    メールアドレス <span className="text-red-400 ml-1">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black/30 border border-[#D0C5A3]/30 rounded focus:outline-none focus:border-[#D0C5A3] transition-colors text-white placeholder-gray-500"
                    placeholder="example@company.com"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="company" className="flex items-center text-[#D0C5A3] font-medium mb-2">
                    <Building2 className="w-5 h-5 mr-2" />
                    会社名
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-black/30 border border-[#D0C5A3]/30 rounded focus:outline-none focus:border-[#D0C5A3] transition-colors text-white placeholder-gray-500"
                    placeholder="株式会社〇〇"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="flex items-center text-[#D0C5A3] font-medium mb-2">
                    <MessageSquare className="w-5 h-5 mr-2" />
                    お問い合わせ内容 <span className="text-red-400 ml-1">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-black/30 border border-[#D0C5A3]/30 rounded focus:outline-none focus:border-[#D0C5A3] transition-colors text-white placeholder-gray-500 resize-none"
                    placeholder="お問い合わせ内容をご記入ください"
                  />
                </div>
                <div className='flex'>
                  <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="text-[.75rem] flex-1 bg-[#D0C5A3] hover:bg-[#E8D9B8] text-black px-8 py-4 font-semibold transition-all duration-300 hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        <>
                          <Send className="w-5 h-5" />
                          送信する
                        </>
                    </motion.button>
                    <Link
                      href="/"
                      className="text-[.75rem] flex-1 sm:flex-none bg-transparent border border-[#D0C5A3]/50 hover:border-[#D0C5A3] text-[#D0C5A3] px-8 py-4 font-semibold transition-all duration-300 text-center"
                    >
                      ホームに戻る
                    </Link>
                  </div>
                </form>

            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}
