import blobBottomQuiz from "../images/blobs3.png"
import blobTopQuiz from "../images/blobs4.png"
import { decode } from "he"

import { useState, useEffect } from 'react'

export default function Quiz() {
    const [ questions, setQuestions ] = useState([])

    useEffect(() => {
        fetch("https://opentdb.com/api.php?amount=5&difficulty=medium")
            .then(res => res.json())
            .then(data => {console.log(data)
               if (data.response_code === 0) {
                setQuestions(data.results)} 
            })
    },[])

    const questionElements = questions.map(question => {
    const combinedAnswers = [...question.incorrect_answers, question.correct_answer]    
    const answerElements = combinedAnswers.map(answer => (
        <button key={answer} className='answer'>{decode(answer)}</button>
    ))
    
      return (
        
        <section className='question' key={question.question}>
            <p className='question-text'>{decode(question.question)}</p>
            <div className='answers'>{answerElements}</div>
        </section>
        
      )  
    })
        
   return (
       <section className="quiz-screen">
       {questionElements}
       <button className="quiz-button">Check answers</button>
       </section>
      )  
}