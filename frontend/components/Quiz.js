'use client'

import { useState } from 'react'

export default function Quiz({ quiz, onComplete }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)

  const totalQuestions = quiz.questions.length
  const progress = ((currentQuestion + 1) / totalQuestions) * 100

  const handleAnswer = (questionIndex, selectedOption) => {
    setAnswers({
      ...answers,
      [questionIndex]: selectedOption
    })
  }

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = () => {
    // Calculate score
    let correct = 0
    quiz.questions.forEach((q, index) => {
      if (answers[index] === q.correctAnswer) {
        correct++
      }
    })

    onComplete({
      answers,
      score: correct,
      total: totalQuestions,
      percentage: Math.round((correct / totalQuestions) * 100)
    })
  }

  const question = quiz.questions[currentQuestion]
  const selectedAnswer = answers[currentQuestion]
  const allAnswered = Object.keys(answers).length === totalQuestions

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-xl font-semibold">{quiz.title}</h2>
            <span className="text-sm text-gray-600">
              Question {currentQuestion + 1} of {totalQuestions}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-claude-accent h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-medium mb-4">{question.question}</h3>
          
          <div className="space-y-3">
            {question.options.map((option, index) => {
              const optionLetter = ['A', 'B', 'C', 'D'][index]
              const isSelected = selectedAnswer === optionLetter
              
              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(currentQuestion, optionLetter)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    isSelected
                      ? 'border-claude-accent bg-orange-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start">
                    <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-semibold mr-3 ${
                      isSelected
                        ? 'bg-claude-accent text-white'
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {optionLetter}
                    </span>
                    <span className="pt-1">{option}</span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex justify-between items-center">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ← Previous
          </button>

          {currentQuestion === totalQuestions - 1 ? (
            <button
              onClick={handleSubmit}
              disabled={!allAnswered}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit Quiz
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="btn-primary"
            >
              Next →
            </button>
          )}
        </div>

        {!allAnswered && (
          <p className="text-sm text-gray-500 text-center mt-4">
            {totalQuestions - Object.keys(answers).length} question(s) remaining
          </p>
        )}
      </div>
    </div>
  )
}