import { useState } from 'react'
import './App.css'
import { skillList } from './data/skills'

function App() {
  const [index, setIndex] = useState(0)
  const item = skillList[index]

  function prev() {
    setIndex((i) => Math.max(0, i - 1))
  }
  function next() {
    setIndex((i) => Math.min(skillList.length - 1, i + 1))
  }

  return (
    <div id="root">
      <div className="container">
        <h1>10 Things that Require Zero Talent</h1>
        <div className="by">by Brian Noel M. Mendoza</div>

        <div className="card">
          <img src={item.url} alt={item.alt || item.thing} className="card-image" />
          <h2 className="skill">{item.thing}</h2>
          <p className="desc">{item.detail}</p>

          <div className="nav">
            <button onClick={prev} disabled={index === 0} className="btn">
              BACK
            </button>
            <button onClick={next} disabled={index === skillList.length - 1} className="btn">
              NEXT
            </button>
          </div>
          <div className="counter">{index + 1} / {skillList.length}</div>
        </div>
      </div>
    </div>
  )
}

export default App
