import React from 'react'
import { Link } from 'react-router-dom'
import './HomePage.css'

export default function HomePage() {
  return (
    <div className="home-page">
      <div className="home-bg" />
      <div className="home-content">
        <div className="home-badge">🚀 Premium Landing Pages</div>
        <h1 className="home-title">
          3 דפי נחיתה<br />
          <span className="home-gradient">פרמיום בעברית</span>
        </h1>
        <p className="home-subtitle">
          בחר את הדף שברצונך לצפות בו — כל דף הוא חוויה מלאה ברמה עולמית
        </p>
        <div className="home-cards">
          <Link to="/fitness" className="home-card home-card--fitness">
            <div className="home-card__icon">💪</div>
            <div className="home-card__tag">Landing Page 1</div>
            <h2>כושר ואימון אישי</h2>
            <p>דף נחיתה פרמיום למאמן כושר / חדר כושר עם עיצוב כהה ואנרגטי</p>
            <span className="home-card__cta">צפה בדף ←</span>
          </Link>
          <Link to="/study" className="home-card home-card--study">
            <div className="home-card__icon">📚</div>
            <div className="home-card__tag">Landing Page 2</div>
            <h2>סיכומים לבחינות</h2>
            <p>פלטפורמת לימוד עם סיכומים חכמים לכל המקצועות — עיצוב אקדמי נקי</p>
            <span className="home-card__cta">צפה בדף ←</span>
          </Link>
          <Link to="/steakhouse" className="home-card home-card--steak">
            <div className="home-card__icon">🥩</div>
            <div className="home-card__tag">Landing Page 3</div>
            <h2>מסעדת סטייק יוקרתית</h2>
            <p>חווית בשרים מפנקת — עיצוב שחור-זהב יוקרתי ואלגנטי</p>
            <span className="home-card__cta">צפה בדף ←</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
