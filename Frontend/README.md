# GEN-AI

This project is a full-stack AI interview preparation platform with a React frontend and a Node.js backend.

## Project Structure

- Frontend: React + Vite
- Backend: Node.js + Express + MongoDB

## Prerequisites

Make sure you have installed:

- Node.js (recommended: 18 or higher)
- npm
- MongoDB database
- A Google GenAI API key

## Clone and Install

```bash
git clone https://github.com/gauravjr10/GEN-AI.git
cd GEN-AI
```

### Backend setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend folder:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRETS=your_secret_key
GOOGLE_GENAI_API_KEY=your_google_genai_key
```

Start the backend:

```bash
npm run dev
```

### Frontend setup

```bash
cd ../Frontend
npm install
npm run dev
```

The frontend will start on a Vite dev server and the backend will run on port 3000.

## How to Run the Project

### 1. Start the backend

Open a terminal in the Backend folder and run:

```bash
npm install
npm run dev
```

The backend will start on port 3000.

### 2. Start the frontend

Open another terminal in the Frontend folder and run:

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

### 3. Environment setup

Create a `.env` file in the Backend folder with:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRETS=your_secret_key
GOOGLE_GENAI_API_KEY=your_google_genai_key
```

## Recommended .gitignore

```gitignore
node_modules/
.env
dist/
.vite/
```

## Notes

- The backend requires a valid MongoDB connection string.
- The AI features depend on the Google GenAI API key.
- If you want, you can later add deployment steps for Vercel, Render, or Railway.
