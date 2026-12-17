import { useState } from 'react'
import Button from './Button'
import Header from './Header'
import Statistics from './Statistics'

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)


  const handleGoodClick = () => {
    const updatedGood = good+1
    setGood(updatedGood)
  }

  const handleNeutralClick = () =>{
    const updatedNeutral = neutral + 1
    setNeutral(updatedNeutral)
  }

  const handleBadClick = () =>{
    const updatedBad = bad + 1
    setBad(updatedBad)
  }

  const all = good + neutral + bad
  const positive = (good / all) * 100 
  const average =  ((good - bad) / all)

  return (
    <div>
      <Header name='give feedback'/>

      <Button onclick={handleGoodClick} name='good'/>
      <Button onclick={handleNeutralClick} name='neutral'/>
      <Button onclick={handleBadClick} name='bad'/>
      
      <Header name='statistics'/>

      <div>good {good}</div>
      <div>neutral {neutral}</div>
      <div>bad {bad}</div>
      <div>all {all} </div>
      <Statistics all={all} positive={positive || 0} average={average || 0}/>

    </div>
  )
}

export default App