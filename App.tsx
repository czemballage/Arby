
import React, { useState, useRef } from 'react';
import { VideoIdea, VideoDuration, AspectRatio, GenerationMode, LessonCategory } from './types';
import { generateVideoIdea, generateStartingFrame, analyzeImageForAnimation } from './services/geminiService';
import Header from './components/Header';
import IdeaCard from './components/IdeaCard';
import LoadingOverlay from './components/LoadingOverlay';

function App() {
  const [complexity, setComplexity] = useState<number>(2);
  const [slowness, setSlowness] = useState<number>(8);
  const [duration, setDuration] = useState<VideoDuration>(15);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('9:16');
  const [mode, setMode] = useState<GenerationMode>('OFFICIAL');
  const [category, setCategory] = useState<LessonCategory>('VOCABULARY');
  const [userIdeaInput, setUserIdeaInput] = useState('');
  const [currentIdea, setCurrentIdea] = useState<VideoIdea | null>(null);
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState('');
  
  const [customCharacter, setCustomCharacter] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => { setCustomCharacter(reader.result as string); };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (mode === 'OFFICIAL' && !customCharacter) {
      alert('ارفع صورة المعلم أولاً!');
      fileInputRef.current?.click();
      return;
    }

    setIsLoading(true);
    try {
      setLoadingMsg('صياغة الموقف التعليمي...');
      const idea = await generateVideoIdea(
        complexity, 
        slowness, 
        duration, 
        aspectRatio, 
        mode, 
        category,
        customCharacter || undefined, 
        userIdeaInput.trim() || undefined
      );
      
      setLoadingMsg('توليد الفريم المرجعي...');
      const image = await generateStartingFrame(idea.imagePrompt, aspectRatio, mode, customCharacter || undefined);
      
      setLoadingMsg('هيكلة برومبت Sora 2 (هيكل احترافي)...');
      const refinedAnimation = await analyzeImageForAnimation(image, idea.fullEnglishScript, idea.productionTimeline, duration, aspectRatio);
      
      setCurrentIdea({ ...idea, animationPrompt: refinedAnimation });
      setImageUrl(image);
    } catch (err) {
      console.error(err);
      alert('حدث خطأ في المحرك. حاول مرة أخرى.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-60">
      <Header />

      <main className="max-w-2xl mx-auto px-6 mt-16 space-y-16">
        
        {/* رفع الشخصية */}
        <section className="bg-white p-10 rounded-[3.5rem] border border-slate-200 shadow-sm" dir="rtl">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-slate-900 tracking-tight">هوية المعلم 👤</h3>
            {customCharacter && <button onClick={() => setCustomCharacter(null)} className="text-[10px] font-black text-red-500 underline uppercase">تغيير</button>}
          </div>
          {!customCharacter ? (
            <div 
              onClick={() => fileInputRef.current?.click()} 
              className="group border-2 border-dashed border-slate-100 rounded-[2.5rem] p-12 text-center cursor-pointer hover:bg-slate-50 hover:border-pink-200 transition-all shadow-inner"
            >
              <div className="text-3xl mb-4 grayscale group-hover:grayscale-0 transition-all">📸</div>
              <p className="font-black text-slate-800 text-md">تحميل صورة المعلم</p>
              <p className="text-slate-400 text-[10px] mt-2 font-bold italic">سيتم استخدام ملامحه في توليد الفريم والبرومبت</p>
            </div>
          ) : (
            <div className="flex items-center gap-8 p-6 bg-slate-50 rounded-[2.5rem] border border-slate-100">
              <img src={customCharacter} className="w-24 h-24 rounded-2xl object-cover border-4 border-white shadow-xl" alt="Teacher" />
              <div>
                <p className="font-black text-slate-900 text-md">تم رصد الهوية ✨</p>
                <p className="text-[10px] text-slate-400 font-bold leading-relaxed">المحرك الآن يضمن تناسق مظهر المعلم في جميع خطوات الإنتاج.</p>
              </div>
            </div>
          )}
          <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="image/*" />
        </section>

        {/* مختبر الإنتاج */}
        <section className="bg-white p-12 rounded-[3.5rem] border border-slate-200 shadow-xl" dir="rtl">
          <div className="space-y-12">
            
            <div className="bg-slate-100 p-2 rounded-2xl flex items-center shadow-inner">
              <button onClick={() => setMode('OFFICIAL')} className={`flex-1 py-4 rounded-xl transition-all font-black text-xs ${mode === 'OFFICIAL' ? 'bg-white text-slate-900 shadow-lg' : 'text-slate-400'}`}>الوضع الرسمي</button>
              <button onClick={() => setMode('RANDOM')} className={`flex-1 py-4 rounded-xl transition-all font-black text-xs ${mode === 'RANDOM' ? 'bg-white text-slate-900 shadow-lg' : 'text-slate-400'}`}>وضع عشوائي</button>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-black text-slate-900 mr-4 tracking-tighter">سياق الموقف (اختياري)</label>
              <textarea
                value={userIdeaInput}
                onChange={(e) => setUserIdeaInput(e.target.value)}
                placeholder="مثلاً: المعلم في المختبر يشرح تجربة كيميائية..."
                className="w-full p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] text-slate-800 font-bold outline-none focus:border-pink-200 transition-all shadow-inner min-h-[160px]"
              />
            </div>
          </div>
        </section>

        {currentIdea && !isLoading && <IdeaCard idea={currentIdea} imageUrl={imageUrl} />}
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-10 bg-gradient-to-t from-slate-50 via-slate-50/90 to-transparent z-50">
        <button
          onClick={handleGenerate}
          disabled={isLoading}
          className="w-full max-w-lg mx-auto py-8 bg-slate-900 text-white rounded-[2.5rem] text-xl font-black shadow-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-6 disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin" />
              <span>هيكلة الإنتاج السينمائي...</span>
            </>
          ) : (
            <>
              <span className="text-2xl">🎬</span>
              <span>توليد برومبت Sora 2 الموحد</span>
            </>
          )}
        </button>
      </div>

      {isLoading && <LoadingOverlay message={loadingMsg} />}
    </div>
  );
}

export default App;
