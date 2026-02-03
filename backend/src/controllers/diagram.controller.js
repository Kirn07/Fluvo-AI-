import { generateDiagramSchema } from "../services/ai/groq.service.js";

export async function createDiagram(req, res) {
  try {
    const { text, diagramType } = req.body;

    console.log("Incoming text:", text);

    const schema = await generateDiagramSchema(text, diagramType);

    console.log("Generated schema:", schema);

    res.json({ schema });
  } catch (err) {
    console.error("DIAGRAM ERROR 👉", err.message);
    console.error(err);

    res.status(500).json({
      error: "Diagram generation failed",
      details: err.message
    });
  }
}
