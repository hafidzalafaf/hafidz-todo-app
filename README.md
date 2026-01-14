# Technical Test Automation - Task Management Application

A modern **Vue 3 + TypeScript** task management application with inline editing capabilities. Organize tasks with real-time updates using a kanban board or table view.

## 🚀 Quick Start

### Prerequisites
- Node.js 20.19.0 or higher
- pnpm package manager

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm dev
```
Open [http://localhost:5174](http://localhost:5174) in your browser.

### Build for Production

```bash
pnpm build
```

## 📚 Project Structure

```
src/
├── components/           # Vue components
│   ├── TableView.vue    # Table with inline editing
│   ├── KanbanView.vue   # Kanban board
│   └── TaskModal.vue    # Task modal
├── stores/              # Pinia state management
│   └── taskStore.ts     # Task store
├── services/            # API services
│   └── api.ts          # Axios API calls
├── types/              # TypeScript interfaces
│   └── task.ts         # Task type definitions
├── constants/          # App constants
│   └── colors.ts       # Color mappings
└── App.vue             # Root component
```

## 🏗️ Tech Stack

- **Vue 3** - Progressive UI framework
- **TypeScript** - Type-safe development
- **Pinia** - State management
- **Tailwind CSS** - Utility-first styling
- **Vite** - Lightning-fast build tool
- **Axios** - HTTP client

## 📄 License

MIT

