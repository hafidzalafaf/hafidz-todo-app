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
- **Vitest** - Unit testing

## 🧪 Testing

```bash
# Run unit tests
pnpm test:unit

# Lint code
pnpm lint

# Format code
pnpm format
```

## 📋 Available Scripts

| Command | Purpose |
|---------|---------|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm preview` | Preview production build |
| `pnpm test:unit` | Run unit tests |
| `pnpm lint` | Lint code with ESLint |
| `pnpm format` | Format code with Prettier |
| `pnpm type-check` | Check TypeScript types |

## 🎯 Key Implementation Details

### State Management (Pinia)
All task data flows through a centralized Pinia store (`taskStore.ts`). Changes are instantly reflected across all views.

### Inline Editing
Click any editable field to enter edit mode. Changes are validated and saved on blur or Enter key press.

### API Integration
Tasks are fetched from a mock API. The `api.ts` service handles all HTTP requests using Axios.

### Date Format
Consistent `dd MMM, yyyy` format across the application (e.g., "13 Jan, 2026").

## 👨‍💻 Development Tips

- Use **Vue DevTools** for component debugging
- Check **Pinia DevTools** to inspect state
- TypeScript provides autocomplete for all task properties
- Tailwind CSS classes for styling (no CSS files needed)

## 📄 License

MIT

