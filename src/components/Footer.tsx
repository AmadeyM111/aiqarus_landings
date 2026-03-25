import { motion } from 'framer-motion';
import { Mail, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-primary-dark text-white">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 via-sky-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">AI</span>
              </div>
              <span className="font-bold text-lg">AI Ecosystem</span>
            </div>
            <p className="text-white/60 leading-relaxed max-w-md mb-6">
              Экосистема AI-продуктов: от потребительского контента через EdTech к B2B-автоматизации.
              Единая инфраструктура RAG + CoT. Три продукта. Одна миссия.
            </p>
            <a
              href="mailto:invest@ai-ecosystem.ru"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-dark text-white font-semibold rounded-xl transition-all no-underline text-sm"
            >
              <Mail size={16} />
              Связаться с нами
              <ArrowUpRight size={14} />
            </a>
          </motion.div>

          {/* Products */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-white/80">Продукты</h4>
            <ul className="space-y-2.5 text-sm text-white/60 list-none p-0 m-0">
              <li className="flex items-center gap-2">
                <span>📚</span>
                <span>BookFlow — подписка на книги</span>
              </li>
              <li className="flex items-center gap-2">
                <span>⚖️</span>
                <span>LawMind — AI-юрист</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📊</span>
                <span>ProfitAI — AI-операционный директор</span>
              </li>
            </ul>
          </motion.div>

          {/* Investor Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-white/80">Инвесторам</h4>
            <ul className="space-y-2.5 text-sm text-white/60 list-none p-0 m-0">
              <li>
                <a href="#investor-deck" className="hover:text-accent-light transition-colors no-underline text-white/60">
                  Питч-дек
                </a>
              </li>
              <li>
                <a href="#metrics" className="hover:text-accent-light transition-colors no-underline text-white/60">
                  Деревья метрик
                </a>
              </li>
              <li>
                <a href="#financials" className="hover:text-accent-light transition-colors no-underline text-white/60">
                  Финансовый прогноз
                </a>
              </li>
              <li>
                <a href="#market" className="hover:text-accent-light transition-colors no-underline text-white/60">
                  Рыночные аналоги
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <span>&copy; 2026 AI Ecosystem. Все права защищены.</span>
          <span>Запрос: 150 млн ₽ на 12 месяцев</span>
        </div>
      </div>
    </footer>
  );
}
