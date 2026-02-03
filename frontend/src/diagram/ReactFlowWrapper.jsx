import ReactFlow, {
  Controls,
  Background,
  applyNodeChanges,
  applyEdgeChanges
} from "reactflow";
import "reactflow/dist/style.css";

export default function ReactFlowWrapper({
  nodes,
  edges,
  setNodes,
  setEdges
}) {
  return (
    <div style={{ height: "80vh", width: "100%" }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={(changes) =>
          setNodes((nds) => applyNodeChanges(changes, nds))
        }
        onEdgesChange={(changes) =>
          setEdges((eds) => applyEdgeChanges(changes, eds))
        }
        fitView
      >
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
}
