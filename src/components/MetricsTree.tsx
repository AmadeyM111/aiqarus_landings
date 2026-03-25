import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Star } from 'lucide-react';
import { productMetrics, metricTypes, type MetricNode } from '../data/mockData';

function TreeNode({
  node,
  depth = 0,
  index = 0,
  color,
}: {
  node: MetricNode;
  depth?: number;
  index?: number;
  color: string;
}) {
  const [expanded, setExpanded] = useState(depth < 1);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className={depth > 0 ? 'ml-5 md:ml-8' : ''}>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        onClick={() => hasChildren && setExpanded(!expanded)}
        className={`flex items-center gap-3 p-3 md:p-4 rounded-xl mb-2 transition-all ${
          hasChildren ? 'cursor-pointer' : ''
        } ${
          node.isNorthStar
            ? 'text-white shadow-lg'
            : 'bg-white border border-border hover:shadow-md'
        }`}
        style={
          node.isNorthStar
            ? { background: `linear-gradient(135deg, ${color}, ${color}cc)` }
            : undefined
        }
      >
        {hasChildren ? (
          <motion.div animate={{ rotate: expanded ? 90 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronRight
              size={16}
              className={node.isNorthStar ? 'text-white/70' : 'text-text-secondary'}
            />
          </motion.div>
        ) : (
          <div className="w-4 flex justify-center">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
          </div>
        )}

        {node.isNorthStar && <Star size={16} className="text-amber-300 shrink-0" />}

        <div className="flex-1 min-w-0">
          <div
            className={`font-medium text-sm md:text-base ${
              node.isNorthStar ? 'text-white' : 'text-text-primary'
            }`}
          >
            {node.isNorthStar && (
              <span className="text-xs font-normal opacity-75 mr-2">NORTH STAR</span>
            )}
            {node.name}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span
            className={`font-bold text-sm md:text-base font-mono ${
              node.isNorthStar ? 'text-white' : 'text-text-primary'
            }`}
          >
            {node.value}
          </span>
          {node.target && (
            <span
              className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${
                node.isNorthStar
                  ? 'bg-white/20 text-white'
                  : ''
              }`}
              style={
                !node.isNorthStar ? { background: `${color}15`, color } : undefined
              }
            >
              цель {node.target}
            </span>
          )}
        </div>
      </motion.div>

      <AnimatePresence>
        {expanded && hasChildren && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="relative">
              <div
                className="absolute left-3 md:left-4 top-0 bottom-4 w-px opacity-30"
                style={{ background: color }}
              />
              <div className="relative z-10">
                {node.children!.map((child, i) => (
                  <TreeNode key={child.name} node={child} depth={depth + 1} index={i} color={color} />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function MetricsTree() {
  const [activeProduct, setActiveProduct] = useState(0);

  return (
    <section id="metrics" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Product Metrics</span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mt-3 mb-4">
            Деревья метрик
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Иерархия ключевых показателей: 1 North Star + Level 2 + диагностические Level 3 метрики
          </p>
        </motion.div>

        {/* Product tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {productMetrics.map((pm, i) => (
            <button
              key={pm.productId}
              onClick={() => setActiveProduct(i)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all border ${
                activeProduct === i
                  ? 'text-white shadow-lg border-transparent'
                  : 'bg-white text-text-secondary border-border hover:border-gray-300'
              }`}
              style={
                activeProduct === i
                  ? { background: pm.color, borderColor: pm.color }
                  : undefined
              }
            >
              {pm.productName}
            </button>
          ))}
        </div>

        {/* Tree */}
        <motion.div
          key={activeProduct}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-surface rounded-2xl p-4 md:p-8 border border-border"
        >
          <TreeNode
            node={productMetrics[activeProduct].tree}
            color={productMetrics[activeProduct].color}
          />
        </motion.div>

        {/* Metric Types legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12"
        >
          <h3 className="text-lg font-bold text-text-primary mb-4 text-center">Типы метрик успеха</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {metricTypes.map((mt) => (
              <div
                key={mt.type}
                className="flex items-start gap-3 bg-white border border-border rounded-xl px-4 py-3"
              >
                <div
                  className="w-2 h-2 rounded-full shrink-0 mt-1.5"
                  style={{ background: mt.color }}
                />
                <div>
                  <div className="text-sm font-semibold text-text-primary">{mt.type}</div>
                  <div className="text-xs text-text-secondary">{mt.description}</div>
                  <div className="text-[11px] text-text-secondary mt-1 italic">{mt.examples}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
