import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './FitnessPage.css'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { useLoader } from '../../hooks/useLoader'

export default function FitnessPage() {
  useScrollReveal()
  const loaded = useLoader(1000)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [faqOpen, setFaqOpen] = useState(null)
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })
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
      const res = await fetch('/api/contact/fitness', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (res.ok) {
        setFormStatus('success')
        setForm({ name: '', phone: '', email: '', message: '' })
      } else setFormStatus('error')
    } catch {
      setFormStatus('error')
    }
  }

  const faqs = [
    { q: 'כמה פעמים בשבוע צריך להתאמן?', a: 'לרוב מספיקות 3-4 פעמים בשבוע לתוצאות מיטביות. התוכנית מותאמת אישית לפי הזמינות והיעדים שלך.' },
    { q: 'כמה זמן לוקח לראות תוצאות?', a: 'רוב המתאמנים מדווחים על שינויים ניכרים תוך 4-6 שבועות של אימון עקבי ותזונה נכונה.' },
    { q: 'האם תוכנית התזונה כלולה?', a: 'כן! בחבילות הפרמיום והאולטימייט מקבלים תוכנית תזונה מותאמת אישית על ידי דיאטנית מוסמכת.' },
    { q: 'האם ניתן לבטל את המנוי?', a: 'כן, ניתן לבטל בכל עת ללא עמלות ביטול. אנחנו מאמינים בתוצאות שמדברות בעד עצמן.' },
    { q: 'האם יש אימונים אונליין?', a: 'כן! כל התוכניות כוללות גישה לאימונים מוקלטים ו-live sessions דרך האפליקציה.' },
  ]

  const services = [
    { icon: '🔥', title: 'ירידה במשקל', desc: 'תוכנית ממוקדת לשריפת שומן מקסימלית תוך שמירה על מסת השריר' },
    { icon: '💪', title: 'עלייה במסת שריר', desc: 'פרוטוקול היפרטרופיה מדעי לבניית גוף חזק ומוגדר' },
    { icon: '🥗', title: 'תזונה נכונה', desc: 'תפריטים מותאמים אישית על ידי תזונאית מוסמכת לתוצאות מהירות' },
    { icon: '🤝', title: 'ליווי אישי', desc: 'מעקב שבועי, תמיכה 24/7 ועדכון תוכנית בהתאם להתקדמות' },
  ]

  const testimonials = [
    { name: 'יוסי כהן', age: 34, result: '-22 ק"ג', text: 'אחרי שלושה חודשים של עבודה עם דניאל הורדתי 22 קילו. לא האמנתי שזה אפשרי. הוא שינה לי את החיים!', stars: 5 },
    { name: 'מיכל לוי', age: 28, result: '+8 ק"ג שריר', text: 'בניתי גוף שתמיד חלמתי עליו. התוכנית מדויקת, הליווי מקצועי, והתוצאות מדברות בעד עצמן.', stars: 5 },
    { name: 'אבי שמש', age: 41, result: 'הרכב גוף חדש', text: 'כמו שחקן ספורט בגיל 41. דניאל ידע בדיוק מה הגוף שלי צריך. ממליץ בחום!', stars: 5 },
  ]

  const plans = [
    { name: 'בסיסי', price: '299', period: 'לחודש', features: ['תוכנית אימונים', 'מעקב שבועי', 'גישה לאפליקציה', 'תמיכה בוואטסאפ'], highlight: false },
    { name: 'פרמיום', price: '499', period: 'לחודש', features: ['הכל מהבסיסי', 'תוכנית תזונה מלאה', 'שיחות וידאו שבועיות', 'עדכון תוכנית חודשי', 'אימון ניסיון חינם'], highlight: true },
    { name: 'אולטימייט', price: '799', period: 'לחודש', features: ['הכל מהפרמיום', 'אימונים אישיים פרונטליים', 'ניתוח הרכב גוף', 'תמיכה 24/7', 'ערבות להחזר כסף'], highlight: false },
  ]

  return (
    <>
      {/* Page Loader */}
      <div className={`fit-loader ${loaded ? 'loaded' : ''}`}>
        <div className="fit-loader__inner">
          <div className="fit-loader__ring" />
          <span>POWER UP</span>
        </div>
      </div>

      <div className="fit-page">
        {/* ===== NAVBAR ===== */}
        <nav className={`fit-nav ${scrolled ? 'fit-nav--scrolled' : ''}`}>
          <div className="container flex-between">
            <Link to="/" className="fit-nav__logo">⚡ PowerFit</Link>
            <ul className={`fit-nav__links ${menuOpen ? 'open' : ''}`}>
              <li><a href="#services" onClick={() => setMenuOpen(false)}>שירותים</a></li>
              <li><a href="#results" onClick={() => setMenuOpen(false)}>תוצאות</a></li>
              <li><a href="#trainer" onClick={() => setMenuOpen(false)}>המאמן</a></li>
              <li><a href="#pricing" onClick={() => setMenuOpen(false)}>מחירים</a></li>
              <li><a href="#faq" onClick={() => setMenuOpen(false)}>שאלות</a></li>
              <li><a href="#contact" className="fit-nav__cta-link" onClick={() => setMenuOpen(false)}>צור קשר</a></li>
            </ul>
            <button className={`fit-nav__burger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="תפריט">
              <span /><span /><span />
            </button>
          </div>
        </nav>

        {/* ===== HERO ===== */}
        <section className="fit-hero" id="hero">
          <div className="fit-hero__bg">
            <div className="fit-hero__orb fit-hero__orb--1" />
            <div className="fit-hero__orb fit-hero__orb--2" />
            <div className="fit-hero__grid" />
          </div>
          <div className="container fit-hero__content">
            <div className="fit-hero__badge reveal">🏆 מאמן הכושר המוביל בישראל</div>
            <h1 className="fit-hero__title reveal delay-1">
              הגוף שאתה רוצה<br />
              <span className="fit-hero__accent">מתחיל היום</span>
            </h1>
            <p className="fit-hero__sub reveal delay-2">
              תוכנית אימונים מותאמת אישית עם תוצאות אמיתיות
            </p>
            <div className="fit-hero__actions reveal delay-3">
              <a href="#pricing" className="fit-btn fit-btn--primary">התחל עכשיו 🚀</a>
              <a href="#contact" className="fit-btn fit-btn--ghost">צור קשר</a>
            </div>
            <div className="fit-hero__stats reveal delay-4">
              <div className="fit-hero__stat"><strong>500+</strong><span>לקוחות מרוצים</span></div>
              <div className="fit-hero__stat-divider" />
              <div className="fit-hero__stat"><strong>8</strong><span>שנות ניסיון</span></div>
              <div className="fit-hero__stat-divider" />
              <div className="fit-hero__stat"><strong>97%</strong><span>הצלחה מוכחת</span></div>
            </div>
          </div>
          <div className="fit-hero__scroll">
            <div className="fit-hero__scroll-dot" />
          </div>
        </section>

        {/* ===== BEFORE / AFTER ===== */}
        <section className="fit-results section-py" id="results">
          <div className="container">
            <div className="text-center reveal">
              <span className="section-tag fit-tag">לפני ואחרי</span>
              <h2 className="section-title fit-white">תוצאות אמיתיות שמדברות בעד עצמן</h2>
              <p className="section-subtitle fit-gray mx-auto">ראה את השינויים המדהימים שעברו לקוחותי תוך 90 יום בלבד</p>
            </div>
            <div className="fit-ba-grid">
              {[
                { name: 'יוסי', before: '-22', unit: 'ק"ג', days: 90 },
                { name: 'מיכל', before: '-15', unit: 'ק"ג שומן', days: 60 },
                { name: 'אבי', before: '+12', unit: 'ק"ג שריר', days: 120 },
              ].map((r, i) => (
                <div className={`fit-ba-card reveal delay-${i + 1}`} key={i}>
                  <div className="fit-ba-images">
                    <div className="fit-ba-img fit-ba-img--before">
                      <div className="fit-ba-placeholder">לפני</div>
                      <span className="fit-ba-label">לפני</span>
                    </div>
                    <div className="fit-ba-arrow">→</div>
                    <div className="fit-ba-img fit-ba-img--after">
                      <div className="fit-ba-placeholder fit-ba-placeholder--after">אחרי</div>
                      <span className="fit-ba-label">אחרי</span>
                    </div>
                  </div>
                  <div className="fit-ba-info">
                    <strong>{r.name}</strong>
                    <span className="fit-ba-result">{r.before} {r.unit}</span>
                    <small>{r.days} ימים</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== SERVICES ===== */}
        <section className="fit-services section-py" id="services">
          <div className="container">
            <div className="text-center reveal">
              <span className="section-tag fit-tag">השירותים שלי</span>
              <h2 className="section-title fit-white">מה אני מציע</h2>
            </div>
            <div className="grid-2 fit-services-grid">
              {services.map((s, i) => (
                <div className={`fit-service-card reveal delay-${i + 1}`} key={i}>
                  <div className="fit-service-icon">{s.icon}</div>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== TRAINER ===== */}
        <section className="fit-trainer section-py" id="trainer">
          <div className="container fit-trainer__inner">
            <div className="fit-trainer__photo reveal-left">
              <div className="fit-trainer__photo-frame">
                <div className="fit-trainer__photo-placeholder">💪</div>
                <div className="fit-trainer__badge-float">🏅 מאמן מוסמך</div>
              </div>
            </div>
            <div className="fit-trainer__bio reveal-right">
              <span className="section-tag fit-tag">המאמן שלך</span>
              <h2 className="section-title fit-white">דניאל כהן</h2>
              <p className="fit-trainer__desc">
                מאמן כושר מוסמך עם 8 שנות ניסיון בליווי אישי. בעל תואר בחינוך גופני ותעודות הסמכה בינלאומיות ב-NASM ו-ACE. עזרתי ל-500+ לקוחות להשיג את גוף החלומות שלהם.
              </p>
              <div className="fit-trainer__creds">
                {['NASM Certified', 'ACE Personal Trainer', 'Nutrition Coach', 'TRX Certified'].map((c, i) => (
                  <span className="fit-trainer__cred" key={i}>✓ {c}</span>
                ))}
              </div>
              <a href="#contact" className="fit-btn fit-btn--primary">קבע אימון ניסיון חינם</a>
            </div>
          </div>
        </section>

        {/* ===== TESTIMONIALS ===== */}
        <section className="fit-testi section-py" id="testimonials">
          <div className="container">
            <div className="text-center reveal">
              <span className="section-tag fit-tag">ביקורות</span>
              <h2 className="section-title fit-white">מה אומרים הלקוחות</h2>
            </div>
            <div className="grid-3">
              {testimonials.map((t, i) => (
                <div className={`fit-testi-card reveal delay-${i + 1}`} key={i}>
                  <div className="fit-testi-stars">{'★'.repeat(t.stars)}</div>
                  <p className="fit-testi-text">"{t.text}"</p>
                  <div className="fit-testi-author">
                    <div className="fit-testi-avatar">{t.name[0]}</div>
                    <div>
                      <strong>{t.name}</strong>
                      <span>גיל {t.age} · {t.result}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== PRICING ===== */}
        <section className="fit-pricing section-py" id="pricing">
          <div className="container">
            <div className="text-center reveal">
              <span className="section-tag fit-tag">מחירים</span>
              <h2 className="section-title fit-white">בחר את התוכנית שלך</h2>
              <p className="section-subtitle fit-gray mx-auto">ללא התחייבות ארוכת טווח. ניתן לשדרג בכל עת.</p>
            </div>
            <div className="grid-3 fit-pricing-grid">
              {plans.map((p, i) => (
                <div className={`fit-plan ${p.highlight ? 'fit-plan--highlight' : ''} reveal delay-${i + 1}`} key={i}>
                  {p.highlight && <div className="fit-plan__badge">הכי פופולרי</div>}
                  <div className="fit-plan__name">{p.name}</div>
                  <div className="fit-plan__price">
                    <span className="fit-plan__currency">₪</span>
                    <span className="fit-plan__amount">{p.price}</span>
                    <span className="fit-plan__period">/{p.period}</span>
                  </div>
                  <ul className="fit-plan__features">
                    {p.features.map((f, j) => <li key={j}><span>✓</span> {f}</li>)}
                  </ul>
                  <a href="#contact" className={`fit-btn ${p.highlight ? 'fit-btn--primary' : 'fit-btn--outline'} fit-btn--full`}>
                    התחל עכשיו
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section className="fit-faq section-py" id="faq">
          <div className="container fit-faq__inner">
            <div className="reveal">
              <span className="section-tag fit-tag">שאלות נפוצות</span>
              <h2 className="section-title fit-white">יש לך שאלות?</h2>
            </div>
            <div className="fit-faq__list">
              {faqs.map((f, i) => (
                <div className={`fit-faq__item reveal delay-${i + 1} ${faqOpen === i ? 'open' : ''}`} key={i}>
                  <button className="fit-faq__q" onClick={() => setFaqOpen(faqOpen === i ? null : i)}>
                    <span>{f.q}</span>
                    <span className="fit-faq__icon">{faqOpen === i ? '−' : '+'}</span>
                  </button>
                  <div className="fit-faq__a">
                    <p>{f.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CONTACT ===== */}
        <section className="fit-contact section-py" id="contact">
          <div className="container">
            <div className="text-center reveal">
              <span className="section-tag fit-tag">צור קשר</span>
              <h2 className="section-title fit-white">מוכן להתחיל?</h2>
              <p className="section-subtitle fit-gray mx-auto">השאר פרטים ואחזור אליך תוך 24 שעות עם תוכנית מותאמת אישית</p>
            </div>
            <form className="fit-form reveal" onSubmit={handleForm} noValidate>
              <div className="fit-form__row">
                <input className="fit-input" type="text" placeholder="שם מלא *" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                <input className="fit-input" type="tel" placeholder="טלפון *" required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
              </div>
              <input className="fit-input" type="email" placeholder="אימייל *" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              <textarea className="fit-input fit-textarea" placeholder="מה המטרה שלך? (אופציונלי)" rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
              <button type="submit" className="fit-btn fit-btn--primary fit-btn--full" disabled={formStatus === 'sending'}>
                {formStatus === 'sending' ? '⏳ שולח...' : 'שלח ואחזור אליך תוך 24 שעות 🚀'}
              </button>
              {formStatus === 'success' && <div className="fit-form__success">✅ קיבלנו! נחזור אליך בהקדם.</div>}
              {formStatus === 'error' && <div className="fit-form__error">❌ משהו השתבש, נסה שנית.</div>}
            </form>
          </div>
        </section>

        {/* ===== FOOTER ===== */}
        <footer className="fit-footer">
          <div className="container fit-footer__inner">
            <div className="fit-footer__brand">
              <div className="fit-nav__logo">⚡ PowerFit</div>
              <p>הגוף שאתה רוצה מתחיל היום.</p>
            </div>
            <div className="fit-footer__links">
              <a href="#services">שירותים</a>
              <a href="#pricing">מחירים</a>
              <a href="#contact">צור קשר</a>
              <Link to="/">← חזרה</Link>
            </div>
            <div className="fit-footer__social">
              <a href="#" aria-label="Instagram">📸</a>
              <a href="#" aria-label="Facebook">👤</a>
              <a href="#" aria-label="WhatsApp">💬</a>
            </div>
          </div>
          <div className="fit-footer__copy">
            <div className="container">© 2026 PowerFit — כל הזכויות שמורות</div>
          </div>
        </footer>
      </div>
    </>
  )
}
