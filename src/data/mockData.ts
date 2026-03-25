// ─── Products ───────────────────────────────────────────────

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  audience: string;
  monetisation: string;
  northStar: string;
  northStarTarget: string;
  plan2026: string;
  icon: string;
  color: string;
  colorLight: string;
  metrics: { label: string; value: string }[];
  tags: string[];
}

export const products: Product[] = [
  {
    id: 'bookflow',
    name: 'BookFlow',
    tagline: 'Умная подписка на книги с персональными подборками',
    description:
      'Пользователь проходит короткий тест по вкусам и целям (саморазвитие / AI / продуктология). Каждый месяц получает 2 бумажные + 4 аудиокниги точно под свои интересы. Дополнительно — короткие саммари и обсуждения в клубе.',
    audience: 'B2C, любители нон-фикшн, EdTech-аудитория',
    monetisation: '990 ₽/мес подписка',
    northStar: 'Retention 4-го месяца',
    northStarTarget: '>70%',
    plan2026: 'Полный переход в EdTech-платформу (курсы + AI-коуч)',
    icon: '📚',
    color: '#6366f1',
    colorLight: '#818cf8',
    metrics: [
      { label: 'LTV/CAC', value: '>3.5x' },
      { label: 'ARPU', value: '1 200 ₽' },
      { label: 'Churn M1', value: '<15%' },
      { label: 'Books/user/мес', value: '3.2' },
    ],
    tags: ['EdTech', 'AI-подборки', 'Подписка', 'Контент'],
  },
  {
    id: 'lawmind',
    name: 'LawMind',
    tagline: 'AI-юрист для малого бизнеса',
    description:
      'Загружаешь договоры, уставы, претензии — получаешь готовые правки, риски и шаблоны ответов за 30 секунд. Все ответы с ссылками на конкретные статьи закона РФ.',
    audience: 'ИП и ООО до 50 человек',
    monetisation: '4 900 ₽/мес безлимит',
    northStar: '% договоров без юриста',
    northStarTarget: '>80%',
    plan2026: 'Выход на средний бизнес + интеграции 1С/CRM',
    icon: '⚖️',
    color: '#0ea5e9',
    colorLight: '#38bdf8',
    metrics: [
      { label: 'Accuracy', value: '>92%' },
      { label: 'Churn', value: '<8%' },
      { label: 'W1 Retention', value: '>65%' },
      { label: 'Queries/day', value: '12.4' },
    ],
    tags: ['LegalTech', 'AI/RAG', 'B2B', 'SaaS'],
  },
  {
    id: 'profitai',
    name: 'ProfitAI',
    tagline: 'AI-операционный директор для убыточных компаний',
    description:
      'Анализирует все данные (1С, CRM, склад, логистика) и за 1 неделю выдаёт план по сокращению убытков на 25–40%. Автоматическое выявление скрытых потерь, оптимизация закупок и штатного расписания.',
    audience: 'Средний бизнес с убытками / низкой маржинальностью',
    monetisation: 'Success fee 15% от сэкономленных денег',
    northStar: 'ROI клиента за 90 дней',
    northStarTarget: '>300%',
    plan2026: 'Масштабирование на 50+ компаний в год',
    icon: '📊',
    color: '#10b981',
    colorLight: '#34d399',
    metrics: [
      { label: 'Cost reduction', value: '>25%' },
      { label: 'Payback', value: '<3 мес' },
      { label: 'CSAT', value: '>4.6' },
      { label: 'Impl. rate', value: '>78%' },
    ],
    tags: ['AI/ML', 'Enterprise', 'Автоматизация', '1С'],
  },
];

// ─── Metrics Trees ──────────────────────────────────────────

export interface MetricNode {
  name: string;
  value?: string;
  target?: string;
  isNorthStar?: boolean;
  children?: MetricNode[];
}

export interface ProductMetrics {
  productId: string;
  productName: string;
  color: string;
  tree: MetricNode;
}

export const productMetrics: ProductMetrics[] = [
  {
    productId: 'bookflow',
    productName: 'BookFlow',
    color: '#6366f1',
    tree: {
      name: 'Retention 4-го месяца',
      value: '72%',
      target: '>70%',
      isNorthStar: true,
      children: [
        {
          name: 'Month 1 Retention',
          value: '85%',
          children: [
            { name: 'Test completion rate', value: '91%' },
            { name: 'First delivery time', value: '2.3 дня' },
          ],
        },
        {
          name: 'Books consumed / user / мес',
          value: '3.2',
          children: [
            { name: 'Personalized match score', value: '87%' },
            { name: 'Audio completion rate', value: '68%' },
          ],
        },
        {
          name: 'Subscription renewal rate',
          value: '78%',
          children: [
            { name: 'Churn reasons (exit survey)', value: '62% cost' },
            { name: 'Club engagement rate', value: '34%' },
          ],
        },
      ],
    },
  },
  {
    productId: 'lawmind',
    productName: 'LawMind',
    color: '#0ea5e9',
    tree: {
      name: '% договоров без юриста',
      value: '83%',
      target: '>80%',
      isNorthStar: true,
      children: [
        {
          name: 'Answer Accuracy',
          value: '93.1%',
          children: [
            { name: 'Hallucination rate', value: '2.4%' },
            { name: 'Source citation usage', value: '97%' },
          ],
        },
        {
          name: 'Time saved / week',
          value: '8.5 часов',
          children: [
            { name: 'Avg response time', value: '28 сек' },
            { name: 'Avg queries / user / day', value: '12.4' },
          ],
        },
        {
          name: 'Week 1 Retention',
          value: '67%',
          children: [
            { name: 'Paid conversion from trial', value: '24%' },
            { name: 'Onboarding completion', value: '81%' },
          ],
        },
      ],
    },
  },
  {
    productId: 'profitai',
    productName: 'ProfitAI',
    color: '#10b981',
    tree: {
      name: 'ROI за 90 дней',
      value: '340%',
      target: '>300%',
      isNorthStar: true,
      children: [
        {
          name: 'Cost reduction %',
          value: '31%',
          children: [
            { name: 'Identified savings opportunities', value: '47 / client' },
            { name: '% recommendations implemented', value: '78%' },
          ],
        },
        {
          name: 'Implementation time',
          value: '6.2 дня',
          children: [
            { name: 'Data integration success rate', value: '94%' },
            { name: '1С/CRM connection time', value: '1.8 дня' },
          ],
        },
        {
          name: 'Payback period',
          value: '2.1 мес',
          children: [
            { name: 'Client satisfaction (CSAT)', value: '4.7/5' },
            { name: 'Repeat engagement rate', value: '62%' },
          ],
        },
      ],
    },
  },
];

// ─── Success Metrics Framework ──────────────────────────────

export interface MetricType {
  type: string;
  description: string;
  examples: string;
  color: string;
}

export const metricTypes: MetricType[] = [
  { type: 'North Star', description: 'Главный успех продукта', examples: 'Retention 4-го месяца, ROI за 90 дней', color: '#6366f1' },
  { type: 'Activation', description: 'Первый "вау"-момент', examples: 'Первый полезный ответ, первая покупка', color: '#0ea5e9' },
  { type: 'Retention', description: 'Удержание', examples: 'Day 7, Week 4, Month 3 Retention', color: '#10b981' },
  { type: 'Engagement', description: 'Глубина использования', examples: 'Sessions/week, Books read, Queries/day', color: '#f59e0b' },
  { type: 'Revenue', description: 'Деньги', examples: 'ARPU, LTV, Conversion to paid', color: '#ef4444' },
  { type: 'Efficiency', description: 'Качество и скорость', examples: 'Accuracy >90%, Latency <2s, Time saved', color: '#8b5cf6' },
];

// ─── Financials ─────────────────────────────────────────────

export interface RevenueData {
  month: string;
  bookflow: number;
  lawmind: number;
  profitai: number;
  total: number;
}

export const revenueProjection: RevenueData[] = [
  { month: 'Янв', bookflow: 4.2, lawmind: 2.8, profitai: 1.5, total: 8.5 },
  { month: 'Фев', bookflow: 5.1, lawmind: 3.5, profitai: 2.2, total: 10.8 },
  { month: 'Мар', bookflow: 6.0, lawmind: 4.1, profitai: 3.8, total: 13.9 },
  { month: 'Апр', bookflow: 7.2, lawmind: 5.0, profitai: 4.5, total: 16.7 },
  { month: 'Май', bookflow: 8.1, lawmind: 5.8, profitai: 5.9, total: 19.8 },
  { month: 'Июн', bookflow: 9.4, lawmind: 6.5, profitai: 7.2, total: 23.1 },
  { month: 'Июл', bookflow: 10.2, lawmind: 7.4, profitai: 8.1, total: 25.7 },
  { month: 'Авг', bookflow: 11.5, lawmind: 8.2, profitai: 9.5, total: 29.2 },
  { month: 'Сен', bookflow: 12.8, lawmind: 9.1, profitai: 11.0, total: 32.9 },
  { month: 'Окт', bookflow: 13.5, lawmind: 10.0, profitai: 12.8, total: 36.3 },
  { month: 'Ноя', bookflow: 14.8, lawmind: 11.2, profitai: 14.5, total: 40.5 },
  { month: 'Дек', bookflow: 16.0, lawmind: 12.5, profitai: 16.8, total: 45.3 },
];

export interface SegmentData {
  name: string;
  value: number;
  color: string;
}

export const revenueSegments: SegmentData[] = [
  { name: 'BookFlow подписки', value: 38, color: '#6366f1' },
  { name: 'BookFlow EdTech', value: 7, color: '#818cf8' },
  { name: 'LawMind SaaS', value: 28, color: '#0ea5e9' },
  { name: 'LawMind enterprise', value: 5, color: '#38bdf8' },
  { name: 'ProfitAI success fee', value: 18, color: '#10b981' },
  { name: 'ProfitAI консалтинг', value: 4, color: '#34d399' },
];

export const kpiCards = [
  { label: 'Выручка 12 мес (цель)', value: '180–220M ₽', change: null },
  { label: 'Retention (все продукты)', value: '+40%', change: 40 },
  { label: 'Churn (цель)', value: '<10%', change: -12 },
  { label: 'CAC payback', value: '<4 мес', change: null },
  { label: 'LTV/CAC (BookFlow)', value: '>3.5x', change: 22 },
  { label: 'Accuracy (LawMind)', value: '>92%', change: 8 },
];

// ─── Investor Deck ──────────────────────────────────────────

export interface Slide {
  id: number;
  title: string;
  content: string[];
  accent?: string;
}

export const investorSlides: Slide[] = [
  {
    id: 1,
    title: 'Три ветви роста: от контента к AI-трансформации бизнеса',
    content: ['Экосистема AI-продуктов для B2C и B2B сегментов'],
  },
  {
    id: 2,
    title: 'Vision компании',
    content: [
      'Начинаем с потребительского контента (BookFlow)',
      'Переходим в EdTech с AI-персонализацией',
      'Масштабируемся в B2B: юриспруденция + автоматизация убыточных компаний',
      'Единая AI-инфраструктура (RAG + CoT) снижает затраты на 40%',
    ],
  },
  {
    id: 3,
    title: 'Синергия между ветвями',
    content: [
      'BookFlow → генерирует лиды и данные для AI-обучения',
      'LawMind + ProfitAI → высокомаржинальные B2B контракты',
      'Единая AI-инфраструктура снижает затраты на разработку на 40%',
      'Кросс-продажи между продуктами увеличивают LTV на 60%',
    ],
  },
  {
    id: 4,
    title: 'Roadmap 2026',
    content: [
      'Q1–Q2: BookFlow → EdTech-платформа + LawMind MVP 2.0',
      'Q3–Q4: ProfitAI запуск + интеграция всех трёх продуктов',
      'Единая подписка на экосистему к концу 2026',
    ],
  },
  {
    id: 5,
    title: 'Запрос: 150 млн ₽ на 12 месяцев',
    content: [
      'Команда: +8 человек (ML-инженеры, продукт, продажи)',
      'Маркетинг и продажи: привлечение первых 10K платящих клиентов',
      'Дообучение моделей: RAG pipeline + domain-specific fine-tuning',
    ],
    accent: 'Готовы ответить на вопросы',
  },
];

// ─── Market ─────────────────────────────────────────────────

export interface MarketCompany {
  name: string;
  description: string;
  segment: 'ai' | 'edtech' | 'legaltech';
  metric: string;
}

export const marketCompanies: MarketCompany[] = [
  // AI
  { name: 'OpenAI', description: 'Лидер генеративного AI', segment: 'ai', metric: '$840B valuation' },
  { name: 'Anthropic', description: 'Safety-focused модели', segment: 'ai', metric: '$380B valuation' },
  { name: 'Perplexity AI', description: 'AI-поиск', segment: 'ai', metric: '$24B valuation' },
  { name: 'ElevenLabs', description: 'Voice AI', segment: 'ai', metric: '$11B, $200M ARR' },
  // EdTech
  { name: 'Duolingo', description: 'AI-чатботы для языков', segment: 'edtech', metric: '>$10B valuation' },
  { name: 'MagicSchool AI', description: 'AI для учителей', segment: 'edtech', metric: 'Fastest growing' },
  { name: 'Sana Labs', description: 'AI корпоративное обучение', segment: 'edtech', metric: '$250M valuation' },
  { name: 'Quizlet', description: 'AI для экзаменов', segment: 'edtech', metric: '60M+ пользователей' },
  // LegalTech
  { name: 'Harvey AI', description: 'AI-юрист для крупных фирм', segment: 'legaltech', metric: '$1.5B+, $80M funding' },
  { name: 'CoCounsel', description: 'AI legal research (Thomson Reuters)', segment: 'legaltech', metric: 'Enterprise leader' },
  { name: 'Spellbook', description: 'AI review контрактов', segment: 'legaltech', metric: 'GPT-powered' },
  { name: 'LawGeex', description: 'Автоанализ и redlining контрактов', segment: 'legaltech', metric: 'B2B SaaS' },
];

// ─── Team Stats (Hero) ─────────────────────────────────────

export const heroStats = [
  { label: 'Продуктов', value: '3' },
  { label: 'AI-моделей', value: 'RAG + CoT' },
  { label: 'Цель 12 мес', value: '180–220M ₽' },
  { label: 'Запрос', value: '150M ₽' },
];
