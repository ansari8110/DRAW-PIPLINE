# DRAW-PIPLINE: Visual AI Pipeline Builder

Build AI workflows by dragging blocks onto a canvas and wiring them together, the way tools like n8n and LangFlow work. Drop in an **Input**, connect it to a **Prompt** and an **LLM**, add a **Condition**, and send the result to an **Output**. One click checks the whole pipeline and tells you whether it is valid or has a loop.

![An AI pipeline with input, prompt, LLM, condition, Slack and output nodes, checked as valid](docs/screenshots/pipeline.jpg)

## Features

- **9 node types:** Input, Text, Prompt, LLM, Condition, File, Slack, Note and Output, all built on one shared base node that makes adding new types quick
- **Drag and drop** from a toolbar onto an infinite canvas with zoom, pan and a mini-map (React Flow)
- **Animated, arrowed connections** between node handles, plus one-click delete for any node and its edges
- **Central state with Zustand:** nodes, edges, IDs and field values live in one small store
- **Pipeline validation:** Submit counts the nodes and edges and finds loops with Kahn's algorithm, right in the browser, with unit tests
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
├── submit.js          # Checks the pipeline and shows the result
├── validatePipeline.js # Node and edge counts, loop check (Kahn's algorithm)
├── nodes/             # One file per node type, all built on commonBaseNode.js
└── alerts/            # Snackbar notifications
```

## Run locally

```bash
npm install
npm start          # http://localhost:3000
npm test           # loop check tests
```

No backend is needed. To check pipelines on your own server instead, set `REACT_APP_API_URL` (for example `http://localhost:8000`). Submit then sends `{ nodes, edges }` to `POST /pipelines/parse` and expects `{ num_nodes, num_edges, is_dag }` back.

## What I learned

- Designing a **plugin-style node system** where every new node type is one small component
- Managing a graph's state (nodes, edges, handles) cleanly outside React components
- Checking a user-drawn graph for cycles before running it

---

Made by [Mohd Faisal Ansari](https://github.com/ansari8110) · [More of my live projects](https://github.com/ansari8110#-live-projects-click-to-open)
