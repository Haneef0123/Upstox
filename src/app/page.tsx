"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h1 className="text-4xl font-bold text-primary">
              Welcome to Upstox
            </h1>
            <button
              onClick={toggleTheme}
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
            >
              {isDark ? "Light Mode" : "Dark Mode"}
            </button>
          </div>

          {/* Description */}
          <p className="text-lg text-muted-foreground">
            This is a Next.js application with Tailwind CSS and custom theming support.
            Toggle between light and dark modes to see the design patterns in action.
          </p>

          {/* Color Palette Demo */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Color Palette</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Card */}
              <div className="p-6 rounded-lg bg-card text-card-foreground border border-border shadow-md">
                <h3 className="font-semibold mb-2">Card</h3>
                <p className="text-sm text-muted-foreground">
                  This is a card component with custom styling
                </p>
              </div>

              {/* Primary */}
              <div className="p-6 rounded-lg bg-primary text-primary-foreground shadow-md">
                <h3 className="font-semibold mb-2">Primary</h3>
                <p className="text-sm opacity-90">
                  Primary color component
                </p>
              </div>

              {/* Secondary */}
              <div className="p-6 rounded-lg bg-secondary text-secondary-foreground shadow-md">
                <h3 className="font-semibold mb-2">Secondary</h3>
                <p className="text-sm text-muted-foreground">
                  Secondary color component
                </p>
              </div>

              {/* Accent */}
              <div className="p-6 rounded-lg bg-accent text-accent-foreground shadow-md">
                <h3 className="font-semibold mb-2">Accent</h3>
                <p className="text-sm text-muted-foreground">
                  Accent color component
                </p>
              </div>

              {/* Muted */}
              <div className="p-6 rounded-lg bg-muted text-muted-foreground shadow-md">
                <h3 className="font-semibold mb-2">Muted</h3>
                <p className="text-sm">
                  Muted color component
                </p>
              </div>

              {/* Destructive */}
              <div className="p-6 rounded-lg bg-destructive text-destructive-foreground shadow-md">
                <h3 className="font-semibold mb-2">Destructive</h3>
                <p className="text-sm opacity-90">
                  Destructive action component
                </p>
              </div>
            </div>
          </div>

          {/* Buttons Demo */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Interactive Elements</h2>
            <div className="flex flex-wrap gap-4">
              <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity">
                Primary Button
              </button>
              <button className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground hover:opacity-90 transition-opacity">
                Secondary Button
              </button>
              <button className="px-4 py-2 rounded-lg bg-destructive text-destructive-foreground hover:opacity-90 transition-opacity">
                Destructive Button
              </button>
              <button className="px-4 py-2 rounded-lg border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors">
                Outline Button
              </button>
            </div>
          </div>

          {/* Input Demo */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Form Elements</h2>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Enter text..."
                className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <textarea
                placeholder="Enter description..."
                rows={4}
                className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          {/* Shadow Examples */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Shadow Variants</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-lg bg-card text-card-foreground shadow-sm">
                <p className="text-sm font-medium">shadow-sm</p>
              </div>
              <div className="p-4 rounded-lg bg-card text-card-foreground shadow-md">
                <p className="text-sm font-medium">shadow-md</p>
              </div>
              <div className="p-4 rounded-lg bg-card text-card-foreground shadow-lg">
                <p className="text-sm font-medium">shadow-lg</p>
              </div>
              <div className="p-4 rounded-lg bg-card text-card-foreground shadow-xl">
                <p className="text-sm font-medium">shadow-xl</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
