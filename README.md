# 🤖 AI-Powered RAG Chatbot

A full-stack AI chatbot built using **Retrieval-Augmented Generation (RAG)** to provide accurate, context-aware responses from custom data sources. The application combines vector search with LLMs to deliver reliable and intelligent answers.

---

## 🚀 Features

* 🧠 Context-aware responses using RAG architecture
* 📄 Document ingestion and semantic search
* 🔍 Embedding-based retrieval with vector database
* ⚡ Real-time streaming responses using AI SDK
* 🔐 Authentication and session management
* 🎨 Clean and responsive chat interface

---

## 🛠️ Tech Stack

### Frontend

* Next.js
* React.js
* TypeScript

### Backend / AI

* AI SDK (OpenRouter)
* LLM APIs (OpenRouter)

### Database

* PostgreSQL (Neon) with Vector Support

### ORM & Auth

* Drizzle ORM
* Clerk Authentication

---

## 📂 Project Structure

```bash id="8dhj2n"
├── app/
├── components/
├── lib/
├── db/
├── public/
└── package.json
```

---

## ⚙️ Installation & Setup

```bash id="r6v6rq"
# Clone the repository
git clone https://github.com/your-username/rag-chatbot.git

# Navigate to project folder
cd rag-chatbot

# Install dependencies
npm install

# Run the project
npm run dev
```

---

## 🧠 How It Works

1. Documents are processed and converted into embeddings
2. Embeddings are stored in a vector database
3. User query is converted into embedding
4. Relevant data is retrieved using similarity search
5. Retrieved context is passed to LLM
6. LLM generates accurate, context-based response

---

## 📈 Future Improvements

* Add file upload (PDF, DOCX support)
* Improve retrieval accuracy with advanced chunking
* Add chat history and memory
* Enhance UI with typing indicators and animations
* Optimize performance for large datasets

---

## 👨‍💻 Author

**Prashant Kumar**
🔗 GitHub: https://github.com/Prashant2610-G

---
