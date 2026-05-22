import { useState, useRef } from "react";

const API_URL = import.meta.env.VITE_API_URL;

export default function App() {
  const [file, setFile] = useState(null);
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [searchResult, setSearchResult] = useState("");
  const reviewRef = useRef(null);

  const handleReview = async () => {
    if (!file) return;
    setReview("");
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(`${API_URL}/review`, {
      method: "POST",
      body: formData,
    });

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value);
      setReview((prev) => prev + chunk);
      if (reviewRef.current) {
        reviewRef.current.scrollTop = reviewRef.current.scrollHeight;
      }
    }

    setLoading(false);
  };

  const handleSearch = async () => {
    if (!query) return;
    const response = await fetch(
      `${API_URL}/search?q=${encodeURIComponent(query)}`
    );
    const data = await response.json();
    setSearchResult(data.results);
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#e6edf3] font-mono px-4 py-10">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <h1 className="text-3xl font-bold text-[#58a6ff] mb-2">
          🤖 AI Code Reviewer
        </h1>
        <p className="text-[#8b949e] mb-8">
          Upload any code file — get an instant AI review
        </p>

        {/* Upload Card */}
        <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 mb-6">
          <h2 className="text-[#58a6ff] text-sm font-semibold mb-4">
            📂 Review a file
          </h2>

          <input
            type="file"
            accept=".py,.js,.ts,.java,.php,.cs"
            onChange={(e) => setFile(e.target.files[0])}
            className="block w-full text-sm text-[#8b949e] bg-[#0d1117] border border-[#30363d] rounded-md px-3 py-2 mb-3 cursor-pointer file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:bg-[#238636] file:text-white file:cursor-pointer"
          />

          {file && (
            <p className="text-[#8b949e] text-xs mb-3">
              Selected: <span className="text-[#e6edf3] font-bold">{file.name}</span>
            </p>
          )}

          <button
            onClick={handleReview}
            disabled={!file || loading}
            className={`px-5 py-2 rounded-md text-sm font-semibold transition-colors ${
              !file || loading
                ? "bg-[#21262d] text-[#8b949e] cursor-not-allowed"
                : "bg-[#238636] hover:bg-[#2ea043] text-white cursor-pointer"
            }`}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin">⟳</span> Reviewing...
              </span>
            ) : (
              "Review Code"
            )}
          </button>
        </div>

        {/* Review Output */}
        {review && (
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 mb-6">
            <h2 className="text-[#58a6ff] text-sm font-semibold mb-4">
              📋 Review Result
            </h2>
            <pre
              ref={reviewRef}
              className="bg-[#0d1117] border border-[#30363d] rounded-md p-4 text-xs leading-relaxed overflow-y-auto max-h-96 whitespace-pre-wrap text-[#e6edf3]"
            >
              {review}
            </pre>
          </div>
        )}

        {/* Search Card */}
        <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
          <h2 className="text-[#58a6ff] text-sm font-semibold mb-4">
            🔍 Search past reviews
          </h2>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="e.g. security issues, complexity..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="flex-1 bg-[#0d1117] border border-[#30363d] rounded-md px-3 py-2 text-sm text-[#e6edf3] placeholder-[#8b949e] focus:outline-none focus:border-[#58a6ff]"
            />
            <button
              onClick={handleSearch}
              className="bg-[#238636] hover:bg-[#2ea043] text-white px-4 py-2 rounded-md text-sm font-semibold transition-colors"
            >
              Search
            </button>
          </div>

          {searchResult && (
            <pre className="mt-4 bg-[#0d1117] border border-[#30363d] rounded-md p-4 text-xs leading-relaxed overflow-y-auto max-h-72 whitespace-pre-wrap text-[#e6edf3]">
              {searchResult}
            </pre>
          )}
        </div>

      </div>
    </div>
  );
}