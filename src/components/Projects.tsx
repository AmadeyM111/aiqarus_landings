import { motion } from 'framer-motion';
import { Target, Users, CreditCard, Rocket, ArrowRight } from 'lucide-react';
import { products, type Product } from '../data/mockData';

function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group bg-white rounded-2xl border border-border overflow-hidden hover:shadow-2xl hover:shadow-black/5 transition-all duration-500 hover:-translate-y-2 flex flex-col"
    >
      {/* Header with gradient */}
      <div
        className="px-6 pt-6 pb-4"
        style={{
          background: `linear-gradient(135deg, ${product.color}08 0%, ${product.color}15 100%)`,
        }}
      >
        <div className="flex items-start justify-between mb-3">
          <div className="text-4xl">{product.icon}</div>
          <div
            className="px-3 py-1 rounded-full text-xs font-bold text-white"
            style={{ background: product.color }}
          >
            North Star: {product.northStarTarget}
          </div>
        </div>
        <h3 className="text-2xl font-bold text-text-primary mb-1">{product.name}</h3>
        <p className="text-sm font-medium" style={{ color: product.color }}>
          {product.tagline}
        </p>
      </div>

      {/* Body */}
      <div className="px-6 py-5 flex-1 flex flex-col">
        <p className="text-sm text-text-secondary leading-relaxed mb-5">
          {product.description}
        </p>

        {/* Key info */}
        <div className="space-y-3 mb-5">
          <div className="flex items-start gap-2.5 text-sm">
            <Users size={15} className="shrink-0 mt-0.5 text-text-secondary" />
            <div>
              <span className="text-text-secondary">Аудитория: </span>
              <span className="text-text-primary font-medium">{product.audience}</span>
            </div>
          </div>
          <div className="flex items-start gap-2.5 text-sm">
            <CreditCard size={15} className="shrink-0 mt-0.5 text-text-secondary" />
            <div>
              <span className="text-text-secondary">Монетизация: </span>
              <span className="text-text-primary font-medium">{product.monetisation}</span>
            </div>
          </div>
          <div className="flex items-start gap-2.5 text-sm">
            <Target size={15} className="shrink-0 mt-0.5 text-text-secondary" />
            <div>
              <span className="text-text-secondary">North Star: </span>
              <span className="text-text-primary font-medium">
                {product.northStar} {product.northStarTarget}
              </span>
            </div>
          </div>
          <div className="flex items-start gap-2.5 text-sm">
            <Rocket size={15} className="shrink-0 mt-0.5 text-text-secondary" />
            <div>
              <span className="text-text-secondary">План 2026: </span>
              <span className="text-text-primary font-medium">{product.plan2026}</span>
            </div>
          </div>
        </div>

        {/* Metrics grid */}
        <div className="grid grid-cols-2 gap-2 mb-5 mt-auto">
          {product.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-lg px-3 py-2 text-center"
              style={{ background: `${product.color}08` }}
            >
              <div className="text-lg font-bold text-text-primary">{m.value}</div>
              <div className="text-[11px] text-text-secondary">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-md text-[11px] font-medium"
              style={{ background: `${product.color}10`, color: product.color }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Footer link */}
      <div
        className="px-6 py-3 border-t border-border flex items-center justify-between text-sm font-medium transition-colors cursor-pointer group-hover:bg-surface"
        style={{ color: product.color }}
      >
        <span>Подробнее о метриках</span>
        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="products" className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Портфель продуктов</span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mt-3 mb-4">
            Три ветви роста
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Экосистема AI-продуктов: от потребительского контента через EdTech к B2B-автоматизации бизнеса
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
