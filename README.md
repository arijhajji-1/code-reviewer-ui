# 🖥️ Code Reviewer UI

React frontend for the [Smart Code Review](https://github.com/arijhajji-1/smart-code-review) agentic AI pipeline. Upload any code file and watch the AI review stream in real time.

🔧 **Backend repo:** [github.com/arijhajji-1/smart-code-review](https://github.com/arijhajji-1/smart-code-review)

---

## ✨ Features

- 📂 **File upload** — drag and drop any `.py`, `.js`, `.ts`, `.java`, `.php`, `.cs` file
- ⚡ **Streaming** — AI review appears word by word in real time
- 🔍 **Smart search** — ask natural language questions about past reviews
- 🌑 **Dark UI** — GitHub-style dark theme built with Tailwind CSS

---

## 🚀 Getting started

### 1. Clone the repo

```bash
git clone https://github.com/arijhajji-1/code-reviewer-ui.git
cd code-reviewer-ui
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env.local`

```
VITE_API_URL=http://localhost:8000
```

### 4. Start the backend first

Make sure the [backend](https://github.com/arijhajji-1/smart-code-review) is running at `http://localhost:8000`

### 5. Run the frontend

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## 🛠️ Tech stack

| Tool | Role |
|---|---|
| React + Vite | Frontend framework |
| Tailwind CSS v4 | Styling |
| Fetch API | Streaming HTTP requests |

---

## 📄 License

MIT