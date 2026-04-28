import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './styles/global.css'
import HomePage from './pages/HomePage'
import FitnessPage from './pages/fitness/FitnessPage'
import StudyPage from './pages/study/StudyPage'
import SteakhousePage from './pages/steakhouse/SteakhousePage'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/fitness" element={<FitnessPage />} />
        <Route path="/study" element={<StudyPage />} />
        <Route path="/steakhouse" element={<SteakhousePage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
