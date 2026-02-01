"use client"

import {useState} from "react";

export default function Home() {
  const [mode ,setMode]=useState("summarize");
  const[tone, setTone]=useState("simple");
  const[target, setTarget]=useState("tamil");
  const [text, setText]=useState("");
  const [output, setOutput]=useState("");
  const [loading, setLoading]=useState(false);

  const modes=[{
    key:"summarize",
    label:"Summarize"
  },{
    key:"rewrite",
    label:"Rewrite"
  },{
    key:"translate",
    label:"Translate"
  },]

  function loadSample(){
    setText("i Build a small feature to speedUp the app ,it loader faster now should notice the difference. there was a few changes in the Api an ui ")
  }
  async function OnCopy(){
    if(!output) return;
    await navigator.clipboard.writeText(output)
  }

 async function SendText() {
  setLoading(true);
  setOutput("");

  try {
    const res = await fetch("/api/transform", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        input: text,
        mode,
        tone: mode === "rewrite" ? tone : undefined,
        target: mode === "translate" ? target : undefined,
      }),
    });

    if (!res.ok) {
      throw new Error(`Server error: ${res.status}`);
    }

    const data = await res.json();
    setOutput(data.output);
  } catch (err) {
    console.error("Error =>", err);
    setOutput("Request failed. Please try again.");
  } finally {
    setLoading(false);
  }
}


  return (
   <main className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-gray-100">
  <div className="mx-auto max-w-7xl px-4 py-8">
    
    {/* Header - More compact and modern */}
    <header className="mb-8 text-center">
      <div className="inline-flex items-center justify-center gap-2 mb-3">
        <div className="w-2 h-2 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full"></div>
        <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-emerald-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
          TextFlow AI
        </h1>
      </div>
      <p className="text-sm text-gray-400 font-light">
        Transform text with advanced AI — instantly
      </p>
    </header>

    {/* Mode Selector - Pill style */}
    <div className="mb-8">
      <div className="flex justify-center">
        <div className="inline-flex rounded-full p-1 bg-black/30 backdrop-blur-sm border border-gray-800">
          {modes.map((m) => (
            <button
              key={m.key}
              onClick={() => setMode(m.key)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                mode === m.key
                  ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>
    </div>

    {/* Main Content - Split Layout with subtle divider */}
    <div className="grid gap-8 lg:grid-cols-2">
      
      {/* INPUT PANEL */}
      <div className="relative">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-2xl blur-sm"></div>
        <div className="relative rounded-2xl bg-gray-900/90 backdrop-blur-xl border border-gray-800 p-6">
          
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">Input</h2>
              <p className="text-xs text-gray-500 mt-1">Paste your text below</p>
            </div>
            <button
              onClick={loadSample}
              className="text-xs px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-emerald-400 transition-colors"
            >
              Load Sample
            </button>
          </div>

          <div className="relative mb-6">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Start typing or paste your content here..."
              className="w-full h-72 resize-none rounded-xl bg-black/50 border border-gray-800 p-4 text-sm text-gray-200 placeholder-gray-600 outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all"
            />
            <div className="absolute bottom-3 right-3 text-xs text-gray-500">
              {text.length} chars
            </div>
          </div>

          {/* Configuration */}
          <div className="space-y-4">
            {mode === "rewrite" && (
              <div className="space-y-2">
                <label className="text-xs font-medium text-gray-400">Writing Style</label>
                <div className="flex gap-2 flex-wrap">
                  {["Simple", "Professional", "Friendly", "Funny"].map((style) => (
                    <button
                      key={style}
                      onClick={() => setTone(style.toLowerCase())}
                      className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${
                        tone === style.toLowerCase()
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                          : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {mode === "translate" && (
              <div className="space-y-2">
                <label className="text-xs font-medium text-gray-400">Translate to</label>
                <div className="flex items-center gap-2">
                  <select
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    className="flex-1 rounded-lg bg-black/50 border border-gray-800 px-3 py-2 text-sm text-gray-200 outline-none focus:border-emerald-500/50"
                  >
                    <option value="Tamil">தமிழ் (Tamil)</option>
                    <option value="English">English</option>
                    <option value="Spanish">Español</option>
                    <option value="French">Français</option>
                    <option value="German">Deutsch</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Action Button */}
          <button
            onClick={SendText}
            disabled={loading}
            className="mt-6 w-full rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-3 font-medium text-white shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Processing...
              </div>
            ) : (
              "✨ Transform Text"
            )}
          </button>
        </div>
      </div>

      {/* OUTPUT PANEL */}
      <div className="relative">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur-sm"></div>
        <div className="relative rounded-2xl bg-gray-900/90 backdrop-blur-xl border border-gray-800 p-6">
          
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">Output</h2>
              <p className="text-xs text-gray-500 mt-1">Your transformed text</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={OnCopy}
                className="text-xs px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-cyan-400 transition-colors flex items-center gap-1"
              >
                <span>📋</span> Copy
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="h-72 overflow-auto whitespace-pre-wrap rounded-xl bg-black/50 border border-gray-800 p-4 text-sm text-gray-200">
              {output || (
                <div className="h-full flex flex-col items-center justify-center text-gray-600">
                  <div className="w-12 h-12 mb-3 rounded-full bg-gray-900 flex items-center justify-center">
                    <span className="text-2xl">✨</span>
                  </div>
                  <p className="text-sm">Your result will appear here</p>
                  <p className="text-xs mt-1 text-gray-700">Click "Transform Text" to begin</p>
                </div>
              )}
            </div>
            
            {output && (
              <div className="absolute bottom-3 right-3 text-xs text-gray-500">
                {output.length} chars
              </div>
            )}
          </div>

          {/* Clear Button */}
          <div className="mt-6 flex justify-between items-center">
            <button
              onClick={() => {
                setText("");
                setOutput("");
              }}
              className="text-xs text-gray-500 hover:text-gray-300 transition-colors flex items-center gap-1"
            >
              <span>🗑️</span> Clear All
            </button>
            
            {output && (
              <div className="text-xs text-emerald-500 animate-pulse">
                ✓ Transformation Complete
              </div>
            )}
          </div>
        </div>
      </div>
    </div>

    {/* Divider */}
    <div className="mt-8 flex items-center justify-center">
      <div className="h-px w-32 bg-gradient-to-r from-transparent via-gray-800 to-transparent"></div>
      <div className="px-4 text-xs text-gray-600">AI Powered • Fast • Secure</div>
      <div className="h-px w-32 bg-gradient-to-r from-transparent via-gray-800 to-transparent"></div>
    </div>

    {/* Footer */}
    <footer className="mt-8 text-center">
      <p className="text-xs text-gray-700">
        Powered by advanced AI models • Processed securely • No data stored
      </p>
    </footer>
  </div>
</main>
  );
}
