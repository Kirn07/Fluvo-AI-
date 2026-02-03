import { useState } from "react";
import axios from "axios";
import ReactFlowWrapper from "../diagram/ReactFlowWrapper";

export default function Editor() {
  const [inputText, setInputText] = useState("");
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);

  async function generateDiagram() {
    if (!inputText.trim()) {
      alert("Please enter some text");
      return;
    }

    const res = await axios.post(
      "http://localhost:5000/api/diagram/generate",
      {
        text: inputText,
        diagramType: "flowchart",
        quality: "fast"
      }
    );

    const rawNodes = res.data.schema.nodes || [];
    const rawEdges = res.data.schema.edges || [];

    // ✅ FORCE position for EVERY node
    const nodesWithPosition = rawNodes.map((node, index) => ({
      id: String(node.id ?? index),
      type: node.type || "default",
      data: {
        label: node.data?.label || "Node"
      },
      position: {
        x: node.position?.x ?? 100,
        y: node.position?.y ?? index * 120
      }
    }));

    const edgesSafe = rawEdges.map((edge, index) => ({
      id: edge.id || `e-${index}`,
      source: String(edge.source),
      target: String(edge.target),
      label: edge.label || ""
    }));

    setNodes(nodesWithPosition);
    setEdges(edgesSafe);
  }

  return (
    <div style={{ padding: "16px" }}>
      <h2>Fluvo AI – Text to Diagram</h2>

      <textarea
        rows={5}
        style={{ width: "100%", marginBottom: "10px" }}
        placeholder="Enter process description here..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      />

      <button onClick={generateDiagram}>
        Generate Diagram
      </button>

      <ReactFlowWrapper
        nodes={nodes}
        edges={edges}
        setNodes={setNodes}
        setEdges={setEdges}
      />
    </div>
  );
}
