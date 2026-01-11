'use client'

export default function QuizResults({ quiz, results, onReset, onRetake }) {
  const { score, total, percentage, answers } = results

  const getScoreColor = () => {
    if (percentage >= 80) return 'text-green-600'
    if (percentage >= 60) return 'text-blue-600'
    if (percentage >= 40) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreMessage = () => {
    if (percentage === 100) return 'Perfect Score! 🎉'
    if (percentage >= 80) return 'Excellent Work! 🌟'
    if (percentage >= 60) return 'Good Job! 👍'
    if (percentage >= 40) return 'Not Bad! 📚'
    return 'Keep Practicing! 💪'
  }

  return (
    <div className="space-y-6">
      {/* Score Card */}
      <div className="card bg-gradient-to-br from-white to-gray-50">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold">Quiz Complete!</h2>
          
          <div className="py-6">
            <div className={`text-6xl font-bold ${getScoreColor()}`}>
              {percentage}%
            </div>
            <p className="text-xl mt-2 text-gray-600">
              {score} out of {total} correct
            </p>
            <p className="text-lg font-medium mt-2">{getScoreMessage()}</p>
          </div>

          <div className="flex gap-3 justify-center">
            <button onClick={onRetake} className="btn-secondary">
              🔄 Retake Quiz
            </button>
            <button onClick={onReset} className="btn-primary">
              📄 Upload New PDF
            </button>
          </div>
        </div>
      </div>

      {/* Detailed Results */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Review Your Answers</h3>
        
        <div className="space-y-6">
          {quiz.questions.map((question, index) => {
            const userAnswer = answers[index]
            const isCorrect = userAnswer === question.correctAnswer
            const correctIndex = ['A', 'B', 'C', 'D'].indexOf(question.correctAnswer)
            
            return (
              <div key={index} className="border-l-4 pl-4 py-2" style={{
                borderColor: isCorrect ? '#10b981' : '#ef4444'
              }}>
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium">
                    {index + 1}. {question.question}
                  </h4>
                  <span className={`flex-shrink-0 ml-4 px-3 py-1 rounded-full text-sm font-medium ${
                    isCorrect
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {isCorrect ? '✓ Correct' : '✗ Incorrect'}
                  </span>
                </div>

                <div className="space-y-2 mt-3">
                  {question.options.map((option, optIndex) => {
                    const optionLetter = ['A', 'B', 'C', 'D'][optIndex]
                    const isUserAnswer = userAnswer === optionLetter
                    const isCorrectAnswer = question.correctAnswer === optionLetter
                    
                    let bgColor = 'bg-gray-50'
                    let textColor = 'text-gray-700'
                    let borderColor = 'border-gray-200'
                    
                    if (isCorrectAnswer) {
                      bgColor = 'bg-green-50'
                      textColor = 'text-green-900'
                      borderColor = 'border-green-300'
                    } else if (isUserAnswer && !isCorrect) {
                      bgColor = 'bg-red-50'
                      textColor = 'text-red-900'
                      borderColor = 'border-red-300'
                    }
                    
                    return (
                      <div
                        key={optIndex}
                        className={`p-3 rounded-lg border ${bgColor} ${textColor} ${borderColor}`}
                      >
                        <div className="flex items-center">
                          <span className="font-semibold mr-2">{optionLetter}.</span>
                          <span>{option}</span>
                          {isCorrectAnswer && (
                            <span className="ml-auto text-green-600 font-semibold">✓ Correct Answer</span>
                          )}
                          {isUserAnswer && !isCorrect && (
                            <span className="ml-auto text-red-600 font-semibold">Your Answer</span>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Phase 3 Preview */}
      <div className="card bg-blue-50 border-blue-200">
        <p className="text-sm text-blue-900">
          ✨ <strong>Coming in Phase 3:</strong> Export this quiz to Google Forms or download as a PDF with answers!
        </p>
      </div>
    </div>
  )
}