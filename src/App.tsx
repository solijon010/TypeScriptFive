import { useMemo, useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(12)
  const [step, setStep] = useState(1)
  const progress = useMemo(() => Math.min(100, Math.abs(count) * 4), [count])
  const cardStyle = useMemo(
    () => ({ ['--progress' as string]: `${progress}%` }),
    [progress]
  )

  return (
    <div className="app">
      <div className="halo" aria-hidden />
      <header className="hero">
        <p className="eyebrow">Najot ta'lim / TypeScript</p>
        <h1>Pulse Counter</h1>
        <p className="subtitle">
          Yumshoq animatsiyalar, gradient fon va qulay boshqaruv bilan
          chiroyli counter.
        </p>
      </header>

      <section className="counter-card" style={cardStyle}>
        <div className="value-row">
          <span key={count} className="value" aria-live="polite">
            {count}
          </span>
          <span className="unit">clicks</span>
        </div>

        <div className="controls">
          <button
            className="btn ghost"
            onClick={() => setCount((current) => current - step)}
            aria-label="Kamaytirish"
          >
            −{step}
          </button>
          <button
            className="btn primary"
            onClick={() => setCount((current) => current + step)}
            aria-label="Oshirish"
          >
            +{step}
          </button>
          <button className="btn ghost" onClick={() => setCount(0)}>
            Reset
          </button>
        </div>

        <div className="stepper">
          <div className="step-label">
            Qadam: <strong>{step}</strong>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            step={1}
            value={step}
            onChange={(event) => setStep(Number(event.target.value))}
          />
        </div>

        <div className="quick-actions">
          <button className="chip" onClick={() => setCount((c) => c + 5)}>
            +5
          </button>
          <button className="chip" onClick={() => setCount((c) => c + 10)}>
            +10
          </button>
          <button className="chip" onClick={() => setCount((c) => c - 7)}>
            −7
          </button>
        </div>
      </section>

      <footer className="footer">
        <span className="dot" />
        Interaktiv mashq uchun React + TypeScript
      </footer>
    </div>
  )
}

export default App
