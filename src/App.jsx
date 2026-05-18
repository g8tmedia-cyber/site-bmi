import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [bmi, setBmi] = useState(null)
  const [category, setCategory] = useState('')
  const [color, setColor] = useState('')
  const [history, setHistory] = useState([])

  useEffect(() => {
    const saved = localStorage.getItem('bmiHistory')
    if (saved) setHistory(JSON.parse(saved))
  }, [])

  const getCategoryInfo = (bmiValue) => {
    if (bmiValue < 18.5) return { label: 'Underweight', color: '#22c55e' }
    if (bmiValue < 25) return { label: 'Normal', color: '#3b82f6' }
    if (bmiValue < 30) return { label: 'Overweight', color: '#f97316' }
    return { label: 'Obese', color: '#ef4444' }
  }

  const calculateBMI = () => {
    const h = parseFloat(height)
    const w = parseFloat(weight)
    if (!h || !w || h <= 0 || w <= 0) return

    const bmiValue = w / Math.pow(h / 100, 2)
    const roundedBMI = Math.round(bmiValue * 10) / 10
    const { label, color: catColor } = getCategoryInfo(bmiValue)

    setBmi(roundedBMI)
    setCategory(label)
    setColor(catColor)

    const newEntry = {
      bmi: roundedBMI,
      category: label,
      height: h,
      weight: w,
      date: new Date().toLocaleDateString()
    }

    const updatedHistory = [newEntry, ...history].slice(0, 5)
    setHistory(updatedHistory)
    localStorage.setItem('bmiHistory', JSON.stringify(updatedHistory))
  }

  const getProgressWidth = () => {
    if (!bmi) return '0%'
    const minBMI = 15, maxBMI = 40
    const clamped = Math.min(Math.max(bmi, minBMI), maxBMI)
    return `${((clamped - minBMI) / (maxBMI - minBMI)) * 100}%`
  }

  return (
    <div className="container">
      <div className="card">
        <h1>BMI Calculator</h1>

        <div className="inputs">
          <div className="input-group">
            <label>Height (cm)</label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="175"
            />
          </div>
          <div className="input-group">
            <label>Weight (kg)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="70"
            />
          </div>
        </div>

        <button onClick={calculateBMI} className="calculate-btn">
          Calculate BMI
        </button>

        {bmi && (
          <div className="result">
            <div className="bmi-value">{bmi}</div>
            <div className="category" style={{ color }}>
              {category}
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: getProgressWidth(), backgroundColor: color }}
              />
            </div>
            <div className="progress-labels">
              <span>15</span>
              <span>40</span>
            </div>
          </div>
        )}
      </div>

      {history.length > 0 && (
        <div className="card history-card">
          <h2>History</h2>
          <div className="history-list">
            {history.map((entry, idx) => (
              <div key={idx} className="history-item">
                <div className="history-info">
                  <span className="history-bmi" style={{ color: getCategoryInfo(entry.bmi).color }}>
                    {entry.bmi}
                  </span>
                  <span className="history-category">{entry.category}</span>
                </div>
                <div className="history-details">
                  {entry.height}cm / {entry.weight}kg
                </div>
                <div className="history-date">{entry.date}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default App