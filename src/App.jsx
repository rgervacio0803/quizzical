import { useState } from 'react'
import './App.css'
import StartScreen from './components/StartScreen'
import Quiz from './components/Quiz'

function App() {
 const [ hasQuizStarted, setHasQuizStarted] = useState(false) 

 function startQuiz() {
  setHasQuizStarted(true)
 }

  return (
    <main className='container'>
    {hasQuizStarted ? <Quiz /> : <StartScreen startQuiz={startQuiz}/>}
    </main>
    
  )
}

export default App
