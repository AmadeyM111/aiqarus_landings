import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from 'recharts';
import { TrendingUp, TrendingDown, Target } from 'lucide-react';
import { revenueProjection, revenueSegments, kpiCards } from '../data/mockData';

function KpiCard({
  label,
  value,
  change,
  index,
}: {
  label: string;
  value: string;
  change: number | null;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="bg-white rounded-xl border border-border p-5 hover:shadow-lg hover:shadow-primary/5 transition-all"
    >
      <div className="text-sm text-text-secondary mb-1">{label}</div>
      <div className="text-xl font-bold text-text-primary mb-2">{value}</div>
      {change !== null ? (
        <div
          className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
            change >= 0 ? 'bg-positive/10 text-green-700' : 'bg-negative/10 text-red-600'
          }`}
        >
          {change >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {change >= 0 ? '+' : ''}{change}%
        </div>
      ) : (
        <div className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full bg-primary/10 text-primary">
          <Target size={12} />
          Цель
        </div>
      )}
    </motion.div>
  );
}

export default function FinancialDashboard() {
  return (
    <section id="financials" className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Финансовая аналитика</span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mt-3 mb-4">
            Финансовые цели на 12 месяцев
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Прогноз выручки по трём продуктам, структура доходов и ключевые KPI
          </p>
        </motion.div>

        {/* KPI Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {kpiCards.map((kpi, i) => (
            <KpiCard key={kpi.label} {...kpi} index={i} />
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Revenue Area Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 bg-white rounded-2xl border border-border p-6"
          >
            <h3 className="text-lg font-bold text-text-primary mb-1">Прогноз выручки по продуктам</h3>
            <p className="text-sm text-text-secondary mb-6">Помесячно на 2026, млн ₽</p>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={revenueProjection}>
                <defs>
                  <linearGradient id="gradBookflow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradLawmind" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradProfitai" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#718096' }} />
                <YAxis tick={{ fontSize: 12, fill: '#718096' }} />
                <Tooltip
                  contentStyle={{
                    background: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    fontSize: '13px',
                  }}
                  formatter={(value) => [`${value} млн ₽`, undefined]}
                />
                <Legend
                  verticalAlign="top"
                  align="right"
                  height={36}
                  iconType="circle"
                  wrapperStyle={{ fontSize: '12px' }}
                />
                <Area
                  type="monotone"
                  dataKey="bookflow"
                  name="BookFlow"
                  stroke="#6366f1"
                  strokeWidth={2.5}
                  fill="url(#gradBookflow)"
                  stackId="1"
                />
                <Area
                  type="monotone"
                  dataKey="lawmind"
                  name="LawMind"
                  stroke="#0ea5e9"
                  strokeWidth={2.5}
                  fill="url(#gradLawmind)"
                  stackId="1"
                />
                <Area
                  type="monotone"
                  dataKey="profitai"
                  name="ProfitAI"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  fill="url(#gradProfitai)"
                  stackId="1"
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Segment Pie Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-2xl border border-border p-6"
          >
            <h3 className="text-lg font-bold text-text-primary mb-1">Структура выручки</h3>
            <p className="text-sm text-text-secondary mb-4">По сегментам, %</p>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={revenueSegments}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {revenueSegments.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    fontSize: '13px',
                  }}
                  formatter={(value) => [`${value}%`, '']}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-1 gap-y-1.5 mt-2">
              {revenueSegments.map((seg) => (
                <div key={seg.name} className="flex items-center gap-2 text-xs">
                  <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: seg.color }} />
                  <span className="text-text-secondary truncate">{seg.name}</span>
                  <span className="ml-auto font-semibold text-text-primary">{seg.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Total Revenue Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-6 bg-white rounded-2xl border border-border p-6"
        >
          <h3 className="text-lg font-bold text-text-primary mb-1">Совокупная выручка по месяцам</h3>
          <p className="text-sm text-text-secondary mb-6">Суммарно по всем продуктам, млн ₽</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={revenueProjection}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#718096' }} />
              <YAxis tick={{ fontSize: 12, fill: '#718096' }} />
              <Tooltip
                contentStyle={{
                  background: '#fff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '13px',
                }}
                formatter={(value) => [`${value} млн ₽`, undefined]}
              />
              <Bar dataKey="total" name="Общая выручка" radius={[6, 6, 0, 0]}>
                {revenueProjection.map((entry, i) => (
                  <Cell
                    key={`cell-${i}`}
                    fill={entry.total > 35 ? '#10b981' : entry.total > 20 ? '#0ea5e9' : '#6366f1'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </section>
  );
}
