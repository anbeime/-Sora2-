import React, { useState } from 'react';
import { generateStoryboard } from './services/geminiService';
import { AppStatus, GenerationResult } from './types';
import { SceneCard } from './components/SceneCard';
import { Button } from './components/Button';
import { Sparkles, BookOpen, Film, AlertCircle } from 'lucide-react';

const DEFAULT_TEXT = `The night was thick with fog, wrapping around the old pier like a cold blanket. A solitary boy stood at the edge, his silhouette stark against the dim glow of a distant lighthouse. He shivered, not from the cold, but from expectation. Suddenly, the water broke. A fish made of pure silver light leaped into the air, illuminating the boy's surprised face. He reached out, his fingers brushing the droplets of light suspended in time.`;

const App: React.FC = () => {
  const [inputText, setInputText] = useState(DEFAULT_TEXT);
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!inputText.trim()) return;

    setStatus(AppStatus.GENERATING);
    setError(null);
    setResult(null);

    try {
      const data = await generateStoryboard(inputText);
      setResult(data);
      setStatus(AppStatus.COMPLETE);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
      setStatus(AppStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="space-y-1">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              StoryBoard AI <span className="text-slate-600 font-light mx-2">|</span> Sora Flow
            </h1>
            <p className="text-slate-400 text-sm md:text-base">
              Turn your novel into a professional storyboard and Sora 2.0 prompts in seconds.
            </p>
          </div>
          <div className="flex items-center gap-2">
             <span className="px-3 py-1 rounded-full bg-indigo-900/30 text-indigo-400 text-xs border border-indigo-500/30 font-medium flex items-center gap-2">
                <Sparkles className="w-3 h-3" /> Powered by Gemini 2.5
             </span>
          </div>
        </header>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Input */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-xl">
              <label htmlFor="novel-input" className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-indigo-400" /> Novel Segment
              </label>
              <textarea
                id="novel-input"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="w-full h-[400px] bg-slate-950 text-slate-300 border border-slate-800 rounded-lg p-4 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none leading-relaxed scrollbar-thin scrollbar-thumb-slate-700"
                placeholder="Paste your novel chapter or segment here..."
              />
              <div className="mt-4 flex flex-col gap-3">
                <Button 
                  onClick={handleGenerate} 
                  isLoading={status === AppStatus.GENERATING}
                  className="w-full py-3 text-base"
                >
                   {status === AppStatus.GENERATING ? 'Analyzing Narrative...' : 'Generate Storyboard & Prompts'}
                </Button>
                <p className="text-xs text-center text-slate-500">
                  Generates Scene Breakdown + MJ Prompts + Sora 2.0 Prompts
                </p>
              </div>
            </div>
            
            {/* Features Info Box */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 text-xs text-slate-400 space-y-2">
              <h3 className="font-semibold text-slate-300 mb-2">How it works:</h3>
              <ul className="space-y-1 list-disc pl-4">
                <li>Extracts Scenes, Emotion & Action beats</li>
                <li>Generates visual descriptions for consistency</li>
                <li>Outputs standard image prompts (MJ/SD)</li>
                <li>Outputs complex video prompts (Sora 2.0)</li>
              </ul>
            </div>
          </div>

          {/* Right Column: Output */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Film className="w-5 h-5 text-cyan-400" /> Generated Storyboard
              </h2>
              {result && (
                <span className="text-sm text-slate-400">
                  {result.scenes.length} Scenes Extracted
                </span>
              )}
            </div>

            {status === AppStatus.ERROR && (
              <div className="bg-red-900/20 border border-red-800/50 rounded-lg p-4 flex items-start gap-3 text-red-200">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold">Generation Failed</h3>
                  <p className="text-sm opacity-80">{error}</p>
                </div>
              </div>
            )}

            <div className="space-y-6">
              {status === AppStatus.IDLE && (
                 <div className="border-2 border-dashed border-slate-800 rounded-xl h-64 flex flex-col items-center justify-center text-slate-600 gap-4">
                    <Sparkles className="w-12 h-12 opacity-20" />
                    <p>Enter text and click generate to see the magic.</p>
                 </div>
              )}

              {result && result.scenes.map((scene) => (
                <SceneCard key={scene.id} scene={scene} />
              ))}
              
              {/* Fallback empty state for after generation but empty result */}
              {status === AppStatus.COMPLETE && (!result || result.scenes.length === 0) && (
                <div className="text-center p-8 text-slate-500">
                  No scenes could be extracted. Try a longer text segment.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;