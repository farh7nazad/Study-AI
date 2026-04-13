import axios from 'axios';

// Get your API key from your environment or hardcode it for local testing (not recommended for production)
const API_KEY = import.meta.env.VITE_OPENAI_API_KEY || '';

const aiClient = axios.create({
  baseURL: 'https://api.openai.com/v1',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${API_KEY}`
  }
});

// A mock response generator when API key is not present
const mockAIResponse = async (promptType, topic) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let content = "";
      if (promptType === 'summary') {
        content = `Here is a mock summary for **${topic}**:\n\n` +
          `1. **Core Concept:** It's a fundamental aspect of computer science.\n` +
          `2. **Key Usage:** Widely used in modern software engineering to solve complex problems efficiently.\n` +
          `3. **Complexity:** Generally depends on the specific implementation (usually O(n) or O(log n)).\n\n` +
          `*Note: This is a generated placeholder because no OpenAI API key was provided.*`;
      } else if (promptType === 'flashcards') {
        content = `Here are some Flashcards for **${topic}**:\n\n` +
          `**Q: What is the main purpose of ${topic}?**\n` +
          `A: To optimize data retrieval and structural integrity in algorithms.\n\n` +
          `**Q: Where is it commonly used?**\n` +
          `A: In databases, search algorithms, and system design.\n\n` +
          `*Note: This is a generated placeholder because no OpenAI API key was provided.*`;
      } else if (promptType === 'practice') {
        content = `**Practice Questions - ${topic}**\n\n` +
          `1. Implement the generic solution using your language of choice.\n` +
          `2. Analyze the time and space complexity of your implementation.\n` +
          `3. How does this compare to alternative approaches?\n\n` +
          `*Note: This is a generated placeholder because no OpenAI API key was provided.*`;
      }
      
      resolve({
        choices: [
          {
            message: {
              content
            }
          }
        ]
      });
    }, 1500); // simulate network delay
  });
};

export const generateStudyMaterial = async (promptType, topicContext) => {
  let systemMessage = "You are an expert AI Study Assistant for a college student. Provide clear, concise, and academically accurate information.";
  let userMessage = "";
  
  if(promptType === 'summary') {
    userMessage = `Generate a concise, highly-structured summary for the following topic: ${topicContext}. Include bullet points and highlight key terms.`;
  } else if (promptType === 'flashcards') {
    userMessage = `Generate 5 important Question/Answer flashcards for the following topic: ${topicContext}. Format them clearly with Q: and A:.`;
  } else if (promptType === 'practice') {
    userMessage = `Generate 3 practice questions or problems (with brief hints) to test my knowledge on: ${topicContext}.`;
  }

  try {
    if (!API_KEY) {
      console.warn("No VITE_OPENAI_API_KEY found. Falling back to mock responses.");
      const mockRes = await mockAIResponse(promptType, topicContext);
      return mockRes.choices[0].message.content;
    }

    const response = await aiClient.post('/chat/completions', {
      model: 'gpt-3.5-turbo', // or gpt-4 if available
      messages: [
        { role: 'system', content: systemMessage },
        { role: 'user', content: userMessage }
      ],
      temperature: 0.7,
      max_tokens: 500
    });

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error("Error generating AI content:", error);
    throw new Error(error.response?.data?.error?.message || "Failed to connect to AI Service.");
  }
};
