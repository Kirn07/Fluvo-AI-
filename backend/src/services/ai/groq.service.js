import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

export async function generateDiagramSchema(text, diagramType = "flowchart") {
  const completion = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant", // ✅ USE THIS
    temperature: 0.1,
    max_completion_tokens: 1000,
    messages: [
      {
        role: "system",
        content: `
Give diagram schema in JSON format following React Flow structure with nodes and edges based on the user's description only like human.

STRICT RULES:
- Output ONLY valid JSON
- No explanations
- No markdown
- JSON format:
{
  "nodes": [],
  "edges": []
}
- React Flow compatible
`
      },
      {
        role: "user",
        content: `Create a ${diagramType} for:\n${text}`
      }
    ]
  });

  return JSON.parse(completion.choices[0].message.content);
}
