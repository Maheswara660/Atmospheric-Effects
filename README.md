<div align="center">
  <img width="1200" height="600" alt="Google AI Studio Banner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
  
  # 🌌 Atmospheric Effects
  
  **A Premium Environmental Simulation Sandbox overlay suite built with React, Vite, and Motion.**
  
  [![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
  [![React 19](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  
</div>

---

## 🎒 Course & Assignment Context

This repository showcases my progress in the **5-Day AI Agents: Intensive Vibe Coding Course with Google** (organized by Kaggle). 

This project is the culmination of the **Day 1 Assignment** in the course:

*   **Unit 1 Topic:** *"Introduction to Agents & Vibe Coding"*
*   **Concepts Explored:**
    *   Transitioning from manual syntax-focused coding to intent-driven **"vibe coding"** and disciplined **"agentic engineering."**
    *   Compressing the traditional Software Development Life Cycle (SDLC) using AI agents.
    *   Implementing the **"factory model"** where developers act as system orchestrators who design the evaluation, constraint, and context harnesses that safely guide autonomous execution.
*   **Completed Codelabs:**
    1.  *Get started with Antigravity 2.0 and IDE*
    2.  *Build a Web Application in AI Studio and Deploy to Cloud Run*

---

## ✨ Features

- 🎛️ **Atmospheric Control Deck:** Interactive panel allowing users to trigger environmental overlays in a controlled presentation viewport.
- ❄️ **Simulations:**
  - **Snowflakes Routine:** Crisp winter particles drifting downwards with customizable size, sway, wind speed, and fading opacity.
  - **Balloons Routine:** Ambient multi-colored balloons gently floating upwards with detailed micro-sway and 3D matte rendering.
- ⏱️ **Timer-Bound Execution:** Implements a precise 5.0-second countdown routine using high-frequency interval tick loops (25 FPS) for smooth UI tracking gauges.
- 💻 **Console Logging System:** Live terminal output logging simulation lifecycle events (initialization, routine starting, aborts, and state recovery).
- 🎨 **Rich Glassmorphic Design:** Sleek dark mode visual aesthetic with backdrop-filter panels, radial gradients, neon glow indicators, and clean typography.

---

## 📁 Project Structure

Here is the folder structure and file hierarchy for the **Atmospheric Effects** application:

```text
Atmospheric-Effects/
├── src/
│   ├── components/
│   │   ├── ParticleLayer.tsx      # Generates and animates custom SVG/Lucide particles (snow/balloons)
│   │   └── PresentationSlide.tsx  # Visual slide rendering and sandbox container viewport
│   ├── App.tsx                    # Main dashboard application entry & control console state
│   ├── index.css                  # Tailwind styles and global layout system
│   ├── main.tsx                   # React root bootstrap file
│   └── types.ts                   # Shared TypeScript type definitions for overlays
├── .env.example                   # Environment configuration template (API keys)
├── .gitignore                     # Git files to exclude from source control
├── index.html                     # Single Page Application template
├── LICENSE                        # Apache 2.0 License file
├── package.json                   # Dependency and script management
├── tsconfig.json                  # TypeScript compiler settings
└── vite.config.ts                 # Vite build tool setup and plugins configuration
```

---

## 🚀 How to Run Locally

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Setup and Launch

1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/Maheswara660/Atmospheric-Effects.git
    cd Atmospheric-Effects
    ```

2.  **Install Dependencies:**
    ```bash
    npm install
    ```

3.  **Environment Variables:**
    Copy the example environment file:
    ```bash
    cp .env.example .env.local
    ```
    Set your `GEMINI_API_KEY` in the newly created `.env.local` file:
    ```env
    GEMINI_API_KEY=your_gemini_api_key_here
    ```

4.  **Run Development Server:**
    ```bash
    npm run dev
    ```
    The application will be accessible at [http://localhost:3000](http://localhost:3000).

---

## 🔗 AI Studio Integration

This application was engineered using **Google AI Studio**. You can view the live app project layout directly in the AI Studio editor:
👉 **[View App in AI Studio](https://ai.studio/apps/b9fe5cb7-bc26-4704-a563-23d7d837a817)**

---

<div align="center">
  <sub>Developed during Kaggle & Google's 5-Day Intensive Vibe Coding Course.</sub>
</div>
