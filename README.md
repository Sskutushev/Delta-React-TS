# Analytics Data Table

A React and TypeScript application for displaying interactive analytical data tables with expandable chart views.

## Technologies Used

- React 18
- TypeScript
- Vite
- Recharts
- CSS Modules

## Getting Started

### Prerequisites

Ensure you have Node.js (version 18.x or higher) installed.

### Installation

Clone the repository and install the dependencies:

```bash
npm install
```

### Running in Development Mode

To start the development server (usually on `http://localhost:3000`):

```bash
npm run dev
```

### Building for Production

To create a production-ready build in the `dist` directory:

```bash
npm run build
```

### Previewing the Production Build

To serve the production build locally:

```bash
npm run preview
```

## Project Structure

The main application code is located in the `src` directory, structured as follows:

` +
"```" +
`
src/
├── components/   # Reusable React components
│   ├── ChartSection/ # Chart component using Recharts
│   ├── DataTable/    # Main table component
│   ├── Layout/       # Main application layout
│   └── TableRow/     # Individual table row with expand logic
├── data/         # Static data for the application (metrics)
├── types/        # TypeScript type definitions
├── utils/        # Helper functions (e.g., formatting)
├── App.tsx       # Root application component
└── main.tsx      # Application entry point
` +
"```" +
`