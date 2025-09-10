# Pokemon Lists ⚡️

A simple React + TypeScript app to explore Pokemon using the [PokéAPI](https://pokeapi.co/).  
The app demonstrates **Redux Toolkit with RTK Query**, **Tailwind CSS for styling**, and **Vitest + React Testing Library** for testing.

---

## ✨ Features

- 📋 **Pokémon List**: Fetches Pokémon from the PokéAPI with pagination (using `limit` and `offset`).
- 🔍 **Pokémon Details**: Click a Pokémon to view its details (ID, height, weight, types, and image).
- 🎨 **Responsive UI** built with Tailwind CSS.
- ⚡ **State management** using Redux Toolkit + RTK Query.
- 🧪 **Unit tests & integration tests** using Vitest and React Testing Library.
- 📊 **Coverage reports** with V8 (over 60% requirement met).
- 🌐 **Configurable API Base URL** via environment variables.

---

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/engislam95/Pokemon
cd Pokemon
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the app

```bash
npm run dev
```

### You can set a custom API base URL in .env

```bash
VITE_BASE_API=https://pokeapi.co/api/v2
```

### Testing

```bash
npm test
```

### Run tests with coverage

```bash
npm run test:coverage
```

### License

MIT License © 2025 Islam Baidaq
