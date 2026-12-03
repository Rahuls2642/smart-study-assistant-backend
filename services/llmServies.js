import axios from "axios";

export const getAnswer = async (question, context) => {
  try {
    const apiKey = process.env.GROQ_API_KEY;
    const model = process.env.GROQ_MODEL || "openai/gpt-oss-120b";

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model,
        messages: [
          {
            role: "system",
            content:
              "You are a helpful study assistant. Answer clearly and accurately using ONLY the provided context. Format your response cleanly using Markdown with clear bold headings, proper paragraphs, and each bullet point on its own new line. If the answer is not found in the context, say 'Not in document'."
          },
          {
            role: "user",
            content: `Context:\n${context}\n\nQuestion:\n${question}`
          }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        }
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error("Groq LLM error:", error.response?.data || error.message);
    throw error;
  }
};