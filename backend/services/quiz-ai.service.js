const { GoogleGenerativeAI } = require('@google/generative-ai');

class QuizAIService {
  constructor() {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is not set in environment variables');
    }
    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  }

  async generateQuiz(extractedText, numberOfQuestions = 10) {
    try {
      // Truncate text if too long (Gemini has token limits)
      const maxLength = 15000;
      const textToUse = extractedText.length > maxLength 
        ? extractedText.substring(0, maxLength) + '...'
        : extractedText;

      const prompt = `You are a quiz generator. Based on the following text, create a quiz with exactly ${numberOfQuestions} multiple-choice questions.

TEXT:
${textToUse}

INSTRUCTIONS:
- Create ${numberOfQuestions} multiple-choice questions based on the content
- Each question must have exactly 4 options (A, B, C, D)
- Mark the correct answer
- Mix difficulty levels (easy, medium, hard)
- Focus on key concepts and important information
- Return ONLY valid JSON with no markdown formatting, no code blocks, no explanations

REQUIRED JSON FORMAT:
{
  "title": "Quiz about [main topic]",
  "questions": [
    {
      "question": "Question text here?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": "B"
    }
  ]
}

Return ONLY the JSON object, nothing else.`;

      const result = await this.model.generateContent(prompt);
      const response = result.response;
      const text = response.text();

      // Clean up response (remove markdown code blocks if present)
      let cleanedText = text.trim();
      cleanedText = cleanedText.replace(/```json\n?/g, '');
      cleanedText = cleanedText.replace(/```\n?/g, '');
      cleanedText = cleanedText.trim();

      // Parse JSON
      const quiz = JSON.parse(cleanedText);

      // Validate structure
      if (!quiz.title || !Array.isArray(quiz.questions)) {
        throw new Error('Invalid quiz structure from AI');
      }

      // Validate each question
      for (const q of quiz.questions) {
        if (!q.question || !Array.isArray(q.options) || q.options.length !== 4 || !q.correctAnswer) {
          throw new Error('Invalid question structure from AI');
        }
        // Ensure correctAnswer is one of: A, B, C, D
        if (!['A', 'B', 'C', 'D'].includes(q.correctAnswer.toUpperCase())) {
          throw new Error('Invalid correctAnswer format');
        }
        q.correctAnswer = q.correctAnswer.toUpperCase();
      }

      return quiz;

    } catch (error) {
      console.error('Quiz generation error:', error);
      
      // Check if it's a parsing error
      if (error instanceof SyntaxError) {
        throw new Error('AI returned invalid JSON format. Please try again.');
      }
      
      throw new Error(`Quiz generation failed: ${error.message}`);
    }
  }
}

module.exports = new QuizAIService();