const express = require('express');
const quizAIService = require('../services/quiz-ai.service');

const router = express.Router();

// POST /api/quiz/generate
router.post('/generate', async (req, res) => {
  try {
    const { text, numberOfQuestions = 10 } = req.body;

    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Text is required' });
    }

    if (text.length < 100) {
      return res.status(400).json({ error: 'Text is too short to generate a meaningful quiz' });
    }

    // Validate numberOfQuestions
    const questionsCount = parseInt(numberOfQuestions);
    if (isNaN(questionsCount) || questionsCount < 1 || questionsCount > 20) {
      return res.status(400).json({ error: 'Number of questions must be between 1 and 20' });
    }

    const quiz = await quizAIService.generateQuiz(text, questionsCount);

    res.json({
      success: true,
      data: quiz
    });

  } catch (error) {
    console.error('Quiz generation error:', error);
    res.status(500).json({ 
      error: error.message || 'Failed to generate quiz'
    });
  }
});

module.exports = router;