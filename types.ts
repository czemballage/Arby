
export type VideoDuration = 10 | 15;
export type AspectRatio = '9:16' | '16:9';
export type GenerationMode = 'OFFICIAL' | 'RANDOM';
export type LessonCategory = 'VOCABULARY' | 'SITUATIONS' | 'IDIOMS' | 'GRAMMAR_HACK' | 'SURPRISE';

export interface ProductionStep {
  timestamp: string;
  characterAction: string; // وصف حركة الجسد الواقعية
  environmentalFocus: string; // العنصر الموجود في البيئة الذي يتم التركيز عليه
  dialogueSync: string; // النص المنطوق في هذه اللحظة
  technicalNote: string; // ملاحظة تقنية للموديل لضمان عدم التشوه
}

export interface QualityReport {
  anatomicalConsistency: string; // تناسق حركة الجسد
  environmentalLogic: string; // منطقية وجود العناصر في المشهد
  educationalClarity: string;
}

export interface VideoIdea {
  arabicTitle: string;
  englishTitle: string;
  arabicDescription: string;
  fullEnglishScript: string;
  fullArabicScript: string;
  productionTimeline: ProductionStep[];
  qualityReport: QualityReport;
  imagePrompt: string;
  animationPrompt: string;
  complexity: number;
  slowness: number;
  duration: VideoDuration;
  aspectRatio: AspectRatio;
  mode: GenerationMode;
  category: LessonCategory;
}
