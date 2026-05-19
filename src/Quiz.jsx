import React, { useEffect, useState } from 'react'
import "./Quiz.css"
import QuestionSdata from "./Question.json"

function Quiz() {
    const [leftTime, setLeftTime] = useState(65);
    const [formatedTime, setFormatedTime] = useState("");
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [showScore, setShowScore] = useState(false);
    const [score, setScrore] = useState(0);
    let currentQuestion = QuestionSdata[currentQuestionIndex]



    console.log("The value of score is : " + score)

    const checkAnswer = (id) => {
        // console.log("Actucal answer is : " + currentQuestion.Answer);
        // console.log("user selected answer is : " + currentQuestion.options[id].value)
        if (currentQuestionIndex === QuestionSdata.length - 1) {
            setShowScore(true);
        } else {
            setCurrentQuestionIndex(prev => prev + 1);
        }

        if (currentQuestion.Answer == currentQuestion.options[id].value) {

            setScrore(prev => prev + 1);


        }



    }

    // console.log(QuestionSdata[0])
    // left time logic
    useEffect(() => {
        let intervalId = setInterval(() => {
            setLeftTime((prevTime) => {
                if (prevTime === 1) {
                    clearInterval(intervalId);
                    return 0;
                } else {
                    return prevTime - 1;
                }
            });
        }, 1000);
        return () => clearInterval(intervalId);


    }, []);

    // time format logic

    useEffect(() => {
        // console.log(`The total total minute is : ${Math.floor(leftTime / 60).toString().padStart(2, 0)} : The total Seconds is ${(leftTime % 100).toString().padStart(2, 0)}`)

        let timeFormat = `${Math.floor(leftTime / 60).toString().padStart(2, 0)} : ${(leftTime % 60).toString().padStart(2, 0)}`;
        setFormatedTime(timeFormat)

    }, [leftTime])


    return (
        <div className='quiz-main'>
            {
                showScore ? <>
                    <div className='score-container'>

                        <h1 className='score-title'>
                            Quiz Completed 🎉
                        </h1>

                        <div className='score-circle'>
                            {score}
                        </div>

                        <p className='score-text'>
                            You scored
                            <span className='score-highlight'>
                                {" "}{score} / {QuestionSdata.length}
                            </span>
                        </p>

                        <button
                            className='restart-btn'
                            onClick={() => {
                                setCurrentQuestionIndex(0);
                                setScrore(0);
                                setShowScore(false);
                                setLeftTime(65);
                            }}
                        >
                            Restart Quiz
                        </button>

                    </div>
                </> : <>
                    <div className='Quiz-container'>
                        <div>TimeLeft : {formatedTime}</div>
                        <div>
                            <h1>{currentQuestion.question}</h1>
                            <div>
                                {
                                    currentQuestion.options.map((option, index) => {
                                        return <div className='options' key={index} >{
                                        }
                                            <button className='option-button' onClick={() => checkAnswer(option.id)}>{
                                                option.value
                                            }</button>
                                        </div>
                                    })
                                }
                            </div>
                        </div>

                    </div></>
            }
        </div>

    )
}

export default Quiz;
