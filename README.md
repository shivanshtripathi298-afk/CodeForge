# ⚡ CodeForge
### Browser-Based Online Code Editor & Multi-Language Compiler

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Monaco%20Editor-Integrated-007ACC?logo=visualstudiocode&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Judge0-Code%20Execution-2D3748" />
</p>

---

## 🚀 Overview

**CodeForge** is a browser-based online code editor that allows developers and programming learners to write, edit, and execute code in multiple programming languages directly from their browser.

Built with React and TypeScript, the application integrates the Monaco Editor to provide a familiar coding experience with syntax highlighting and an interactive editing environment.

For code execution, CodeForge communicates with the Judge0 API, allowing users to submit source code and receive execution results without setting up a local compiler for every supported language.

The application also features a resizable workspace, allowing users to adjust the editor and output panels according to their preferences.

Unlike traditional development environments, the basic application does not require its own backend server or database.

### 🎯 Project Goals

- Make programming accessible directly through a web browser.
- Provide a clean and interactive coding environment.
- Support multiple programming languages in one interface.
- Enable code execution through an external execution API.
- Eliminate the need for local compiler installation for basic usage.
- Provide a responsive workspace for writing and testing code.

---

## ✨ Features

### 💻 1. Interactive Code Editor

- Monaco Editor integration.
- Syntax highlighting.
- Language-specific editing experience.
- VS Code-inspired editing environment.
- Browser-based code editing.

### 🌐 2. Multi-Language Support

CodeForge supports writing and executing code in the following languages:

| Language | Support |
|---|---|
| JavaScript | ✅ |
| Python | ✅ |
| Java | ✅ |
| C | ✅ |
| C++ | ✅ |
| C# | ✅ |
| Go | ✅ |
| SQL | ✅ |

Execution availability depends on the configured Judge0 execution service and its supported language versions.

### ⚡ 3. Online Code Execution

- Execute source code using Judge0 API.
- Submit code directly from the editor.
- Receive execution results in the output panel.
- View compiler and runtime responses.
- Avoid installing individual language compilers locally.

### 🖥️ 4. Resizable Workspace

- Split-pane editor and output layout.
- Adjustable panel sizes.
- Responsive interface.
- Dedicated coding and execution areas.

### 📤 5. Execution Output

- Display program output.
- View compilation and execution errors returned by the execution API.
- Review results without leaving the editor.

### 🗄️ 6. Lightweight Architecture

- No dedicated application database.
- No custom backend required for basic functionality.
- React-based frontend.
- External Judge0 API for code execution.

---

## 🏗️ Application Architecture

CodeForge uses a client-side architecture with an external code execution service.

### Architecture Overview

```mermaid
flowchart TD
    A[User / Browser] --> B[React Application]
    B --> C[Monaco Code Editor]
    B --> D[Language Selection]
    B --> E[Resizable Workspace]

    C --> F[Source Code]
    D --> F

    F --> G[HTTP Request]
    G --> H[Judge0 API]

    H --> I[Code Compilation]
    I --> J[Code Execution]
    J --> K[Execution Result]

    K --> L[Output Panel]
    L --> B
```

### Execution Workflow

1. The user opens CodeForge in a browser.
2. The user selects a programming language.
3. Source code is written in the Monaco Editor.
4. The application submits the code to the Judge0 API.
5. Judge0 processes the submitted program.
6. The execution response is returned to the application.
7. The output panel displays the result.

**Important:** Code execution is handled by Judge0, not by a custom compiler running inside the React application.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Frontend application |
| TypeScript 5.9 | Type-safe development |
| Vite 7 | Development server and build tool |
| Monaco Editor | Code editing experience |
| Judge0 API | Remote code compilation and execution |
| Axios | HTTP communication |
| Tailwind CSS 4 | Styling and responsive UI |
| React Split Pane | Resizable editor layout |
| React Icons | Interface icons |
| Next Themes | Theme management dependency |

---

## 📂 Project Structure

```text
CodeForge/
│
├── public/
│   └── Static assets
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── App.tsx
│   ├── main.tsx
│   └── styles/
│
├── index.html
│
├── package.json
├── package-lock.json
├── pnpm-lock.yaml
│
├── eslint.config.js
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
│
└── vite.config.ts
```

*The structure above describes the main application layout; individual component names may vary in the source code.*

---

## ⚙️ Getting Started

Follow these instructions to run CodeForge locally.

### Prerequisites

Make sure you have installed:

- Node.js (modern LTS version)
- npm or pnpm
- Git
- A modern web browser
- Internet access for Judge0 API communication

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/CodeForge.git

cd CodeForge
```

Replace `YOUR_USERNAME` with the GitHub account that owns the repository.

### 2. Install Dependencies

Using npm:

```bash
npm install
```

Or using pnpm:

```bash
pnpm install
```

### 3. Start the Development Server

Using npm:

```bash
npm run dev
```

Or using pnpm:

```bash
pnpm dev
```

### 4. Open the Application

Visit:

```text
http://localhost:5173/
```

You can now open the editor, select a programming language, write code, and test execution.

---

## 📦 Production Build

To generate an optimized production build:

```bash
npm run build
```

The generated application files are placed in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

### Code Quality

Run ESLint:

```bash
npm run lint
```

---

## 🔌 External API Integration

CodeForge uses **Judge0** for remote code execution.

Judge0 is an online code execution system that supports compilation and execution across multiple programming languages.

Official resources:

- [Judge0 GitHub](https://github.com/judge0/judge0)
- [Judge0 API Documentation](https://ce.judge0.com/)
- [Judge0 Website](https://judge0.com/)

The availability, execution limits, supported languages, and API access depend on the Judge0 endpoint configured in the application.

For production usage, configure an appropriate execution service and protect any API credentials through a secure backend or server-side proxy rather than exposing private credentials in frontend code.

---

## 🔐 Security Considerations

Code execution involves processing potentially untrusted source code.

CodeForge delegates execution to Judge0 rather than executing submitted programs directly inside the application's frontend.

For production deployment:

- Use a trusted Judge0 execution endpoint.
- Avoid exposing private API credentials in browser code.
- Apply appropriate execution time and memory limits through the execution service.
- Implement request throttling where appropriate.
- Validate user input and API responses.
- Keep dependencies updated.
- Review execution-service security configuration before allowing public usage.

---

## 🗺️ Future Enhancements

The current project provides a lightweight online editor and execution workflow. The following ideas can extend it into a more complete browser-based IDE:

| Enhancement | Description |
|---|---|
| User Authentication | Secure registration and login |
| Code Saving | Save and manage code snippets |
| Multi-File Projects | Work with multiple source files |
| Workspace Management | Create and organize coding projects |
| Code Sharing | Share code through unique links |
| Execution History | Access previous execution results |
| Custom Input | Provide standard input to programs |
| AI Coding Assistant | Add code explanations and suggestions |
| Collaborative Editing | Allow multiple users to edit together |
| Git Integration | Import and export projects through Git |
| Test Cases | Run programs against predefined test cases |

These are proposed enhancements, not claims about currently implemented functionality.

---

## 🎓 Learning Outcomes

This project demonstrates practical implementation of:

- React application development.
- TypeScript-based frontend architecture.
- Monaco Editor integration.
- External REST API integration.
- Asynchronous HTTP requests.
- Multi-language code execution workflows.
- Responsive and resizable UI layouts.
- Modern frontend tooling with Vite.
- Component-based application development.

---

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

To contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Implement your changes.
4. Test the application.
5. Commit your changes with a descriptive message.
6. Open a pull request.

Example:

```bash
git checkout -b feature/new-editor-feature

git add .

git commit -m "feat: improve editor functionality"

git push origin feature/new-editor-feature
```

---

<p align="center">
  <b>CodeForge — Write. Execute. Learn. Build.</b>
  <br/>
  <sub>A lightweight coding environment, accessible directly from your browser.</sub>
</p>
