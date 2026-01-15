import './globals.css'

export const metadata = {
  title: 'QuizCraft',
  description: 'Generate AI-powered quizzes from PDF documents in an Instant',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen">
          <header className="border-b border-gray-200 bg-white">
            <div className="max-w-3xl mx-auto px-6 py-4">
              <h1 className="text-xl font-semibold">PDF Quiz Generator</h1>
            </div>
          </header>
          <main className="max-w-3xl mx-auto px-6 py-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}