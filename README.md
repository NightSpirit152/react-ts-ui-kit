# React TS UI Kit
en English | [🇷🇺 Russian](README.ru.md)

A set of reusable React components built with TypeScript on top of Ant Design: a generic table with pagination, a declarative form modal, and a debounced search input.

The goal of this project is not to showcase the layout of a specific screen, but to demonstrate **component design**: generics, custom hooks, and clean, predictable props that can be reused across different parts of an application.

## Components

### `DataTable<T>`
A wrapper around `antd.Table` with a generic row type. Pagination, column sorting, and the row click handler are configured through props, so the component does not know anything about a specific entity (Product, User, Order, etc.).

### `FormModal<T>`
A modal with a form that is **built from a field config** (`FieldConfig[]`) instead of being hardcoded for a single entity. The same modal is used for both create and edit flows by passing `initialValues`.

### `SearchInput` + `useDebounce`
A search input that does not call the callback on every keystroke, but waits for a pause in typing. The delay logic is extracted into a separate reusable hook, `useDebounce<T>`.

## Demo

`src/App.tsx` is a working example: a medication table with search and adding a new record through a modal, all built with the three components above.

## Stack

React 18 · TypeScript · Ant Design 5 · Vite · Jest · React Testing Library

## Getting Started

```bash
npm install
npm run dev
```

## Tests

```bash
npm test
```

7 tests: `useDebounce` (timers via `jest.useFakeTimers`), `DataTable` (data rendering, loading state), and `FormModal` (required field validation, submitting form data).
