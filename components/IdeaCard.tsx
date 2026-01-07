
import React, { useState } from 'react';
import { VideoIdea } from '../types';

interface Props {
  idea: VideoIdea;
  imageUrl?: string;
}

const IdeaCard: React.FC<Props> = ({ idea, imageUrl }) => {
  const [copied, setCopied] = useState(false);

  const copyPrompt = () => {
    if (!idea.animationPrompt) return;
    navigator.clipboard.writeText(idea.animationPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadImage = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!imageUrl) return;
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `Reference_Frame_${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-200 animate-all mb-40">
      
      {/* الفريم المرجعي */}
      {imageUrl && (
        <div className={`relative ${idea.aspectRatio === '9:16' ? 'aspect-[9/16]' : 'aspect-[16/9]'} bg-black`}>
          <img src={imageUrl} className="w-full h-full object-cover" alt="Reference Frame" />
          <div className="absolute top-6 right-6">
            <div className="bg-slate-900/80 backdrop-blur-md px-4 py-2 rounded-lg border border-white/20 text-[10px] font-black text-white uppercase tracking-wider">
              Starting Frame
            </div>
          </div>
          <button onClick={downloadImage} className="absolute bottom-6 right-6 bg-white p-3 rounded-xl shadow-2xl hover:scale-110 transition-all border border-slate-100">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-900" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      )}

      <div className="p-8 space-y-10" dir="rtl">
        
        {/* النص التعليمي */}
        <section className="bg-slate-900 p-8 rounded-[2rem] text-center shadow-inner">
          <p className="text-xl font-black text-white leading-relaxed mb-2" dir="ltr">"{idea.fullEnglishScript}"</p>
          <p className="text-slate-400 text-xs font-bold">{idea.fullArabicScript}</p>
        </section>

        {/* برومبت التحريك الطبيعي */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-pink-500 rounded-full"></span>
              <h4 className="font-black text-slate-900 text-sm">وصف تحريك الشخصية (Animation Prompt)</h4>
            </div>
            <span className="text-[10px] font-bold text-slate-400">نص وصفي مباشر</span>
          </div>
          
          <div className="relative group">
            <div className="bg-slate-50 p-6 rounded-2xl border-2 border-dashed border-slate-200 text-[11px] font-bold text-slate-600 leading-loose min-h-[140px]" dir="ltr">
              {idea.animationPrompt || "جاري توليد وصف الحركة..."}
            </div>
            <div className="absolute -bottom-2 -right-2">
              <button 
                onClick={copyPrompt}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-[10px] font-black shadow-xl transition-all ${copied ? 'bg-green-500 text-white' : 'bg-slate-900 text-white hover:scale-105 active:scale-95'}`}
              >
                {copied ? '✓ تم النسخ' : 'نسخ برومبت التحريك ⚡'}
              </button>
            </div>
          </div>
          <p className="text-[9px] text-slate-400 font-bold mr-2 italic">
            * انسخ هذا الوصف لاستخدامه في برامج تحريك الصور (Image-to-Video) لتحويل الصورة أعلاه إلى فيديو.
          </p>
        </section>

        {/* خطوات الحركة */}
        <section className="space-y-4">
          <h4 className="font-black text-slate-900 text-xs mr-2">منطق المشاهد (Scene Logic)</h4>
          <div className="grid gap-3">
            {idea.productionTimeline.map((step, idx) => (
              <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center gap-4">
                <span className="bg-white text-slate-400 text-[9px] font-black px-2 py-1 rounded shadow-sm border border-slate-100">{step.timestamp}</span>
                <p className="text-[10px] font-bold text-slate-500">{step.characterAction}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
      
      <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-center">
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Cartoon AI Studio v4.2</p>
      </div>
    </div>
  );
};

export default IdeaCard;
