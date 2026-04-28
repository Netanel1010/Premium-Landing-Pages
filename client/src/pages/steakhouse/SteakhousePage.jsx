import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './SteakhousePage.css'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { useLoader } from '../../hooks/useLoader'

export default function SteakhousePage() {
  useScrollReveal()
  const loaded = useLoader(1100)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [faqOpen, setFaqOpen] = useState(null)
  const [reservation, setReservation] = useState({ name: '', phone: '', date: '', time: '', guests: '2', notes: '' })
  const [formStatus, setFormStatus] = useState('')
  const [activeMenu, setActiveMenu] = useState(0)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleReservation = async (e) => {
    e.preventDefault()
    setFormStatus('sending')
    try {
      const res = await fetch('/api/contact/steakhouse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reservation)
      })
      if (res.ok) { setFormStatus('success'); setReservation({ name: '', phone: '', date: '', time: '', guests: '2', notes: '' }) }
      else setFormStatus('error')
    } catch { setFormStatus('error') }
  }

  const dishes = [
    { name: 'ריב-איי פרמיום', desc: '400 גרם נתח מובחר מדרגת Wagyu, צלוי על גחלים', price: '₪189', tag: 'מומלץ' },
    { name: 'פילה מיניון', desc: 'נתח רך להפליא, מוגש עם רוטב יין אדום וירקות צלויים', price: '₪165', tag: '' },
    { name: 'ניו-יורק סטייק', desc: '350 גרם סינטה מובחרת, מתובלת בעשבי תיבול טריים', price: '₪145', tag: '' },
    { name: 'המבורגר שף', desc: '250 גרם בשר טרי, גבינת צ\'דר מיושנת ורוטב מיוחד', price: '₪89', tag: 'פופולרי' },
    { name: 'אנטריקוט כבש', desc: 'נתח כבש מיובא, מוגש עם סלסת עגבניות שרי', price: '₪155', tag: '' },
    { name: 'טומהוק', desc: '1 ק"ג נתח עצם מרשים, לשניים. חוויה שלא תשכח', price: '₪360', tag: 'מיוחד' },
  ]

  const menuCategories = [
    {
      name: 'סטייקים',
      icon: '🥩',
      items: [
        { name: 'ריב-איי Wagyu', price: '₪189', desc: '400 גרם, מדרגת A5' },
        { name: 'פילה מיניון', price: '₪165', desc: 'רך להפליא, 300 גרם' },
        { name: 'ניו-יורק', price: '₪145', desc: 'סינטה מובחרת, 350 גרם' },
        { name: 'טומהוק', price: '₪360', desc: '1 ק"ג, לשניים' },
      ]
    },
    {
      name: 'המבורגרים',
      icon: '🍔',
      items: [
        { name: 'המבורגר שף', price: '₪89', desc: 'בשר טרי, גבינת צ\'דר' },
        { name: 'סמוקי BBQ', price: '₪95', desc: 'עם בייקון ורוטב BBQ' },
        { name: 'ופל בורגר', price: '₪99', desc: 'לחמנייה ייחודית, גבינה כחולה' },
      ]
    },
    {
      name: 'יין',
      icon: '🍷',
      items: [
        { name: 'קברנה סוביניון', price: '₪180', desc: 'בקבוק מלא, יקב כרמל' },
        { name: 'מרלו', price: '₪160', desc: 'בקבוק מלא, רך ועגול' },
        { name: 'כוס יין', price: '₪45', desc: 'לפי בחירה' },
      ]
    },
    {
      name: 'קינוחים',
      icon: '🍮',
      items: [
        { name: 'קרם ברולה', price: '₪49', desc: 'וניל פרמיום וקרמל קריספי' },
        { name: 'שוקולד פונדנט', price: '₪55', desc: 'עם גלידת וניל' },
        { name: 'טירמיסו', price: '₪52', desc: 'מסקרפונה איטלקי אמיתי' },
      ]
    },
  ]

  const testimonials = [
    { name: 'אלון מזרחי', text: 'החוויה הכי טובה שהייתה לי במסעדה. הסטייק פשוט התמוסס בפה. הגרסה שלנו לוואגיו לא פחותה.', stars: 5 },
    { name: 'שרית גולן', text: 'אווירה מדהימה, שירות מושלם ובשר שאפשר רק לחלום עליו. חזרנו כבר 4 פעמים!', stars: 5 },
    { name: 'רון כספי', text: 'הטומהוק היה ספקטקל אמיתי. המון בשר, מושלם. המסעדה הכי שווה בעיר ללא ספק.', stars: 5 },
  ]

  const hours = [
    { day: 'ראשון – חמישי', time: '12:00 – 23:00' },
    { day: 'שישי', time: '12:00 – 16:00' },
    { day: 'שבת', time: '19:00 – 00:00' },
  ]

  return (
    <>
      <div className={`steak-loader ${loaded ? 'loaded' : ''}`}>
        <div className="steak-loader__inner">
          <div className="steak-loader__ring" />
          <span>🥩 PRIME CUT</span>
        </div>
      </div>

      <div className="steak-page">
        {/* NAVBAR */}
        <nav className={`steak-nav ${scrolled ? 'steak-nav--scrolled' : ''}`}>
          <div className="container flex-between">
            <Link to="/" className="steak-nav__logo">🥩 <span>PRIME</span></Link>
            <ul className={`steak-nav__links ${menuOpen ? 'open' : ''}`}>
              <li><a href="#dishes" onClick={() => setMenuOpen(false)}>תפריט</a></li>
              <li><a href="#about" onClick={() => setMenuOpen(false)}>אודות</a></li>
              <li><a href="#testimonials" onClick={() => setMenuOpen(false)}>ביקורות</a></li>
              <li><a href="#hours" onClick={() => setMenuOpen(false)}>שעות</a></li>
              <li><a href="#reservation" className="steak-nav__cta-link" onClick={() => setMenuOpen(false)}>הזמן שולחן</a></li>
            </ul>
            <button className={`steak-nav__burger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="תפריט">
              <span /><span /><span />
            </button>
          </div>
        </nav>

        {/* HERO */}
        <section className="steak-hero" id="hero">
          <div className="steak-hero__bg">
            <div className="steak-hero__overlay" />
            <div className="steak-hero__gradient" />
            <div className="steak-hero__particles">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="steak-particle" style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${i * 0.4}s`,
                  animationDuration: `${3 + Math.random() * 4}s`
                }} />
              ))}
            </div>
          </div>
          <div className="container steak-hero__content">
            <div className="steak-hero__badge reveal">⭐ המסעדה הטובה ביותר בעיר — 2026</div>
            <h1 className="steak-hero__title reveal delay-1">
              חווית בשרים<br />
              <span className="steak-hero__accent">שלא תשכח</span>
            </h1>
            <p className="steak-hero__sub reveal delay-2">
              נתחים מובחרים, גריל מקצועי וטעם מושלם
            </p>
            <div className="steak-hero__divider reveal delay-3">
              <span className="steak-divider-line" />
              <span className="steak-divider-icon">✦</span>
              <span className="steak-divider-line" />
            </div>
            <div className="steak-hero__actions reveal delay-3">
              <a href="#reservation" className="steak-btn steak-btn--gold">הזמן שולחן</a>
              <a href="#dishes" className="steak-btn steak-btn--ghost">לתפריט</a>
            </div>
            <div className="steak-hero__awards reveal delay-4">
              <div className="steak-award">🏆 מסעדת השנה 2025</div>
              <div className="steak-award">⭐ 5 כוכבים TripAdvisor</div>
              <div className="steak-award">🔥 גריל מקצועי בלבד</div>
            </div>
          </div>
          <div className="steak-hero__scroll-indicator">
            <div className="steak-scroll-mouse">
              <div className="steak-scroll-wheel" />
            </div>
          </div>
        </section>

        {/* FEATURED DISHES */}
        <section className="steak-dishes section-py" id="dishes">
          <div className="container">
            <div className="text-center reveal">
              <span className="section-tag steak-tag">המנות שלנו</span>
              <h2 className="section-title steak-gold-text">טעמים שמדברים</h2>
              <p className="section-subtitle steak-muted mx-auto">כל מנה מוכנה בידי שפינו בגריל פחמים מקצועי — בשרים מובחרים מהמיטב</p>
            </div>
            <div className="steak-dishes-grid">
              {dishes.map((d, i) => (
                <div className={`steak-dish-card reveal delay-${(i % 3) + 1}`} key={i}>
                  {d.tag && <div className="steak-dish__tag">{d.tag}</div>}
                  <div className="steak-dish__image">
                    <span className="steak-dish__emoji">🥩</span>
                  </div>
                  <div className="steak-dish__info">
                    <div className="steak-dish__header">
                      <h3>{d.name}</h3>
                      <span className="steak-dish__price">{d.price}</span>
                    </div>
                    <p>{d.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="steak-about section-py" id="about">
          <div className="container steak-about__inner">
            <div className="steak-about__visual reveal-left">
              <div className="steak-about__frame">
                <div className="steak-about__img-placeholder">🔥</div>
                <div className="steak-about__frame-border" />
              </div>
              <div className="steak-about__stat-float">
                <strong>15+</strong>
                <span>שנות ניסיון</span>
              </div>
            </div>
            <div className="steak-about__text reveal-right">
              <span className="section-tag steak-tag">הסיפור שלנו</span>
              <h2 className="section-title steak-white">אהבה לבשר מהלב</h2>
              <p>מסעדת PRIME נוסדה ב-2010 מתוך אהבה אמיתית לבשר איכותי. שף ראשי עם 15 שנות ניסיון בגריל מקצועי, שיתף פעולה עם ספקי הבשר הטובים ביותר בישראל ובעולם.</p>
              <p>כל נתח עובר בחירה אישית ידנית. הגריל שלנו פועל על פחמי עץ טבעיים בלבד — שיטה שמעניקה את הטעם האמיתי שרק אש פתוחה יכולה לתת.</p>
              <div className="steak-about__highlights">
                {['בשר מיובא ומקומי מובחר', 'גריל פחמים מקצועי', 'תפריט עונתי מתחדש', 'שירות VIP'].map((h, i) => (
                  <div className="steak-highlight" key={i}>
                    <span className="steak-highlight__icon">✦</span>
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* MENU CATEGORIES */}
        <section className="steak-menu section-py">
          <div className="container">
            <div className="text-center reveal">
              <span className="section-tag steak-tag">תפריט מלא</span>
              <h2 className="section-title steak-gold-text">בחר את חוויתך</h2>
            </div>
            <div className="steak-menu-tabs reveal">
              {menuCategories.map((cat, i) => (
                <button key={i} className={`steak-tab ${activeMenu === i ? 'active' : ''}`} onClick={() => setActiveMenu(i)}>
                  {cat.icon} {cat.name}
                </button>
              ))}
            </div>
            <div className="steak-menu-content reveal">
              {menuCategories[activeMenu].items.map((item, i) => (
                <div className={`steak-menu-item reveal delay-${i + 1}`} key={i}>
                  <div>
                    <strong>{item.name}</strong>
                    <span>{item.desc}</span>
                  </div>
                  <div className="steak-menu-item__price">{item.price}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="steak-testi section-py" id="testimonials">
          <div className="container">
            <div className="text-center reveal">
              <span className="section-tag steak-tag">ביקורות</span>
              <h2 className="section-title steak-gold-text">מה אומרים האורחים</h2>
            </div>
            <div className="grid-3">
              {testimonials.map((t, i) => (
                <div className={`steak-testi-card reveal delay-${i + 1}`} key={i}>
                  <div className="steak-testi-stars">{'★'.repeat(t.stars)}</div>
                  <p>"{t.text}"</p>
                  <div className="steak-testi-author">
                    <div className="steak-testi-avatar">{t.name[0]}</div>
                    <strong>{t.name}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RESERVATION FORM */}
        <section className="steak-reservation section-py" id="reservation">
          <div className="container">
            <div className="steak-reservation__card reveal">
              <div className="steak-reservation__info">
                <span className="section-tag steak-tag">הזמנת שולחן</span>
                <h2 className="steak-gold-text">שמור את מקומך</h2>
                <p>הזמן שולחן עוד היום ותיהנה מחוויה גסטרונומית בלתי נשכחת</p>
                <div className="steak-reservation__details">
                  <div className="steak-detail">📍 רחוב הבשרים 12, תל אביב</div>
                  <div className="steak-detail">📞 03-555-1234</div>
                  <div className="steak-detail">📧 prime@restaurant.co.il</div>
                </div>
              </div>
              <form className="steak-form" onSubmit={handleReservation} noValidate>
                <h3>פרטי ההזמנה</h3>
                <div className="steak-form__row">
                  <input className="steak-input" type="text" placeholder="שם מלא *" required value={reservation.name} onChange={e => setReservation({ ...reservation, name: e.target.value })} />
                  <input className="steak-input" type="tel" placeholder="טלפון *" required value={reservation.phone} onChange={e => setReservation({ ...reservation, phone: e.target.value })} />
                </div>
                <div className="steak-form__row">
                  <input className="steak-input" type="date" required value={reservation.date} onChange={e => setReservation({ ...reservation, date: e.target.value })} />
                  <select className="steak-input" value={reservation.time} onChange={e => setReservation({ ...reservation, time: e.target.value })}>
                    <option value="">שעה</option>
                    {['12:00','13:00','14:00','19:00','20:00','21:00','22:00'].map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <select className="steak-input" value={reservation.guests} onChange={e => setReservation({ ...reservation, guests: e.target.value })}>
                  {['1','2','3','4','5','6','7','8+'].map(g => <option key={g} value={g}>{g} סועדים</option>)}
                </select>
                <textarea className="steak-input steak-textarea" placeholder="בקשות מיוחדות (אופציונלי)" rows={3} value={reservation.notes} onChange={e => setReservation({ ...reservation, notes: e.target.value })} />
                <button type="submit" className="steak-btn steak-btn--gold steak-btn--full" disabled={formStatus === 'sending'}>
                  {formStatus === 'sending' ? '⏳ שולח הזמנה...' : '✦ אשר הזמנה'}
                </button>
                {formStatus === 'success' && <div className="steak-success">✅ ההזמנה אושרה! נשלח SMS לאישור.</div>}
                {formStatus === 'error' && <div className="steak-error">❌ שגיאה, נסה שוב או התקשר אלינו.</div>}
              </form>
            </div>
          </div>
        </section>

        {/* MAP & HOURS */}
        <section className="steak-info section-py" id="hours">
          <div className="container steak-info__inner">
            <div className="steak-map reveal-left">
              <div className="steak-map__frame">
                <iframe
                  title="מיקום המסעדה"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3381.0!2d34.7818!3d32.0853!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sTel+Aviv!5e0!3m2!1siw!2sil!4v1"
                  width="100%" height="340"
                  style={{ border: 0, borderRadius: '16px' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
            <div className="steak-hours reveal-right">
              <span className="section-tag steak-tag">שעות פתיחה</span>
              <h2 className="section-title steak-gold-text">מתי אנחנו פתוחים</h2>
              <div className="steak-hours__list">
                {hours.map((h, i) => (
                  <div className="steak-hours__row" key={i}>
                    <span className="steak-hours__day">{h.day}</span>
                    <span className="steak-hours__time">{h.time}</span>
                  </div>
                ))}
              </div>
              <div className="steak-contact-info">
                <div>📍 רחוב הבשרים 12, תל אביב</div>
                <div>📞 03-555-1234</div>
                <div>🅿️ חניה חינם ממול</div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="steak-footer">
          <div className="container steak-footer__inner">
            <div className="steak-footer__brand">
              <div className="steak-nav__logo">🥩 <span>PRIME</span></div>
              <p>חווית בשרים שלא תשכח.</p>
              <div className="steak-footer__social">
                <a href="#" aria-label="Instagram">📸</a>
                <a href="#" aria-label="Facebook">👤</a>
                <a href="#" aria-label="TripAdvisor">⭐</a>
              </div>
            </div>
            <div className="steak-footer__col">
              <h4>ניווט מהיר</h4>
              <a href="#dishes">תפריט</a>
              <a href="#about">אודות</a>
              <a href="#testimonials">ביקורות</a>
              <a href="#reservation">הזמן שולחן</a>
            </div>
            <div className="steak-footer__col">
              <h4>צור קשר</h4>
              <span>📍 רחוב הבשרים 12, תל אביב</span>
              <span>📞 03-555-1234</span>
              <span>📧 prime@restaurant.co.il</span>
            </div>
            <div className="steak-footer__col">
              <Link to="/" className="steak-btn steak-btn--ghost" style={{ display: 'inline-block' }}>← חזרה לדפים</Link>
            </div>
          </div>
          <div className="steak-footer__copy">
            <div className="container">© 2026 PRIME Steakhouse — כל הזכויות שמורות | עיצוב פרמיום</div>
          </div>
        </footer>
      </div>
    </>
  )
}
