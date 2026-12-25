import { MotionConfig } from "framer-motion";
import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Navigation from "../components/navigation";
import "../style/index.css";
import RootLayout from "./site/RootLayout";

class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen">
          <p className="font-semibold">Something went wrong.</p>
          <p className="text-muted text-sm mt-1">Please try refreshing the page.</p>
        </div>
      );
    }
    return this.props.children;
  }
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
  },
  {
    path: "*",
    element: (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-5xl font-semibold tracking-tight mb-3">404</p>
        <p className="text-muted mb-6">The page you're looking for doesn't exist.</p>
        <a
          href="/"
          className="rounded bg-ink px-5 py-3 text-sm font-medium text-page transition-opacity hover:opacity-85"
        >
          Back to Home
        </a>
      </div>
    ),
  },
]);

function App() {
  return (
    <ErrorBoundary>
      {/* Visitors who ask their device for less motion get simple fades. */}
      <MotionConfig reducedMotion="user">
        <Navigation />
        <div className="pt-16">
          <RouterProvider router={router} />
        </div>
      </MotionConfig>
    </ErrorBoundary>
  );
}

export default App;
