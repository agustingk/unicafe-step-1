import { useState } from 'react'
import Button from './Button'
import Header from './Header'

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const handleGoodClick = () => {
    setGood(good+1)
  }

  const handleNeutralClick = () =>{
    setNeutral(neutral+1)
  }

  const handleBadClick = () =>{
    setBad(bad+1)
  }

  return (
    <div>
      <Header name='give feedback'/>

      <Button onclick={handleGoodClick} name='good'/>
      <Button onclick={handleNeutralClick} name='neutral'/>
      <Button onclick={handleBadClick} name='bad'/>
      
      <Header name='statistics'/>

      <div>good {good}</div>
      <div> neutral {neutral}</div>
      <div>bad {bad}</div>

    </div>
  )
}

export default App