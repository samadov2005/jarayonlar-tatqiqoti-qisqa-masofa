import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import './HomePage.css';

function HomePage() {
  const { isDark, colors } = useTheme();

  const features = [
    {
      icon: '📚',
      title: 'O\'quv kursi',
      description: 'Transport masalasini bosqichma-bosqich o\'rganing',
      link: '/learn',
      color: 'blue'
    },
    {
      icon: '🧮',
      title: 'Masala yechuvchisi',
      description: 'Avtomatik algoritmlar yordamida tez va aniq yechim oling',
      link: '/solver',
      color: 'purple'
    },
    {
      icon: '📖',
      title: 'Batafsil qo\'llanma',
      description: 'To\'liq o\'quv materiallari, video va misollar',
      link: '/guide',
      color: 'green'
    }
  ];

  return (
    <main className="home">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title" style={{ color: colors.text }}>
            <span>Transport masalasi —</span>
            <span className="gradient-text"> o'rganish va yechish</span>
          </h1>
          <p className="hero-subtitle" style={{ color: colors.textSecondary }}>
            Operatsiyalar tadqiqotining transport masalasini bosqichma-bosqich o'rganing va onlayn yeching
          </p>
          <div className="hero-buttons">
            <Link to="/solver" className="btn btn-primary">
              Masala yechish <ArrowRight size={20} />
            </Link>
            <Link to="/learn" className="btn btn-secondary">
              O'rganish
            </Link>
          </div>
        </div>
        <div className="hero-animation">
          <div className="floating-card card-1">📦</div>
          <div className="floating-card card-2">🚚</div>
          <div className="floating-card card-3">🏭</div>
        </div>
      </section>

      <section className="features-section" style={{
        background: isDark 
          ? 'rgba(30, 41, 59, 0.3)' 
          : 'rgba(248, 249, 250, 0.8)',
        border: `1px solid ${colors.border}`
      }}>
        <h2 className="section-title" style={{ color: colors.text }}>Asosiy xususiyatlar</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <Link key={index} to={feature.link} className="feature-card" style={{
              background: isDark 
                ? 'rgba(30, 41, 59, 0.5)' 
                : 'rgba(255, 255, 255, 0.8)',
              border: `1px solid ${colors.border}`
            }}>
              <div className={`feature-icon ${feature.color}`}>
                {feature.icon}
              </div>
              <h3 style={{ color: colors.text }}>{feature.title}</h3>
              <p style={{ color: colors.textSecondary }}>{feature.description}</p>
              <span className="feature-arrow" style={{ color: colors.primary }}>
                <ArrowRight size={18} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="algorithms-section" style={{
        background: isDark 
          ? 'transparent' 
          : 'transparent'
      }}>
        <h2 className="section-title" style={{ color: colors.text }}>Qo'llaniladigan algoritmlar</h2>
        <div className="algorithms-list">
          <div className="algo-item" style={{
            background: isDark 
              ? 'rgba(30, 41, 59, 0.4)' 
              : 'rgba(248, 249, 250, 0.8)',
            border: `1px solid ${colors.border}`
          }}>
            <div className="algo-number" style={{
              background: isDark
                ? 'linear-gradient(135deg, #00d4ff, #00b8ff)'
                : 'linear-gradient(135deg, #0084ff, #0066cc)'
            }}>1</div>
            <div className="algo-content">
              <h4 style={{ color: colors.text }}>North-West Corner usuli</h4>
              <p style={{ color: colors.textSecondary }}>Eng sodda va tezkor usul. Chap tepa hujrayadan boshlaydi.</p>
            </div>
          </div>
          <div className="algo-item" style={{
            background: isDark
              ? 'rgba(30, 41, 59, 0.4)'
              : 'rgba(248, 249, 250, 0.8)',
            border: `1px solid ${colors.border}`
          }}>
            <div className="algo-number" style={{
              background: isDark
                ? 'linear-gradient(135deg, #00d4ff, #00b8ff)'
                : 'linear-gradient(135deg, #0084ff, #0066cc)'
            }}>2</div>
            <div className="algo-content">
              <h4 style={{ color: colors.text }}>Minimal xarajat usuli</h4>
              <p style={{ color: colors.textSecondary }}>Eng kichik xarajatli hujayradan boshlab taqsimlaydi.</p>
            </div>
          </div>
          <div className="algo-item" style={{
            background: isDark 
              ? 'rgba(30, 41, 59, 0.4)' 
              : 'rgba(248, 249, 250, 0.8)',
            border: `1px solid ${colors.border}`
          }}>
            <div className="algo-number" style={{
              background: isDark
                ? 'linear-gradient(135deg, #00d4ff, #00b8ff)'
                : 'linear-gradient(135deg, #0084ff, #0066cc)'
            }}>3</div>
            <div className="algo-content">
              <h4 style={{ color: colors.text }}>Vogel yondashish usuli</h4>
              <p style={{ color: colors.textSecondary }}>Eng yaxshi natija beradigan aniq algoritm.</p>
            </div>
          </div>
          <div className="algo-item" style={{
            background: isDark 
              ? 'rgba(30, 41, 59, 0.4)' 
              : 'rgba(248, 249, 250, 0.8)',
            border: `1px solid ${colors.border}`
          }}>
            <div className="algo-number" style={{
              background: isDark
                ? 'linear-gradient(135deg, #00d4ff, #00b8ff)'
                : 'linear-gradient(135deg, #0084ff, #0066cc)'
            }}>4</div>
            <div className="algo-content">
              <h4 style={{ color: colors.text }}>Optimalligi tekshirish va MODI usuli</h4>
              <p style={{ color: colors.textSecondary }}>Yechimning maqsadga muvofiqligini tekshiradi.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section" style={{
        background: isDark
          ? 'linear-gradient(135deg, rgba(0, 212, 255, 0.15), rgba(255, 149, 0, 0.15))'
          : 'linear-gradient(135deg, rgba(0, 132, 255, 0.1), rgba(255, 117, 0, 0.1))',
        border: `1px solid ${colors.primary}50`
      }}>
        <h2 style={{ color: colors.text }}>Hoziroq sinab ko'ring!</h2>
        <p style={{ color: colors.textSecondary }}>North-West, minimal xarajat, Vogel va MODI usullari bilan transport masalasini yeching</p>
        <Link to="/solver" className="btn btn-gradient">
          Masala yechishni boshlash <Zap size={20} />
        </Link>
      </section>
    </main>
  );
}

export default HomePage;
