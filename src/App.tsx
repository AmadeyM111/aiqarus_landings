import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import MetricsTree from './components/MetricsTree';
import FinancialDashboard from './components/FinancialDashboard';
import InvestorDeck from './components/InvestorDeck';
import MarketComparison from './components/MarketComparison';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <MetricsTree />
        <FinancialDashboard />
        <InvestorDeck />
        <MarketComparison />
      </main>
      <Footer />
    </>
  );
}
