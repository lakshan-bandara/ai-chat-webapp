const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export const sendMessageToGemini = async (message, history = []) => {
  try {
    if (!API_KEY) {
      throw new Error('API Key missing. Please add VITE_GEMINI_API_KEY to your .env file.');
    }
    // Using gemini-2.0-flash as it was confirmed to be available for this API key
    const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`;

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          ...history,
          {
            role: 'user',
            parts: [{ text: message }],
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Gemini API Error:', errorData);
      throw new Error(errorData.error?.message || 'Failed to fetch from Gemini');
    }

    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error('Error in Gemini Service:', error);
    return `I'm sorry, I'm having trouble connecting: ${error.message}. Please check your API key and billing status.`;
  }
};
