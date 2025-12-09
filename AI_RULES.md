# AI Rules for myproject Application

This document outlines the core technologies and best practices for developing the `myproject` application.

## Tech Stack Overview

*   **Frontend Framework**: React.js for building dynamic and interactive user interfaces.
*   **Build Tool**: Vite for a fast development server and optimized production builds.
*   **Styling**: Tailwind CSS for a utility-first approach to rapidly build custom designs and responsive layouts.
*   **UI Components**: shadcn/ui for accessible and customizable UI components, built on Radix UI and styled with Tailwind CSS.
*   **Routing**: React Router DOM for declarative client-side routing and navigation.
*   **Backend as a Service (BaaS)**: Firebase for robust user authentication (Firebase Auth) and a flexible NoSQL cloud database (Firestore).
*   **Language**: JavaScript (JSX) for all application logic and component definitions.
*   **Icons**: Lucide React for a consistent and customizable set of SVG icons.

## Library Usage Guidelines

To maintain consistency and efficiency, please adhere to the following rules when using libraries:

*   **Styling**:
    *   **Always** use Tailwind CSS classes for all styling. Avoid writing custom CSS in separate files unless absolutely necessary for global styles or specific overrides not achievable with Tailwind.
*   **UI Components**:
    *   **Prioritize** using components from `shadcn/ui` for common UI elements (e.g., Buttons, Cards, Forms, Dialogs).
    *   If a specific component is not available in `shadcn/ui` or requires significant custom behavior, create a new, small, and focused React component, styling it with Tailwind CSS.
*   **Routing**:
    *   **Exclusively** use `react-router-dom` for all navigation within the application. This includes `createBrowserRouter`, `RouterProvider`, `Link`, `NavLink`, `useNavigate`, and `useLoaderData`.
*   **Authentication**:
    *   **Use Firebase Authentication** (`firebase/auth`) for all user authentication flows, including email/password, Google, and GitHub sign-in, as well as password resets and email verification.
*   **Database**:
    *   **Use Firebase Firestore** (`firebase/firestore`) as the primary database for storing and retrieving application data, such as user profiles, orders, and any other dynamic content.
*   **API Calls**:
    *   For fetching external data (e.g., from `fakestoreapi.com`), use the native `fetch` API or leverage `react-router-dom`'s `loader` function for data loading.
*   **Icons**:
    *   Integrate icons into components using the `lucide-react` library.
*   **State Management**:
    *   For local component state, use React's built-in `useState` and `useEffect` hooks.
    *   For global authentication state, utilize the existing `AuthContext`.