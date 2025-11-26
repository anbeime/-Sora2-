import React, { useState } from 'react';
import { StoryboardScene } from '../types';
import { Copy, Check, Clapperboard, Image as ImageIcon, MapPin, Clock, Zap, Heart } from 'lucide-react';

interface SceneCardProps {
  scene: StoryboardScene;
}

export const SceneCard: React.FC<SceneCardProps> = ({ scene }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden hover:border-indigo-500/50 transition-colors duration-300">
      {/* Header Info */}
      <div className="bg-slate-900/50 p-4 border-b border-slate-700 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-sm">
              #{scene.id}
            </span>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm text-slate-400">
               <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {scene.time_location}</span>
               <span className="hidden sm:inline text-slate-600">|</span>
               <span className="flex items-center gap-1"><Heart className="w-3 h-3 text-pink-400" /> {scene.emotion}</span>
            </div>
        </div>
        <div className="flex items-center gap-2">
            <span className="px-2 py-1 rounded bg-slate-800 text-xs font-mono text-slate-400 border border-slate-700">Gemini 2.5 Flash</span>
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-6">
        {/* Core Narrative */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-indigo-400 text-sm font-semibold uppercase tracking-wider">
            <Zap className="w-4 h-4" /> Action & Visuals
          </div>
          <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
            <span className="font-medium text-white">{scene.action}</span> — {scene.visual_description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Image Prompt Box */}
          <div className="bg-slate-900/80 rounded-lg p-4 border border-slate-700/50 relative group">
            <div className="flex items-center justify-between mb-2">
              <span className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                <ImageIcon className="w-3 h-3" /> Midjourney / SD Prompt
              </span>
              <button 
                onClick={() => copyToClipboard(scene.midjourney_prompt, 'mj')}
                className="text-slate-400 hover:text-white transition-colors"
                title="Copy Prompt"
              >
                {copiedField === 'mj' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-slate-400 text-xs font-mono leading-relaxed break-words">
              {scene.midjourney_prompt}
            </p>
          </div>

          {/* Sora Prompt Box */}
          <div className="bg-slate-900/80 rounded-lg p-4 border border-indigo-900/30 relative group">
            <div className="flex items-center justify-between mb-2">
              <span className="flex items-center gap-2 text-xs font-bold text-indigo-400 uppercase tracking-wider">
                <Clapperboard className="w-3 h-3" /> Sora 2.0 Video Prompt
              </span>
              <button 
                onClick={() => copyToClipboard(scene.sora_prompt, 'sora')}
                className="text-slate-400 hover:text-white transition-colors"
                title="Copy Prompt"
              >
                {copiedField === 'sora' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-slate-400 text-xs font-mono leading-relaxed break-words bg-indigo-950/10 rounded">
              {scene.sora_prompt}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};