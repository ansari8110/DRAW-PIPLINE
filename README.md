# Draw Pipeline: visual AI workflow builder

Drag blocks onto a canvas, connect them, and design an AI workflow without writing code.
Built with **React 18, React Flow and Zustand**.

![An AI workflow with input, prompt, LLM, condition, Slack and output nodes](docs/screenshots/pipeline.jpg)

## The problem it solves

AI workflows quickly become hard to follow in code: what feeds the model, what happens after it answers, where the result goes.
A visual canvas makes the whole flow readable at a glance, for developers and non-developers alike.

## Features

- **9 node types**: Input, LLM, Output, Text, Note, File, Slack, Condition (Logic) and System Prompt
- **Drag and drop** from the toolbar to any point on the canvas
- **Animated connections** with arrows. The condition node has separate true (green) and false (red) outputs
- **Delete a node** and its connections are removed with it
- **Zoom, pan, fit to view and a minimap** for larger flows
- **Submit** sends the graph to a parsing API and shows a success or error message

## Engineering highlights

- **One `BaseNode` component** handles the frame, title, delete button and connection points. A new node type is a short file that lists its handles and its fields.
- **Central Zustand store** for nodes, edges and IDs, so the canvas, nodes and submit button share one source of truth.
- **Debounced updates** on the input node's name, so typing doesn't update the whole graph on every key press.

## Run locally

```bash
git clone https://github.com/ansari8110/DRAW-PIPLINE.git
cd DRAW-PIPLINE
npm install
npm start          # http://localhost:3000
```

### Backend (not in this repo)

The canvas works on its own. **Submit** needs an API running at `http://localhost:8000`:

`POST /pipelines/parse` receives `{ nodes, edges }` and returns:

```json
{ "num_nodes": 6, "num_edges": 5, "is_dag": true }
```

`is_dag` tells the user whether the flow is free of loops. Without the API, the app shows a clear error message.

## Project structure

```
src/
  ui.js                     Canvas, drop handling, node registry
  toolbar.js                Draggable node buttons
  store.js                  Zustand store: nodes, edges, IDs
  submit.js                 Sends the graph to the API
  nodes/commonBaseNode.js   Shared node frame and handles
  nodes/                    One file per node type
  alerts/Snackbar.js        Success and error messages
```

---
Built by **Mohd Faisal Ansari** ([@ansari8110](https://github.com/ansari8110)), full-stack and mobile developer in Jaipur, India. Open to full-time roles and freelance work.
