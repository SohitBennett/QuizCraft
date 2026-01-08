'use client'

import { useState } from 'react'
import UploadForm from '@/components/UploadForm'
import ExtractedText from '@/components/ExtractedText'

export default function Home() {
  const [extractedData, setExtractedData] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleUploadSuccess = (data) => {
    setExtractedData(data)
    setIsLoading(false)
  }

  const handleUploadStart = () => {
    setIsLoading(true)
    setExtractedData(null)
  }

  const handleReset = () => {
    setExtractedData(null)
  }

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">Upload a PDF to get started</h2>
        <p className="text-gray-600">
          Extract text from your PDF and generate an AI-powered quiz
        </p>
      </div>

      {!extractedData ? (
        <UploadForm 
          onUploadSuccess={handleUploadSuccess}
          onUploadStart={handleUploadStart}
          isLoading={isLoading}
        />
      ) : (
        <ExtractedText 
          data={extractedData}
          onReset={handleReset}
        />
      )}
    </div>
  )
}