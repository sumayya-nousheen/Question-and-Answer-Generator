# Question and Answer Generator

An AI-powered Question and Answer Generator that allows users to upload PDF study notes and ask questions based on the uploaded content.

The application uses Retrieval-Augmented Generation (RAG) to find relevant information from PDF notes and generate answers using AI.

## Features

- Upload PDF study notes.
- Extract text from uploaded PDF files.
- Split extracted text into smaller chunks.
- Generate embeddings using Hugging Face Transformers.
- Store and search text embeddings using Vectra Vector Database.
- Ask questions based on uploaded PDF notes.
- Generate AI-powered answers using Groq API.
- Display a message when the answer is not available in the uploaded PDF.
- Responsive interface for desktop, tablet, and mobile devices.

## Technologies Used

### Frontend
- React.js
- Vite
- Tailwind CSS
- JavaScript

### Backend
- Node.js
- Express.js
- Multer
- pdf-parse

### AI and Vector Database
- Groq API
- Hugging Face Transformers
- Vectra Vector Database
- all-MiniLM-L6-v2 embedding model

## Project Structure

```text
Question-and-Answer-Generator/
├── client/
├── server/
│   ├── server.js
│   ├── embedding.js
│   ├── vectorStore.js
│   └── vector-index/
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Setup Frontend

```bash
cd client
npm install
npm run dev
```

### 3. Setup Backend

Open another terminal:

```bash
cd server
npm install
```

Create a `.env` file inside the server folder and add your Groq API key:

```env
GROQ_API_KEY=your_groq_api_key
```

Start the backend:

```bash
node server.js
```

Backend URL: `http://localhost:5000`

Frontend URL: `http://localhost:5173`

## How to Use

1. Start the frontend and backend servers.
2. Open the application in your browser.
3. Upload a PDF study notes file.
4. Wait for the PDF to be processed.
5. Enter a question related to the uploaded PDF.
6. Click the Ask Question button.
7. View the AI-generated answer.

## Working Process

1. PDF Upload
2. Text Extraction
3. Text Chunking
4. Embedding Generation
5. Vector Database Storage
6. Question Embedding
7. Similarity Search
8. AI Answer Generation

## Note

The Groq API key is required to generate AI answers. Keep your API key private and never upload your `.env` file to GitHub.

---

**Project:** Question and Answer Generator

**Developed using:** React.js, Node.js, Express.js, Groq API and Vectra Vector Database
