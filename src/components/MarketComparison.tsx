import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { marketCompanies } from '../data/mockData';

const segments = [
  { key: 'ai' as const, label: 'AI-лидеры', color: '#8b5cf6', description: 'Генеративный AI, модели, инфраструктура' },
  { key: 'edtech' as const, label: 'AI-EdTech', color: '#6366f1', description: 'AI для образования и обучения' },
  { key: 'legaltech' as const, label: 'LegalTech AI', color: '#0ea5e9', description: 'AI для юридической сферы' },
];

export default function MarketComparison() {
  return (
    <section id="market" className="py-24 bg-surface">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Рынок</span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mt-3 mb-4">
            Аналоги и ориентиры
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Успешные AI-компании в смежных сегментах. Все активно используют RAG + CoT и персонализацию
          </p>
        </motion.div>

        <div className="space-y-10">
          {segments.map((seg, si) => (
            <motion.div
              key={seg.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: si * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full" style={{ background: seg.color }} />
                <h3 className="text-lg font-bold text-text-primary">{seg.label}</h3>
                <span className="text-sm text-text-secondary">— {seg.description}</span>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {marketCompanies
                  .filter((c) => c.segment === seg.key)
                  .map((company, ci) => (
                    <motion.div
                      key={company.name}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: si * 0.1 + ci * 0.05 }}
                      className="bg-white rounded-xl border border-border p-4 hover:shadow-md transition-all group"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-bold text-text-primary text-sm">{company.name}</h4>
                        <ExternalLink
                          size={12}
                          className="text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-0.5"
                        />
                      </div>
                      <p className="text-xs text-text-secondary mb-2">{company.description}</p>
                      <div
                        className="inline-flex px-2 py-0.5 rounded-full text-[11px] font-semibold"
                        style={{ background: `${seg.color}10`, color: seg.color }}
                      >
                        {company.metric}
                      </div>
                    </motion.div>
                  ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 bg-white rounded-xl border border-border p-6 text-center"
        >
          <p className="text-sm text-text-secondary">
            <strong className="text-text-primary">Наше позиционирование:</strong> Мы объединяем три вертикали
            (EdTech + LegalTech + AI-автоматизация) в единую экосистему с общей AI-инфраструктурой —
            это уникальное сочетание на российском рынке
          </p>
        </motion.div>
      </div>
    </section>
  );
}
