import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import './LearningPage.css';

function LearningPage() {
  const [expandedModule, setExpandedModule] = useState(0);

  const modules = [
    {
      title: 'Transport Masalasi Nima?',
      lessons: [
        {
          title: 'Tasnif va Ta\'rifi',
          content: `Transport masalasi (TP) chiziqli dasturlashning maxsus turi bo'lib, mintaqadan mahsulotni barcha istiqbolga eng kam xarajat bilan yetkazish masalasini yechadi.

Asosiy tarkibiy qismlar:
• Manbalari (kataklar, zavod, omborlar) - manzilari
• Istiqbollari (bozar, do'konlar) - manzilari
• Buntlash xarajatlari - har bir manba-istiqbol juftligida
• Talab va yetkazilish miqdorini`,
          example: {
            title: 'Misol:',
            text: '3 ta paxta- chi va 4 ta to\'quvchi kosilasi bo\'lsin. Har bir paxta-chidan har bir to\'quvchiga bir paxta birligini etkazish xaraji malum bo\'lsin.'
          }
        },
        {
          title: 'Asosiy Tushunchalar',
          content: `Manzillar matritsasi, Talab-Yetkazilish balansi, Balansli va Nobalansli masalalar.

xij - i manbasidan j istiqbolga yetkazilgan miqdor
cij - i manbasidan j istiqbolga birlik xaraji
ai - i manbada mavjud miqdor
bj - j istiqboldagi talab`,
          example: {
            title: 'Formula:',
            text: 'Minimize: Z = Σ Σ (cij × xij)\nOshlarni: Σ xij = ai (talab)\n        Σ xij = bj (yetkazilish)\n        xij ≥ 0'
          }
        }
      ]
    },
    {
      title: 'Boshlang\'ich Yechimini Topish',
      lessons: [
        {
          title: 'North-West Corner Method',
          content: `Eng sodda va tezkor usul. Chap tepa hujrayadan boshlanib, ketma-ket to'g'ri va pastga harakat qiladi.

Boshlashlar:
1. Chap tepa hujrayadan boshlash (1,1)
2. Min(ai, bj) qo'yish
3. Agar supply tugasa, yangi qatorga o'tish
4. Agar demand tugasa, yangi ustun qatorga o'tish
5. Hamma manba va istiqbol tugagunga qadar davom etish`,
          example: {
            title: '3x4 masala:',
            text: 'Talab: [40, 60, 35, 50]\nYetkazilish: [50, 40, 100]\n\nBoshi: (1,1)da min(50,40)=40 qo\'yiladi'
          }
        },
        {
          title: 'Vogel\'s Approximation Method (VAM)',
          content: `Ko'proq aniq usul. Ur/oyib jarimalarini hisoblab, eng ziyada jarima bo'lgan qatorga eng kam xarajatli hujraya tanlaydi.

Boshlashlar:
1. Har qatorning 2 ta eng kam xarajatli hujraya farqini hisoblash (jarima)
2. Har ustuning jarima hisoblash
3. Eng katta jarima bo'lgan qator/ustunyni topish
4. Shu qator/ustundagi minimal xarajatli hujrayaga min(a,b) qo'yish
5. Jarayonni takrorlash`,
          example: {
            title: 'Jarima Hisoblash:',
            text: 'Qator xarajatlari: [2, 3, 5, 8]\nEngi kichik ikki: 2 va 3\nJarima = 3 - 2 = 1'
          }
        }
      ]
    },
    {
      title: 'Optimalligi Tekshirish',
      lessons: [
        {
          title: 'MODI Method (u-v method)',
          content: `Yechimning optimalligini tekshirish va agar optimalali bo'lmasa, yangi yechimni topish.

Boshlashlar:
1. u va v qiymatlarini topish (m+n-1 tenglama bilan)
2. Har hujraya uchun ojib (oij) hisoblash: oij = ui + vj - cij
3. Agar barcha oij ≤ 0 bo'lsa, yechim optimal
4. Aks holda, eng katta oij bilan boshlang'ich hujraya tanlash`,
          example: {
            title: '',
            text: 'u1 = 0 qilib boshlang, keyin boshqa u va v qiymatlarini tenglamalar bilan toping'
          }
        }
      ]
    }
  ];

  const toggleModule = (index) => {
    setExpandedModule(expandedModule === index ? -1 : index);
  };

  return (
    <main className="learning">
      <div className="learning-header">
        <h1>O'quv Platformasi</h1>
        <p>Transport masalasini bosqichma-bosqich o'rganing</p>
      </div>

      <div className="modules-container">
        {modules.map((module, moduleIndex) => (
          <div key={moduleIndex} className="module">
            <button
              className="module-header"
              onClick={() => toggleModule(moduleIndex)}
            >
              <span className="module-title">{module.title}</span>
              {expandedModule === moduleIndex ? (
                <ChevronUp size={24} />
              ) : (
                <ChevronDown size={24} />
              )}
            </button>

            {expandedModule === moduleIndex && (
              <div className="module-content">
                {module.lessons.map((lesson, lessonIndex) => (
                  <div key={lessonIndex} className="lesson">
                    <h3 className="lesson-title">{lesson.title}</h3>
                    <p className="lesson-content">{lesson.content}</p>

                    {lesson.example && (
                      <div className="example-box">
                        <h4>{lesson.example.title}</h4>
                        <p className="example-text">{lesson.example.text}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}

export default LearningPage;
