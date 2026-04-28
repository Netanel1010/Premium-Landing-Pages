import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './StudyPage.css'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { useLoader } from '../../hooks/useLoader'

export default function StudyPage() {
  useScrollReveal()
  const loaded = useLoader(900)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [faqOpen, setFaqOpen] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [formStatus, setFormStatus] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleForm = async (e) => {
    e.preventDefault()
    setFormStatus('sending')
    try {
      const res = await fetch('/api/contact/study', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (res.ok) { setFormStatus('success'); setForm({ name: '', email: '', password: '' }) }
      else setFormStatus('error')
    } catch { setFormStatus('error') }
  }

  const subjects = [
    { icon: '📐', name: 'מתמטיקה', count: '142 סיכומים', color: '#3b82f6' },
    { icon: '🌍', name: 'אנגלית', count: '98 סיכומים', color: '#8b5cf6' },
    { icon: '💻', name: 'מדעי המחשב', count: '76 סיכומים', color: '#06b6d4' },
    { icon: '📜', name: 'היסטוריה', count: '115 סיכומים', color: '#10b981' },
    { icon: '⚗️', name: 'פיזיקה', count: '89 סיכומים', color: '#f59e0b' },
  ]

  const features = [
    { icon: '📋', title: 'סיכומים קצרים וברורים', desc: 'כל חומר הלימוד מסוכם בצורה ברורה, מסודרת ומדויקת — רק מה שחשוב לבחינה' },
    { icon: '✏️', title: 'שאלות תרגול', desc: 'מאות שאלות תרגול מסווגות לפי נושא ורמת קושי, עם פתרונות מפורטים' },
    { icon: '🎯', title: 'סימולציות בחינה', desc: 'תרגל בתנאים של בחינה אמיתית עם שעון, ניקוד ומשוב מיידי' },
    { icon: '📱', title: 'גישה מכל מכשיר', desc: 'למד מהמחשב, הטאבלט או הטלפון — הפלטפורמה מותאמת לכל מסך' },
  ]

  const stats = [
    { num: '50,000+', label: 'תלמידים פעילים' },
    { num: '95%', label: 'עברו את הבחינה' },
    { num: '2,400+', label: 'סיכומים זמינים' },
    { num: '4.9★', label: 'דירוג ממוצע' },
  ]

  const testimonials = [
    { name: 'רותם אבידן', uni: 'אוניברסיטת ת"א', text: 'הסיכומים עזרו לי לעלות ציון שלם באנגלית. ממש מושלם לפני בחינות!', stars: 5 },
    { name: 'עומר לוי', uni: 'הטכניון', text: 'מדעי המחשב עם הסיכומים האלה נהיה כיף. הסברים מעולים וסימולציות מדהימות.', stars: 5 },
    { name: 'נועה שיר', uni: 'הפתוחה', text: 'עבדתי וגם למדתי. עם הפלטפורמה הזאת הצלחתי לעמוד בכל הבחינות!', stars: 5 },
  ]

  const plans = [
    { name: 'חינמי', price: '0', period: 'לנצח', features: ['5 סיכומים בחודש', 'גישה בסיסית', 'תרגולים מוגבלים'], highlight: false, cta: 'התחל חינם' },
    { name: 'סטודנט', price: '39', period: 'לחודש', features: ['סיכומים ללא הגבלה', 'כל שאלות התרגול', 'סימולציות בחינה', 'גישה מכל מכשיר'], highlight: true, cta: 'התחל ללמוד' },
    { name: 'שנתי', price: '299', period: 'לשנה', features: ['הכל מסטודנט', 'הורדת PDF', 'קבוצות לימוד', 'עדיפות תמיכה', 'חיסכון 61%'], highlight: false, cta: 'חסוך יותר' },
  ]

  const faqs = [
    { q: 'האם הסיכומים מכסים את כל החומר?', a: 'כן! כל סיכום מכסה את כל הנושאים הנדרשים לבחינה, עם דגש על הנושאים החשובים ביותר.' },
    { q: 'כמה זמן לוקח לקרוא סיכום?', a: 'רוב הסיכומים ניתנים לקריאה תוך 20-40 דקות, לעומת עשרות שעות של קריאה מהספר.' },
    { q: 'האם יש אפשרות לדוגמה חינמית?', a: 'כמובן! ניתן להוריד סיכום לדוגמה מכל מקצוע ללא צורך ברישום.' },
    { q: 'האם ניתן לבטל את המנוי?', a: 'כן, ניתן לבטל בכל עת. לא נחייב אותך אחרי ביטול.' },
    { q: 'מי כותב את הסיכומים?', a: 'הסיכומים נכתבים על ידי מרצים ותלמידי מצטיינים, ועוברים בדיקת איכות קפדנית.' },
  ]

  return (
    <>
      <div className={`study-loader ${loaded ? 'loaded' : ''}`}>
        <div className="study-loader__inner">
          <div className="study-loader__ring" />
          <span>📚 טוען...</span>
        </div>
      </div>

      <div className="study-page">
        {/* NAVBAR */}
        <nav className={`study-nav ${scrolled ? 'study-nav--scrolled' : ''}`}>
          <div className="container flex-between">
            <Link to="/" className="study-nav__logo">📚 StudyPro</Link>
            <ul className={`study-nav__links ${menuOpen ? 'open' : ''}`}>
              <li><a href="#subjects" onClick={() => setMenuOpen(false)}>מקצועות</a></li>
              <li><a href="#features" onClick={() => setMenuOpen(false)}>יתרונות</a></li>
              <li><a href="#testimonials" onClick={() => setMenuOpen(false)}>ביקורות</a></li>
              <li><a href="#pricing" onClick={() => setMenuOpen(false)}>מחירים</a></li>
              <li><a href="#signup" className="study-nav__cta-link" onClick={() => setMenuOpen(false)}>התחל ללמוד</a></li>
            </ul>
            <button className={`study-nav__burger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="תפריט">
              <span /><span /><span />
            </button>
          </div>
        </nav>

        {/* HERO */}
        <section className="study-hero" id="hero">
          <div className="study-hero__bg">
            <div className="study-hero__blob study-hero__blob--1" />
            <div className="study-hero__blob study-hero__blob--2" />
            <div className="study-hero__dots" />
          </div>
          <div className="container study-hero__content">
            <div className="study-hero__badge reveal">🎓 הפלטפורמה #1 לסיכומים בישראל</div>
            <h1 className="study-hero__title reveal delay-1">
              לעבור את הבחינה<br />
              <span className="study-hero__accent">בקלות</span>
            </h1>
            <p className="study-hero__sub reveal delay-2">
              סיכומים חכמים, מסודרים ומדויקים לכל מקצוע
            </p>
            <div className="study-hero__actions reveal delay-3">
              <a href="#signup" className="study-btn study-btn--primary">התחל ללמוד 🚀</a>
              <a href="#" className="study-btn study-btn--ghost">הורד סיכום לדוגמה ⬇</a>
            </div>
            <div className="study-hero__trust reveal delay-4">
              <div className="study-hero__avatars">
                {['ר','ע','נ','ד','מ'].map((l, i) => (
                  <div key={i} className="study-hero__avatar">{l}</div>
                ))}
              </div>
              <span>הצטרפו ל-<strong>50,000+</strong> תלמידים שכבר מצליחים</span>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="study-stats section-py">
          <div className="container">
            <div className="study-stats-grid">
              {stats.map((s, i) => (
                <div className={`study-stat-card reveal delay-${i + 1}`} key={i}>
                  <div className="study-stat__num">{s.num}</div>
                  <div className="study-stat__label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SUBJECTS */}
        <section className="study-subjects section-py" id="subjects">
          <div className="container">
            <div className="text-center reveal">
              <span className="section-tag study-tag">מקצועות</span>
              <h2 className="section-title">כל המקצועות שאתה צריך</h2>
              <p className="section-subtitle mx-auto">סיכומים מקיפים לכל מקצועות הלימוד — מהתיכון ועד האוניברסיטה</p>
            </div>
            <div className="study-subjects-grid">
              {subjects.map((s, i) => (
                <div className={`study-subject-card reveal delay-${i + 1}`} key={i} style={{ '--accent': s.color }}>
                  <div className="study-subject__icon">{s.icon}</div>
                  <div className="study-subject__name">{s.name}</div>
                  <div className="study-subject__count">{s.count}</div>
                  <span className="study-subject__cta">לסיכומים ←</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="study-features section-py" id="features">
          <div className="container">
            <div className="text-center reveal">
              <span className="section-tag study-tag">יתרונות</span>
              <h2 className="section-title">למה StudyPro?</h2>
            </div>
            <div className="grid-2 study-features-grid">
              {features.map((f, i) => (
                <div className={`study-feature-card reveal delay-${i + 1}`} key={i}>
                  <div className="study-feature__icon">{f.icon}</div>
                  <div>
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="study-testi section-py" id="testimonials">
          <div className="container">
            <div className="text-center reveal">
              <span className="section-tag study-tag">ביקורות</span>
              <h2 className="section-title">תלמידים שהצליחו</h2>
            </div>
            <div className="grid-3">
              {testimonials.map((t, i) => (
                <div className={`study-testi-card reveal delay-${i + 1}`} key={i}>
                  <div className="study-testi-stars">{'★'.repeat(t.stars)}</div>
                  <p>"{t.text}"</p>
                  <div className="study-testi-author">
                    <div className="study-testi-avatar">{t.name[0]}</div>
                    <div>
                      <strong>{t.name}</strong>
                      <span>{t.uni}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="study-pricing section-py" id="pricing">
          <div className="container">
            <div className="text-center reveal">
              <span className="section-tag study-tag">מחירים</span>
              <h2 className="section-title">בחר את התוכנית שלך</h2>
              <p className="section-subtitle mx-auto">ללא כרטיס אשראי לתוכנית החינמית. ביטול בכל עת.</p>
            </div>
            <div className="grid-3 study-pricing-grid">
              {plans.map((p, i) => (
                <div className={`study-plan ${p.highlight ? 'study-plan--highlight' : ''} reveal delay-${i + 1}`} key={i}>
                  {p.highlight && <div className="study-plan__badge">הכי פופולרי</div>}
                  <div className="study-plan__name">{p.name}</div>
                  <div className="study-plan__price">
                    <span className="study-plan__currency">₪</span>
                    <span className="study-plan__amount">{p.price}</span>
                    <span className="study-plan__period">/{p.period}</span>
                  </div>
                  <ul className="study-plan__features">
                    {p.features.map((f, j) => <li key={j}><span>✓</span> {f}</li>)}
                  </ul>
                  <a href="#signup" className={`study-btn ${p.highlight ? 'study-btn--primary' : 'study-btn--outline'} study-btn--full`}>
                    {p.cta}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="study-faq section-py" id="faq">
          <div className="container study-faq__inner">
            <div className="reveal">
              <span className="section-tag study-tag">שאלות נפוצות</span>
              <h2 className="section-title">יש לך שאלות?</h2>
            </div>
            <div className="study-faq__list">
              {faqs.map((f, i) => (
                <div className={`study-faq__item reveal delay-${i + 1} ${faqOpen === i ? 'open' : ''}`} key={i}>
                  <button className="study-faq__q" onClick={() => setFaqOpen(faqOpen === i ? null : i)}>
                    <span>{f.q}</span>
                    <span className="study-faq__icon">{faqOpen === i ? '−' : '+'}</span>
                  </button>
                  <div className="study-faq__a"><p>{f.a}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SIGNUP */}
        <section className="study-signup section-py" id="signup">
          <div className="container">
            <div className="study-signup__card reveal">
              <div className="study-signup__info">
                <span className="section-tag" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)' }}>הצטרף עכשיו</span>
                <h2>התחל ללמוד היום</h2>
                <p>הרשמה חינמית. גישה מיידית. ללא כרטיס אשראי.</p>
                <ul className="study-signup__perks">
                  <li>✓ 5 סיכומים חינם</li>
                  <li>✓ גישה מיידית</li>
                  <li>✓ ביטול בכל עת</li>
                </ul>
              </div>
              <form className="study-form" onSubmit={handleForm} noValidate>
                <h3>צור חשבון חינמי</h3>
                <input className="study-input" type="text" placeholder="שם מלא *" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                <input className="study-input" type="email" placeholder="אימייל *" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                <input className="study-input" type="password" placeholder="סיסמה (לפחות 8 תווים) *" required minLength={8} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
                <button type="submit" className="study-btn study-btn--primary study-btn--full" disabled={formStatus === 'sending'}>
                  {formStatus === 'sending' ? '⏳ נרשם...' : 'הרשמה חינמית 🎓'}
                </button>
                {formStatus === 'success' && <div className="study-success">✅ ברוך הבא! נשלח אליך מייל אישור.</div>}
                {formStatus === 'error' && <div className="study-error">❌ משהו השתבש, נסה שנית.</div>}
                <p className="study-form__terms">בהרשמה אתה מסכים ל<a href="#">תנאי השימוש</a> ו<a href="#">מדיניות הפרטיות</a></p>
              </form>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="study-footer">
          <div className="container study-footer__inner">
            <div className="study-footer__brand">
              <div className="study-nav__logo">📚 StudyPro</div>
              <p>לעבור את הבחינה בקלות.</p>
            </div>
            <div className="study-footer__links">
              <a href="#subjects">מקצועות</a>
              <a href="#pricing">מחירים</a>
              <a href="#faq">שאלות</a>
              <Link to="/">← חזרה</Link>
            </div>
            <div className="study-footer__social">
              <a href="#" aria-label="Instagram">📸</a>
              <a href="#" aria-label="Facebook">👤</a>
              <a href="#" aria-label="TikTok">🎵</a>
            </div>
          </div>
          <div className="study-footer__copy">
            <div className="container">© 2026 StudyPro — כל הזכויות שמורות</div>
          </div>
        </footer>
      </div>
    </>
  )
}
