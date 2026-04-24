# HR Workflow Designer

A visual workflow designer module built with **React**, **TypeScript**, and **React Flow** — designed for HR admins to create, configure, and test internal workflows such as onboarding, leave approval, and document verification.

![React](https://img.shields.io/badge/React-18-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![React Flow](https://img.shields.io/badge/React_Flow-@xyflow/react-purple)
![Vite](https://img.shields.io/badge/Vite-5-yellow)

---

## 🚀 How to Run

```bash
# 1. Navigate into the project
cd hr-workflow

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# http://localhost:5173/
```

---

## 🏗️ Architecture

```mermaid
graph TD
    A[App Component] --> B{Workflow Context / useReducer}
    
    subgraph UI Components
        C[Toolbar]
        D[Node Palette Sidebar]
        E[Workflow Canvas]
        F[Node Form Panel]
        G[Sandbox Panel]
    end
    
    A --> C
    A --> D
    A --> E
    A --> F
    A --> G
    
    B -.->|State & Actions| C
    B -.->|State & Actions| E
    B -.->|Selected Node| F
    B -.->|Graph Data| G
    
    subgraph React Flow
        E --> H[StartNode]
        E --> I[TaskNode]
        E --> J[ApprovalNode]
        E --> K[AutomatedStepNode]
        E --> L[EndNode]
    end
    
    subgraph Mock API Layer
        M[GET /automations]
        N[POST /simulate]
    end
    
    F -->|Fetch Actions| M
    G -->|Validate Graph| N
```

### Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React 18 + TypeScript |
| **Build Tool** | Vite |
| **Workflow Canvas** | `@xyflow/react` (React Flow v12+) |
| **Styling** | Vanilla CSS with CSS Custom Properties |
| **State Management** | React Context + `useReducer` |
| **Icons** | Lucide React |
| **IDs** | UUID v4 |

### Folder Structure

```
src/
├── api/                    # Mock API layer
│   └── mockApi.ts          # GET /automations, POST /simulate
├── components/
│   ├── Canvas/             # React Flow canvas wrapper
│   ├── Forms/              # Node configuration forms (per type)
│   ├── Nodes/              # Custom node components (5 types)
│   ├── Sandbox/            # Simulation/testing panel
│   ├── Sidebar/            # Draggable node palette
│   └── Toolbar/            # Top toolbar with actions
├── context/
│   └── WorkflowContext.tsx # Global state (Context + useReducer)
├── hooks/
│   ├── useWorkflow.ts      # State consumer hook
│   └── useAutomations.ts   # Automations fetcher hook
├── types/
│   └── workflow.ts         # All TypeScript interfaces
├── utils/
│   ├── validation.ts       # Graph validation (cycles, connectivity)
│   └── serialization.ts    # JSON export/import
├── App.tsx                 # Root layout
├── App.css
├── index.css               # Design system tokens
└── main.tsx
```

### Key Design Decisions

1. **Discriminated Union Types** — All node data uses a `type` field discriminator, enabling type-safe form rendering and exhaustive switch checks.

2. **Context + useReducer** — Chosen over Zustand/Redux for simplicity. The reducer handles all state mutations (add/update/delete nodes, apply React Flow changes, import workflows) in a single predictable pattern.

3. **Modular Form Architecture** — Each node type has its own form component. `NodeFormPanel` acts as a dispatcher. Adding a new node type means: (1) add data interface, (2) create node component, (3) create form component, (4) register in `nodeTypes.ts`.

4. **Local Mock API** — Uses async functions with simulated delays instead of a separate JSON server. Zero setup required.

5. **CSS Custom Properties** — Dark theme design system with tokens. No CSS framework dependency — full control over styling.

6. **Graph Validation** — DFS-based cycle detection, connectivity checks, structural rules (Start must be first, End must not have outgoing edges), and node-specific validation.

---

## ✅ Completed Features

### Core Requirements
- [x] **Workflow Canvas** — Drag-and-drop from sidebar, connect nodes, select/delete
- [x] **5 Custom Node Types** — Start, Task, Approval, Automated Step, End
- [x] **Node Configuration Forms** — Dynamic form panel per node type with controlled inputs
- [x] **Mock API Layer** — `GET /automations` (6 mock actions), `POST /simulate` (BFS execution)
- [x] **Workflow Sandbox** — Simulation timeline + validation tab

### Node Forms Detail
- [x] **Start Node** — Title, metadata key-value pairs
- [x] **Task Node** — Title (required), description, assignee, due date, custom fields
- [x] **Approval Node** — Title, approver role dropdown, auto-approve threshold
- [x] **Automated Step** — Title, action picker (from API), dynamic parameter fields
- [x] **End Node** — End message, summary flag toggle

### Architecture
- [x] Clean folder structure with separation of concerns
- [x] Reusable custom hooks (`useWorkflow`, `useAutomations`)
- [x] TypeScript throughout with strict typing
- [x] Modular, extensible component design
- [x] Reusable `KeyValueEditor` component

### Bonus Features
- [x] **Export/Import JSON** — Download workflow as JSON, import from file
- [x] **MiniMap** — Color-coded by node type
- [x] **Zoom Controls** — Built-in React Flow controls
- [x] **Workflow Validation Errors** — Shown in toolbar + sandbox panel
- [x] **Animated Edges** — Smooth step edges with accent color

---

## 🔮 What I'd Add With More Time

- **Undo/Redo** — Using a state history stack
- **Auto-layout** — Using dagre for automatic node positioning
- **Node Templates** — Pre-built workflow templates (onboarding, leave approval)
- **Drag-to-select** — Multi-node selection and batch operations
- **Persistent Storage** — LocalStorage or IndexedDB for draft saving
- **E2E Tests** — Cypress/Playwright for interaction testing
- **Accessibility** — ARIA labels, keyboard navigation
- **Node version history** — Track changes per node over time

---

## 📝 Assumptions

1. No backend persistence or authentication is required.
2. The mock API simulates realistic async delays (400-800ms).
3. Workflow simulation uses BFS traversal from the Start node.
4. One Start node is enforced; multiple End nodes are allowed.
5. Cycles are detected and reported as validation errors.
6. The design uses a professional dark theme — not a pixel-perfect replica of any reference.

---

## 📄 License

This project was created as a case study submission.
