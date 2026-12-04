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
        <button key={answer} className='answer'>{answer}</button>
    ))
    
      return (
        <section>
            <p className='question'>{question.question}</p>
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