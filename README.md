# DRAW-PIPLINE: Visual AI Pipeline Builder

Build AI workflows by dragging blocks onto a canvas and wiring them together, the way tools like n8n and LangFlow work. Drop in an **Input**, connect it to a **Prompt** and an **LLM**, add a **Condition**, and send the result to an **Output**. One click sends the whole pipeline to the backend, which checks it and reports whether it is a valid DAG (no loops).

## Features

- **10 node types:** Input, Text, Prompt, LLM, Condition, File, Integration, Note, Output and a shared base node that makes adding new types quick
- **Drag and drop** from a toolbar onto an infinite canvas with zoom, pan and a mini-map (React Flow)
- **Animated, arrowed connections** between node handles, plus one-click delete for any node and its edges
- **Central state with Zustand:** nodes, edges, IDs and field values live in one small store
- **Pipeline validation:** Submit posts `{ nodes, edges }` to `POST /pipelines/parse` and shows the node count, edge count and DAG check in a snackbar
- **Bootstrap UI** with Bootstrap Icons and clean, reusable node components

## Tech stack

React 18 · React Flow 11 · Zustand · React Bootstrap / Bootstrap 5 · Bootstrap Icons · lodash.debounce

## Project structure

```text
src/
├── App.js             # Toolbar + canvas + submit button
├── toolbar.js         # Draggable node palette
├── draggableNode.js   # A single draggable palette item
├── ui.js              # React Flow canvas, drop handling, node type map
├── store.js           # Zustand store: nodes, edges, IDs, field updates
├── submit.js          # Sends the pipeline to the backend and shows the result
├── nodes/             # One file per node type, all built on commonBaseNode.js
└── alerts/            # Snackbar notifications
```

## Run locally

```bash
npm install
npm start          # http://localhost:3000
```

The Submit button expects a backend at `http://localhost:8000/pipelines/parse` that returns `{ num_nodes, num_edges, is_dag }`.

## What I learned

- Designing a **plugin-style node system** where every new node type is one small component
- Managing a graph's state (nodes, edges, handles) cleanly outside React components
- Checking a user-drawn graph for cycles before running it

---

Made by [Mohd Faisal Ansari](https://github.com/ansari8110) · [More of my live projects](https://github.com/ansari8110#-live-projects-click-to-open)
