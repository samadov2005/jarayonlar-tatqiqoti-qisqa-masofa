import React, { useState } from 'react';
import { Download, BookOpen, Code, Play } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import './GuidePage.css';

const GuidePage = () => {
  const { isDark, colors } = useTheme();
  const [selectedVideo, setSelectedVideo] = useState(null);

  const videoLessons = [
    { id: 1, title: 'Transport masalasiga kirish (LP)', description: "Transport masalasining LP ko'rinishda ifodalanishi va asosiy tushunchalar.", duration: '6:41', thumbnail: '📦', url: 'https://www.youtube.com/embed/WZIyL6pcItY' },
    { id: 2, title: 'North-West Corner usuli', description: "Boshlang'ich yechimni tez topish — shimoli-g'arbiy burchak usuli.", duration: '13:12', thumbnail: '🎯', url: 'https://www.youtube.com/embed/9BGFSDAcEMA' },
    { id: 3, title: "Vogel's Approximation usuli", description: "Jarima asosida aniqroq boshlang'ich yechim topish.", duration: '9:21', thumbnail: '📊', url: 'https://www.youtube.com/embed/LJfrptTNuis' },
    { id: 4, title: 'MODI usuli bilan optimallik tekshirish', description: 'u-v usuli yordamida yechimning optimalligini tekshirish.', duration: '12:55', thumbnail: '✅', url: 'https://www.youtube.com/embed/svIa74VyXOo' },
    { id: 5, title: 'Transport masalasini to\'liq yechish', description: "Bosidan oxiriga qadar to'liq yechim jarayoni.", duration: '23:31', thumbnail: '🚀', url: 'https://www.youtube.com/embed/EQO72BW4AOk' },
    { id: 6, title: 'MODI va optimal jami xarajat', description: 'Optimal yechimni topish va jami xarajatni hisoblash.', duration: '8:51', thumbnail: '🏆', url: 'https://www.youtube.com/embed/r05tMndo7-8' }
  ];

  const sections = [
    {
      title: "Transport masalasi - ta'rif va asoslari",
      icon: '📦',
      content: `Transport masalasi bir nechta manbaadan bir nechta maqsad joylarga mahsulotni eng kam umumiy xarajat bilan yetkazishni topish muammosidir.\n\nManbalar (sources), Maqsad joylar (destinations), Yetkazilish (supply), Talab (demand), Xarajat (cost), Taqsimlash (allocation).\n\nBalansli masalada jami yetkazilish jami talabga teng bo'ladi.`,
      example: `Misol:\nManbalar: T1(50), T2(40), T3(35)\nMaqsadlar: D1(45), D2(20), D3(30), D4(30)`
    },
    {
      title: "Boshlang'ich yechim - North-West, minimal xarajat & Vogel",
      icon: '🎯',
      content: `North-West Corner: jadvalning chap yuqori burchagidan boshlanadi.\nMinimal xarajat: eng kichik xarajatli hujayradan boshlab taqsimlaydi.\nVogel: har bir qator va ustun uchun jarima hisoblanadi, eng katta jarimada minimal hujayra tanlanadi.`
    },
    {
      title: 'Optimallik tekshirish - MODI',
      icon: '✅',
      content: "MODI (u-v) usuli yordamida u va v qiymatlari topilib, bo'sh hujayralarning reduced costlari hisoblanadi. Agar hammasi >= 0 bo'lsa yechim optimal."
    }
  ];

  const openVideo = (video) => setSelectedVideo(video);
  const closeVideo = () => setSelectedVideo(null);

  return (
    <main className="guide" style={{
      background: isDark ? 'linear-gradient(135deg, #0a0a1f 0%, #1a1a2e 100%)' : 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)',
      color: colors.text
    }}>
      <div className="guide-header">
        <h1>O'quv qo'llanmasi</h1>
        <p style={{ color: colors.textSecondary }}>Transport masalasini nazariyadan amaliyotgacha to'liq o'rganing.</p>
      </div>

      <section className="video-section" style={{ borderTopColor: colors.primary }}>
        <h2 style={{ color: colors.primary }}>Video darsliklar</h2>
        <p className="section-subtitle" style={{ color: colors.textSecondary }}>Transport masalasi bo'yicha tanlangan inglizcha video darslar</p>

        <div className="video-grid">
          {videoLessons.map((video) => (
            <div
              key={video.id}
              className="video-card"
              onClick={() => openVideo(video)}
              style={{ border: `1px solid ${colors.border}`, background: isDark ? 'rgba(30,41,59,0.5)' : 'rgba(255,255,255,0.9)' }}
            >
              <div className="video-thumbnail">
                <span className="thumb-icon">{video.thumbnail}</span>
                <div className="play-button">
                  <Play size={24} style={{ color: colors.primary }} />
                </div>
              </div>
              <div className="video-info">
                <h4 style={{ color: colors.text }}>{video.title}</h4>
                <p style={{ color: colors.textSecondary }}>{video.description}</p>
                <span className="duration" style={{ color: colors.primary }}>⏱ {video.duration}</span>
              </div>
            </div>
          ))}
        </div>

        {selectedVideo && (
          <div className="example-box" style={{ marginTop: 16, borderLeftColor: colors.primary }}>
            <h4 style={{ color: colors.primary }}>{selectedVideo.title}</h4>
            <div style={{ marginTop: 12 }}>
              <iframe
                title={selectedVideo.title}
                width="100%"
                height="400"
                src={selectedVideo.url}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end' }}>
              <button className="btn-small" onClick={closeVideo} style={{ border: `1px solid ${colors.border}` }}>Yopish</button>
            </div>
          </div>
        )}
      </section>

      <div className="guide-content">
        {sections.map((section, idx) => (
          <article className="guide-section" key={idx} style={{ borderTopColor: colors.primary }}>
            <div className="section-header" style={{ background: isDark ? 'rgba(0,212,255,0.05)' : 'rgba(0,132,255,0.08)', borderBottomColor: colors.border }}>
              <span className="section-icon">{section.icon}</span>
              <h2 style={{ color: colors.primary }}>{section.title}</h2>
            </div>
            <div className="section-content">
              <p className="content-text" style={{ color: colors.textSecondary }}>{section.content}</p>
              {section.example && (
                <div className="example-box" style={{ borderLeftColor: colors.primary }}>
                  <h4 style={{ color: colors.primary }}>📝 Misol</h4>
                  <pre className="example-code" style={{ color: colors.textSecondary }}>{section.example}</pre>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      <section className="resources-section">
        <h2 style={{ color: colors.text }}>Qo'shimcha resurslar</h2>
        <div className="resources-grid">
          <div className="resource-card" style={{ border: `1px solid ${colors.border}` }}>
            <BookOpen size={32} style={{ color: colors.primary }} />
            <h3 style={{ color: colors.text }}>Tarixiy rivojlanish</h3>
            <p style={{ color: colors.textSecondary }}>Transport masalasi 1940-50 yillarda chiziqli dasturlashning rivojlanishi bilan ilmiy asosga ega bo'ldi.</p>
          </div>

          <div className="resource-card" style={{ border: `1px solid ${colors.border}` }}>
            <Code size={32} style={{ color: colors.primary }} />
            <h3 style={{ color: colors.text }}>Algoritm murakkabligi</h3>
            <p style={{ color: colors.textSecondary }}>
              <strong>North-West Corner:</strong> O(m + n)<br />
              <strong>Vogel's method:</strong> O((m + n)²)<br />
              <strong>MODI:</strong> O(m × n)
            </p>
          </div>

          <div className="resource-card" style={{ border: `1px solid ${colors.border}` }}>
            <Download size={32} style={{ color: colors.primary }} />
            <h3 style={{ color: colors.text }}>Amaliy qo'llanish</h3>
            <p style={{ color: colors.textSecondary }}>Logistika, ishlab chiqarish va taqsimlash tarmoqlarida keng qo'llaniladi.</p>
          </div>
        </div>
      </section>

      <section className="formula-section">
        <h2 style={{ color: colors.text }}>Matematik formulalar</h2>
        <div className="formulas">
          <div className="formula-card" style={{ border: `1px solid ${colors.primary}30` }}>
            <h4 style={{ color: colors.primary }}>Maqsad funksiyasi (minimizatsiya)</h4>
            <code style={{ color: colors.textSecondary }}>Z = Σ_i Σ_j c_ij × x_ij</code>
            <p className="formula-desc" style={{ color: colors.textSecondary }}>Jami xarajatni minimal qilish.</p>
          </div>

          <div className="formula-card" style={{ border: `1px solid ${colors.primary}30` }}>
            <h4 style={{ color: colors.primary }}>Talab chegarasi</h4>
            <code style={{ color: colors.textSecondary }}>Σ_i x_ij = b_j</code>
          </div>

          <div className="formula-card" style={{ border: `1px solid ${colors.primary}30` }}>
            <h4 style={{ color: colors.primary }}>Yetkazilish chegarasi</h4>
            <code style={{ color: colors.textSecondary }}>Σ_j x_ij = a_i</code>
          </div>
        </div>
      </section>

      <section className="tips-section">
        <h2 style={{ color: colors.primary }}>Muhim maslahatlar</h2>
        <ul className="tips-list">
          <li style={{ color: colors.textSecondary }}><strong>Balans:</strong> Masalani yechishdan oldin supply va demand qiymatlarini tekshiring.</li>
          <li style={{ color: colors.textSecondary }}><strong>Degeneratsiya:</strong> Agar bazis elementlar soni kam bo'lsa, degeneratsiyani hisobga oling.</li>
          <li style={{ color: colors.textSecondary }}><strong>Amaliyot:</strong> Misollarni qo'lda chiqarib ko'ring, keyin algoritmlarni tekshiring.</li>
        </ul>
      </section>
    </main>
  );
};

export default GuidePage;
