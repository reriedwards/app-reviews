# App Reviews - React App

A React app for viewing and managing app reviews. This project was set up using [Vite](https://vite.dev/guide/) for fast development and modern build tooling.

## Prerequisites

Before getting started, make sure you have:

- [Node.js](https://nodejs.org/) (version 22.17.0 or higher)
- npm (comes with Node.js)

---

## Getting Started

1. **Download** the `.zip` file and **extract** it.
2. Open a terminal in the project folder.
3. Install the dependencies:

```bash
npm install
```

### Running the App

```
npm run dev

```

Then open http://localhost:5173 in your browser.

### Running the Tests

```npm test

```

This will execute all unit and integration tests using Jest + React Testing Library.

### Project Structure

app-reviews/
├── public/ # Static assets like images, favicon, and index.html
├── src/
│ ├── components/ # Reusable UI components (buttons, cards, modals, etc.)
│ ├── context/ # React Context providers for app-wide state
│ ├── hooks/ # Custom React hooks
│ ├── store/ # State management logic (e.g., Zustand or other stores)
│ ├── types/ # TypeScript type definitions and interfaces
│ ├── utils/ # Utility functions and helpers
│ ├── App.css # Global styles for the app
│ ├── App.tsx # Root React component
│ ├── Main.tsx # Application entry point, renders App
│ └── index.html # HTML template used by Vite
├── package.json # Project metadata and dependencies
├── tsconfig.json # TypeScript configuration
├── vite.config.ts # Vite build configuration
└── README.md # Project documentation

### 🛠️ Technologies Used

- [React](https://react.dev/) — UI library for building components  
  **Why we use it:** React makes creating reusable components simple and helps manage state efficiently. Its virtual DOM keeps the app fast, which is especially handy for dynamic interfaces like app reviews.  
  **Considerations:** There’s a learning curve if you’re new to hooks or component lifecycle. It also adds some bundle size compared to vanilla JS, but the benefits of its ecosystem and modularity usually outweigh that.

- [TypeScript](https://www.typescriptlang.org/) — static typing for JavaScript  
  **Why we use it:** TypeScript catches errors during development, helps keep code maintainable, and improves autocompletion in editors.  
  **Considerations:** It adds a compilation step and a bit of upfront learning, and prototyping can feel slower than plain JS, but it prevents many runtime bugs.

- [Vite](https://vite.dev/) — build tool and development server  
  **Why we use it:** Vite is super fast and offers hot module replacement, making development and iteration smooth. It’s optimized for React + TypeScript.  
  **Considerations:** Compared to Create React App, it has fewer plugins and slightly less documentation for complex setups, but the speed benefits are worth it.

- [MUI](https://mui.com/) — UI components & styling  
  **Why we use it:** MUI gives a rich set of ready-to-use, accessible components that speed up development and keep design consistent.  
  **Considerations:** It can increase bundle size, but its mature ecosystem makes it a good choice. Alternatives like Tailwind offer more flexibility but require more manual styling.

- [Zustand](https://zustand-demo.pmnd.rs/) — state management  
  **Why we use it:** Zustand is lightweight and flexible, making global state management easy without the boilerplate of Redux. It works seamlessly with React hooks.  
  **Considerations:** It’s less opinionated than Redux, so you need discipline to keep state organized in larger apps. Its ecosystem is smaller, but its simplicity and performance make it worthwhile.

- [React Virtuoso](https://virtuoso.dev/) — virtualized list rendering  
  **Why we use it:** Virtuoso efficiently renders long lists by only showing what’s visible, which keeps performance high for large datasets like app reviews. It handles dynamic heights well and integrates easily.  
  **Considerations:** It adds a dependency, and list items should be optimized for virtualization to get the full performance benefit.

- [Jest](https://jestjs.io/) + [React Testing Library](https://testing-library.com/) — testing  
  **Why we use it:** Jest offers powerful testing with mocks and snapshots, while React Testing Library encourages testing based on user interactions rather than implementation details.  
  **Considerations:** Writing tests takes extra time upfront, but it prevents bugs and regressions as the app grows.

- [date-fns](https://date-fns.org/) — date utilities  
  **Why we use it:** date-fns is lightweight and makes formatting, parsing, and manipulating dates simple without adding a heavy dependency.  
  **Considerations:** It’s not as feature-rich as Moment.js or Luxon, but it’s smaller, tree-shakable, and keeps the app performant.
