# Context API Demo

A small React app that demonstrates sharing a value between components with the React Context API. The app provides the name `Rahul` from `App` and reads it in `Profile`, which displays **Hello,Rahul**.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Getting started

Install the dependencies and start the development server:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with hot module replacement. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run preview` | Preview the production build locally after running `npm run build`. |
| `npm run lint` | Run ESLint. |

## How Context is used

1. `src/UserContext.jsx` creates and exports the context.
2. `src/App.jsx` wraps `Profile` in `UserContext.Provider` and provides the name.
3. `src/Profile.jsx` reads the value with `useContext(UserContext)`.

This lets `Profile` access the provided name without receiving it as a prop.

## Windows native-binding compatibility

The project uses Vite 7 and maps the `rollup` dependency to `@rollup/wasm-node`. This avoids relying on Rollup's native Node binding, which may be blocked by Windows Application Control policies. The regular npm scripts above use this setup automatically.
