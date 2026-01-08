'use client'

export default function ExtractedText({ data, onReset }) {
  const { text, pages, fileName } = data

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-semibold mb-1">Extracted Text</h3>
            <p className="text-sm text-gray-600">
              From: {fileName} ({pages} {pages === 1 ? 'page' : 'pages'})
            </p>
          </div>
          <button
            onClick={onReset}
            className="btn-secondary text-sm"
          >
            Upload New PDF
          </button>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 max-h-96 overflow-y-auto">
          <pre className="whitespace-pre-wrap text-sm font-mono text-gray-800">
            {text}
          </pre>
        </div>

        <div className="mt-4 text-sm text-gray-600">
          {text.split(/\s+/).length} words • {text.length} characters
        </div>
      </div>

      <div className="card bg-blue-50 border-blue-200">
        <p className="text-sm text-blue-900">
          ✨ <strong>Phase 2 Preview:</strong> In the next phase, you'll be able to generate an AI-powered quiz from this text.
        </p>
      </div>
    </div>
  )
}