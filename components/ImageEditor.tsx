
import React, { useState, useRef } from 'react';
import { editImage } from '../services/geminiService';
import { ImageIcon, Wand2, Loader2, Download, RefreshCw, Upload, Image as ImageLucide } from 'lucide-react';

const ImageEditor: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [description, setDescription] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setEditedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!image || !prompt.trim()) return;

    setLoading(true);
    try {
      const base64Image = image.split(',')[1];
      const result = await editImage(base64Image, prompt);
      setEditedImage(result.imageUrl);
      setDescription(result.text);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-pink-100 rounded-xl text-pink-600">
            <Wand2 />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Label Designer (AI Edit)</h2>
            <p className="text-gray-500">Transform medicine photos or design new labels with AI prompts.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Source Image */}
          <div className="space-y-4">
            <label className="block text-sm font-semibold text-gray-700">Original Photo</label>
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="relative aspect-video w-full rounded-2xl border-2 border-dashed border-gray-200 hover:border-pink-400 transition-all cursor-pointer overflow-hidden bg-gray-50 group"
            >
              {image ? (
                <img src={image} alt="Original" className="w-full h-full object-contain" />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 gap-2">
                  <Upload size={32} className="group-hover:text-pink-500" />
                  <span className="text-sm font-medium">Click to upload base image</span>
                </div>
              )}
              <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
            </div>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., Make the label look vintage and add a floral pattern background..."
              className="w-full p-4 h-24 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pink-500 outline-none resize-none text-sm"
            />
            <button
              onClick={handleEdit}
              disabled={loading || !image || !prompt.trim()}
              className="w-full bg-pink-600 hover:bg-pink-700 disabled:bg-gray-300 text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-pink-200"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={20} />}
              {loading ? 'AI is generating...' : 'Apply Magic Edit'}
            </button>
          </div>

          {/* Result Image */}
          <div className="space-y-4">
            <label className="block text-sm font-semibold text-gray-700">AI Result</label>
            <div className="aspect-video w-full rounded-2xl border border-gray-100 overflow-hidden bg-gray-50 flex items-center justify-center">
              {editedImage ? (
                <img src={editedImage} alt="Edited" className="w-full h-full object-contain" />
              ) : (
                <div className="flex flex-col items-center justify-center text-gray-300 gap-2">
                  <ImageLucide size={48} />
                  <span className="text-sm">Modified image will appear here</span>
                </div>
              )}
            </div>
            {editedImage && (
              <div className="flex gap-2">
                <a 
                  href={editedImage} 
                  download="homeo-label-edit.png"
                  className="flex-1 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 py-3 rounded-xl flex items-center justify-center gap-2 font-medium"
                >
                  <Download size={18} /> Download
                </a>
                <button 
                  onClick={() => setEditedImage(null)}
                  className="px-4 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-xl flex items-center justify-center"
                >
                  <RefreshCw size={18} />
                </button>
              </div>
            )}
            {description && (
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                <p className="text-xs text-gray-600 italic leading-snug">{description}</p>
              </div>
            )}
          </div>
        </div>
        
        <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100 flex gap-3">
          <Wand2 className="text-indigo-500 shrink-0 mt-1" size={18} />
          <div>
            <h4 className="text-sm font-bold text-indigo-900">Creative Prompts to Try:</h4>
            <ul className="text-xs text-indigo-700 mt-1 list-disc list-inside space-y-1">
              <li>"Add a retro 1920s pharmacy aesthetic to this label"</li>
              <li>"Remove the background and put the bottle on a clean white laboratory table"</li>
              <li>"Add a bright sunshine effect and some green leaves around the medicine"</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

// Local icon helper
const Sparkles = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>
);

export default ImageEditor;
