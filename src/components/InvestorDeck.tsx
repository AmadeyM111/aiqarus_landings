import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Presentation, CheckCircle } from 'lucide-react';
import { investorSlides, products } from '../data/mockData';

export default function InvestorDeck() {
  const [current, setCurrent] = useState(0);
  const slide = investorSlides[current];
  const total = investorSlides.length;

  return (
    <section id="investor-deck" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Investor Deck</span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mt-3 mb-4">
            Презентация для инвесторов
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            10-минутный питч: vision, три продукта, синергия, финансы и запрос
          </p>
        </motion.div>

        {/* Slide viewer */}
        <div className="bg-gradient-to-br from-primary-dark via-primary to-primary-light rounded-2xl overflow-hidden shadow-2xl shadow-primary/20">
          {/* Slide header */}
          <div className="px-6 py-3 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-2 text-white/60 text-xs">
              <Presentation size={14} />
              Слайд {current + 1} из {total}
            </div>
            <div className="flex gap-1">
              {investorSlides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === current ? 'bg-white w-6' : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Slide content */}
          <div className="relative min-h-[400px] md:min-h-[460px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
                className="w-full px-8 md:px-16 py-12"
              >
                {/* Slide number */}
                <div className="text-6xl md:text-8xl font-extrabold text-white/5 absolute top-6 right-8 select-none">
                  {String(slide.id).padStart(2, '0')}
                </div>

                <h3 className="text-2xl md:text-4xl font-bold text-white mb-8 leading-tight max-w-3xl">
                  {slide.title}
                </h3>

                <ul className="space-y-4 max-w-2xl">
                  {slide.content.map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.1 }}
                      className="flex items-start gap-3 text-white/80 text-base md:text-lg"
                    >
                      <CheckCircle size={18} className="shrink-0 mt-1 text-accent-light" />
                      {item}
                    </motion.li>
                  ))}
                </ul>

                {/* Product cards on slide 1 */}
                {slide.id === 1 && (
                  <div className="grid md:grid-cols-3 gap-4 mt-10">
                    {products.map((p) => (
                      <div
                        key={p.id}
                        className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/10 px-4 py-3"
                      >
                        <div className="text-2xl mb-1">{p.icon}</div>
                        <div className="text-white font-semibold text-sm">{p.name}</div>
                        <div className="text-white/50 text-xs">{p.tagline}</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Accent call-out */}
                {slide.accent && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-10 inline-flex items-center gap-2 px-6 py-3 bg-accent/20 border border-accent/40 rounded-xl text-accent-light font-semibold text-lg"
                  >
                    {slide.accent}
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Nav arrows */}
            <button
              onClick={() => setCurrent(Math.max(0, current - 1))}
              disabled={current === 0}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-20 flex items-center justify-center text-white transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => setCurrent(Math.min(total - 1, current + 1))}
              disabled={current === total - 1}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-20 flex items-center justify-center text-white transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
