'use client'

import { useState } from 'react'
import UploadForm from '@/components/UploadForm'
import ExtractedText from '@/components/ExtractedText'
import QuizGenerator from '@/components/QuizGenerator'
import Quiz from '@/components/Quiz'
import QuizResults from '@/components/QuizResults'

export default function Home() {
  const [extractedData, setExtractedData] = useState(null)
  const [isUploading, setIsUploading] = useState(false)
  const [quiz, setQuiz] = useState(null)
  const [quizResults, setQuizResults] = useState(null)

  const handleUploadSuccess = (data) => {
    setExtractedData(data)
    setIsUploading(false)
    setQuiz(null)
    setQuizResults(null)
  }

  const handleUploadStart = () => {
    setIsUploading(true)
  }

  const handleReset = () => {
    setExtractedData(null)
    setQuiz(null)
    setQuizResults(null)
  }

  const handleQuizGenerated = (generatedQuiz) => {
    setQuiz(generatedQuiz)
    setQuizResults(null)
  }

  const handleQuizComplete = (results) => {
    setQuizResults(results)
  }

  const handleRetakeQuiz = () => {
    setQuizResults(null)
  }

  // Determine which screen to show
  const renderContent = () => {
    if (!extractedData) {
      return (
        <UploadForm 
          onUploadSuccess={handleUploadSuccess}
          onUploadStart={handleUploadStart}
          isLoading={isUploading}
        />
      )
    }

    if (quizResults) {
      return (
        <QuizResults
          quiz={quiz}
          results={quizResults}
          onReset={handleReset}
          onRetake={handleRetakeQuiz}
        />
      )
    }

    if (quiz) {
      return (
        <Quiz
          quiz={quiz}
          onComplete={handleQuizComplete}
        />
      )
    }

    return (
      <>
        <ExtractedText 
          data={extractedData}
          onReset={handleReset}
        />
        <QuizGenerator
          extractedText={extractedData.text}
          onQuizGenerated={handleQuizGenerated}
        />
      </>
    )
  }

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">
          {!extractedData && 'Upload a PDF to get started'}
          {extractedData && !quiz && 'Generate Your Quiz'}
          {quiz && !quizResults && 'Take the Quiz'}
          {quizResults && 'Quiz Results'}
        </h2>
        <p className="text-gray-600">
          {!extractedData && 'Extract text from your PDF and generate an AI-powered quiz'}
          {extractedData && !quiz && 'Click the button below to create a quiz from your PDF'}
          {quiz && !quizResults && 'Answer all questions and submit when ready'}
          {quizResults && 'Review your answers and see how you did'}
        </p>
      </div>

      {renderContent()}
    </div>
  )
}