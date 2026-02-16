'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white text-black py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-[#614E13] font-[var(--font-cormorant)]">The Japan Atelier - sample</h3>
            <p className="text-sm leading-relaxed">静かに受け継がれる、日本の美。<br />
            洗練された美意識とともに、特別なコレクションを</p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 font-[var(--font-playfair)]">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm hover:text-[#614E13] transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm hover:text-[#614E13] transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          
        </div>

        <div className="border-t border-black/10 pt-8 text-center">
          <p className="text-sm text-gray-600">&copy; {new Date().getFullYear()} The Japan Atelier All rights reserved.</p>
          <p className="text-xs text-gray-500">
            本サイトは展示用のサンプルサイトです。掲載内容はすべてデモ用に作成されています。
          </p>
        </div>
        
      </div>
    </footer>
  );
}
