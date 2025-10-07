# Git Explorer

A simple and elegant web application to explore GitHub user profiles and their repositories.

## Getting Started

### Prerequisites

- Node.js and npm

### Installation

1.  Clone the repository:
    ```bash
    git clone git@github.com:abudriman/git-explorer.git
    ```

2.  Navigate to the project directory:
    ```bash
    cd git-explorer
    ```

3.  Install the dependencies:
    ```bash
    npm install
    ```

### Running the Application

To start the development server, run:
```bash
npm run dev
```
The application will be available at `http://localhost:5173`.

## Running Tests

This project has two types of tests: unit/integration tests and end-to-end (E2E) tests.

### Unit/Integration Tests

To run the unit and integration tests using Vitest:
```bash
npm test
```
This will also run a typecheck before executing the tests.

### End-to-End (E2E) Tests

To run the end-to-end tests using Playwright:
```bash
npm run e2e
```
This will start the development server and run the E2E tests against it.

## About the Project

This application is built with a modern web stack, focusing on simplicity and developer experience.

*   **Framework:** [React](https://react.dev/) with [React Router v7](https://reactrouter.com/). using starter boilerplate from vercel.
* **Tooling:** [Vite](https://vitejs.dev/) for a fast development experience.
*   **Routing:** [React Router v7](https://reactrouter.com/).
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/) is used for styling, along with [daisyUI](https://daisyui.com/) for a set of pre-built components. This allows for rapid UI development with a utility-first approach.
*   **State Management:** The application manages its state using a combination of:
    *   **URL State:** The `URLSearchParams` API (via React Router's `useSearchParams` hook) is used to manage the search query state, making the application's state shareable and bookmarkable.
    *   **Remote State:** [SWR](https://swr.vercel.app/) is used for fetching and caching remote data from the GitHub API. It provides a lightweight and efficient way to manage server state, with features like revalidation on focus, interval polling, and more.
    *   **Local State:** For client-side state, like theme preferences, the application uses React's built-in `useState` hook combined with a custom `useLocalStorage` hook to persist state across sessions.

    #### Why not Redux, Zustand, or Jotai?

    For this project, a dedicated client-side state management library like Redux, Zustand, or Jotai was not necessary. The application's state is primarily composed of:
    1.  **Server state**, which is efficiently handled by SWR.
    2.  **URL state**, which is managed by React Router.
    3.  **Simple local UI state**, which is easily handled by React's native `useState` and `useLocalStorage` hooks.