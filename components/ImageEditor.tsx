
import React, { useState, useRef } from 'react';
import { editImageWithGuru } from '../geminiService';
import { Upload, Wand2, RefreshCw, Download, Image as ImageIcon, Sparkles, AlertCircle } from 'lucide-react';

const ImageEditor: React.FC = () => {
  const [sourceImage, setSourceImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('');
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMimeType(file.type);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setSourceImage(base64);
        setResultImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!sourceImage || !prompt.trim()) return;
    
    setIsProcessing(true);
    setError(null);
    try {
      const b64Data = sourceImage.split(',')[1];
      const result = await editImageWithGuru(b64Data, mimeType, prompt);
      if (result) {
        setResultImage(result);
      } else {
        setError("AI could not generate an edited version of this image.");
      }
    } catch (err) {
      setError("The Creative Engine encountered an error. Please try a different prompt.");
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadImage = () => {
    if (!resultImage) return;
    const link = document.createElement('a');
    link.href = resultImage;
    link.download = `bd-guru-edit-${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="bg-white rounded-[80px] p-20 text-brand relative overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.5)] border-[12px] border-white/10">
        <div className="relative z-10">
          <div className="bg-brand text-white px-8 py-3 rounded-full text-[12px] font-black uppercase tracking-widest mb-12 inline-block shadow-2xl italic">
            CREATIVE STUDIO
          </div>
          <h2 className="text-8xl md:text-9xl font-black mb-10 uppercase tracking-tighter leading-[0.8] text-brand drop-shadow-xl italic">Image Lab</h2>
          <p className="text-brand text-2xl leading-tight mb-12 font-black uppercase tracking-tighter opacity-80 border-l-[12px] border-brand pl-12 max-w-2xl italic">
            Transform brand assets using AI power. Describe your vision, and the Guru will manifest it.
          </p>
        </div>
        <div className="absolute -right-20 -top-20 w-[600px] h-[600px] bg-brand/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Input Control Panel */}
        <div className="space-y-8">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className={`relative aspect-video rounded-[60px] border-8 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all group overflow-hidden ${
              sourceImage ? 'border-white/40 bg-white/5' : 'border-white/20 hover:border-white/60 bg-white/5 hover:bg-white/10'
            }`}
          >
            {sourceImage ? (
              <>
                <img src={sourceImage} className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all" alt="Source" />
                <div className="absolute inset-0 bg-brand/20 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <RefreshCw className="w-16 h-16 text-white mb-4 animate-spin-slow" />
                  <span className="font-black text-xl uppercase tracking-tighter italic">Replace Asset</span>
                </div>
              </>
            ) : (
              <div className="text-center p-12">
                <div className="w-24 h-24 bg-white/10 rounded-[35px] flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform">
                  <Upload className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-3xl font-black uppercase tracking-tighter mb-4 italic">Upload Asset</h3>
                <p className="font-bold opacity-40 uppercase text-xs tracking-widest italic">Supports PNG, JPG (Max 5MB)</p>
              </div>
            )}
            <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
          </div>

          <div className="bg-white rounded-[60px] p-12 shadow-2xl relative">
            <h3 className="text-brand text-4xl font-black uppercase tracking-tighter mb-8 flex items-center gap-4 italic">
              <Sparkles className="w-8 h-8" /> Transformation
            </h3>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. 'Add a retro architectural filter' or 'Convert to a blueprint sketch'..."
              className="w-full bg-slate-50 border-4 border-transparent rounded-[35px] px-10 py-8 text-xl font-black focus:border-brand transition-all outline-none text-slate-800 placeholder:text-slate-300 min-h-[180px] mb-8 italic"
            />
            <button
              onClick={handleEdit}
              disabled={!sourceImage || !prompt.trim() || isProcessing}
              className="w-full bg-brand text-white py-10 rounded-[40px] font-black text-3xl uppercase tracking-widest hover:scale-105 transition-all shadow-[0_30px_60px_rgba(0,0,0,0.4)] active:scale-95 disabled:opacity-50 flex items-center justify-center gap-6 group italic"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-10 h-10 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  < Wand2 className="w-10 h-10 group-hover:rotate-12 transition-transform" />
                  Manifest Vision
                </>
              )}
            </button>
            {error && (
              <div className="mt-8 p-6 bg-red-50 rounded-[25px] flex items-center gap-4 text-red-600 border-2 border-red-100 animate-in shake">
                <AlertCircle className="w-6 h-6 shrink-0" />
                <span className="font-black uppercase text-sm italic">{error}</span>
              </div>
            )}
          </div>
        </div>

        {/* Output Panel */}
        <div className="relative">
          <div className="bg-white/5 border-8 border-white/10 rounded-[70px] aspect-[4/5] flex flex-col overflow-hidden relative group">
            {resultImage ? (
              <>
                <img src={resultImage} className="w-full h-full object-cover animate-in fade-in zoom-in duration-1000" alt="Result" />
                <div className="absolute top-8 right-8 flex gap-4">
                  <button 
                    onClick={downloadImage}
                    className="bg-white text-brand p-6 rounded-full shadow-2xl hover:scale-110 transition-all flex items-center gap-3 font-black uppercase text-sm"
                  >
                    <Download className="w-8 h-8" />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
                {isProcessing ? (
                  <div className="relative w-48 h-48">
                    <div className="absolute inset-0 border-8 border-white/20 rounded-full"></div>
                    <div className="absolute inset-0 border-8 border-brand rounded-full border-t-transparent animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                       <Sparkles className="w-20 h-20 text-brand animate-pulse" />
                    </div>
                  </div>
                ) : (
                  <>
                    <ImageIcon className="w-32 h-32 text-white/5 mb-10" />
                    <p className="font-black text-4xl uppercase tracking-tighter opacity-10 italic">Waiting for Manifestation</p>
                  </>
                )}
              </div>
            )}
            
            {/* Before indicator if result exists */}
            {resultImage && sourceImage && (
              <div className="absolute bottom-10 left-10 group/thumb">
                <div className="w-32 aspect-video bg-white/10 rounded-[20px] overflow-hidden border-2 border-white/20 transition-all hover:scale-150 origin-bottom-left cursor-help">
                  <img src={sourceImage} className="w-full h-full object-cover" alt="Original" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <span className="text-[10px] font-black uppercase tracking-widest text-white italic">Original</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageEditor;
