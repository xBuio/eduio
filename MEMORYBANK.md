# 🎓 EDUIO - SPAN 2 Smart Study Hub
## Project Memory Bank

**Last Updated:** 2025-12-01  
**Project Type:** Educational Web Application  
**Tech Stack:** React 19, TypeScript, Vite, TailwindCSS, Google Gemini AI  
**Purpose:** ODTÜ (METU) SPAN 2 English Course Study Platform

## Current State
- **Design Polish (2025-12-01):**
    - Implemented "Frosted Daylight" theme for Light Mode across all major components.
    - Updated Global Background to `bg-gray-50`.
    - Refined Sidebar and Header glassmorphism (`bg-white/80`, `backdrop-blur-md`, `border-gray-200/50`).
    - Fixed Vocabulary Week Heading layout in `Curriculum.tsx`.
    - Ensured consistent glass styles in `SmartNotebook`, `AITutor`, `AssessmentCenter`, and `Dashboard`.
    - Confirmed `ClipboardCheck` icon for Practice section in Sidebar.
    - **Hotfix (2025-12-01):** Disabled Service Worker (`sw.js`) registration in `index.html` to resolve "White Screen" / `Failed to fetch` errors in development environment. Added auto-unregister script.
    - **Smart Dashboard (2025-12-01):** Implemented Bento Grid layout for Home view (`DashboardHome.tsx`) with Frosted Daylight theme, progress tracking, and quick actions.
    - **Navigation Persistence (2025-12-01):** Implemented navigation state persistence using `localStorage` (`eduio_current_view`) with auto-clear on logout.

---

## 📋 Project Overview

**Eduio**, ODTÜ (Middle East Technical University) öğrencileri için tasarlanmış akıllı bir İngilizce öğrenme platformudur. SPAN 2 (Pre-Intermediate/Intermediate) seviyesindeki öğrencilere müfredat takibi, kelime kartları, AI destekli not alma, yazma pratikleri ve konuşma pratiği gibi kapsamlı özellikler sunar.

---

## 🏗️ Project Structure

```
c:/eduio/
├── components/
│   ├── AITutor.tsx          - Ana AI öğretmen modu seçici (chat/speech)
│   ├── AssessmentCenter.tsx - Yazma/Okuma/Dil bilgisi değerlendirme merkezi
│   ├── ChatBot.tsx          - Metin tabanlı AI chat asistanı
│   ├── Curriculum.tsx       - SPAN müfredat görüntüleyici (Syllabus/Vocab/Grammar)
│   ├── Dashboard.tsx        - Kullanıcı ana paneli ve istatistikler
│   ├── ErrorBoundary.tsx    - Hata yakalama ve fallback UI
│   ├── LoginPage.tsx        - Giriş sayfası (Neural Particle Background)
│   ├── MarkdownWithVocab.tsx - Markdown renderer + kelime vurgu sistemi
│   ├── ParticleBackground.tsx - Canvas tabanlı interaktif arka plan
│   ├── SmartNotebook.tsx    - PDF/görsel analizi ile akıllı not defteri
│   ├── SpeakingBot.tsx      - Gemini Live API ile gerçek zamanlı konuşma pratiği
│   └── YoutubeStudy.tsx     - YouTube video analizi ve açıklama
├── services/
│   └── geminiService.ts     - Google Gemini AI entegrasyonu
├── App.tsx                  - Ana uygulama yapısı ve routing
├── constants.ts             - SYLLABUS, VOCABULARY_LIST, GRAMMAR_TOPICS verileri
├── types.ts                 - TypeScript tip tanımları
├── index.html              - HTML template
├── index.tsx               - React root
├── package.json            - Bağımlılıklar
├── vite.config.ts          - Vite yapılandırması
└── .env.local              - API KEY (gitignore'da)
```

---

## 🎯 Core Features

### 1. **SPAN Curriculum Tracker** (`Curriculum.tsx`)
- **Schedule Tab:** 8 haftalık syllabus, ödevler, değerlendirmeler
- **Vocab Tab:** Haftaya göre gruplandırılmış 400+ kelime
  - Flashcard sistemi (flip animasyonu)
  - SRS (Spaced Repetition System) - Leitner Box mantığı
  - Kelime/tanım/örnek cümle gösterimi
- **Grammar Tab:** Unit 7-10 ve High Note 3 Prof. notları (Markdown formatted)
  - Present Perfect, Relative Clauses, Passive Voice, Conditionals vb.

### 2. **Smart Notebook** (`SmartNotebook.tsx`)
- **PDF/Görsel Yükleme:** Gemini Vision API ile analiz
- **Speech-to-Text:** Sesli not alma (Dictation)
- **AI Organize:** Raw notları akademik formata dönüştürme
- **Tag Sistemi:** Notları etiketlerle organize etme
- **Search & Filter:** Başlık ve tag bazlı filtreleme
- **Live Preview:** Markdown preview (MarkdownWithVocab ile vocab highlight)
- **Edit/Delete:** Not güncelleme ve silme (modal confirmation)
- **LocalStorage:** Offline not saklama

### 3. **Assessment Center** (`AssessmentCenter.tsx`)
- **Writing:** Kompozisyon yazma + AI feedback (grade /15)
- **Language:** Cloze test (boşluk doldurma) - inline input sistemi
- **Vocabulary:** Çoktan seçmeli kelime quizleri
- **Reading:** Akademik reading passage + comprehension questions
- **Feedback Panel:** Prof. geribildirim (split view)

### 4. **Video Explainer** (`YoutubeStudy.tsx`)
- YouTube link + manual description/transcript girişi
- Gemini ile video içeriği analizi
- ODTÜ Prof. tarzında açıklama (vocab highlighted)
- Embedded YouTube player

### 5. **AI Professor** (`AITutor.tsx`)
- **Text Chat Mode** (`ChatBot.tsx`):
  - Gemini 2.5 Flash chat session
  - Streaming responses
  - Markdown + vocab highlight
  - Grammar/Syllabus soruları
  
- **Voice Mode** (`SpeakingBot.tsx`):
  - Gemini 2.5 Live API
  - Gerçek zamanlı ses akışı
  - Kore voice (prebuilt)
  - **Living AI Orb Visualizer** (`LivingOrb.tsx`):
    - WebGL-powered 3D sphere with custom GLSL shaders
    - Audio-reactive displacement using Perlin noise
    - Dynamic color blending (Indigo → Rose/Red)
    - Fluid, organic morphing based on microphone input
    - Additive blending for ethereal glow effect
    - 60fps performance with React Three Fiber
  - Modern dark UI with ethereal gradients
  - 4 conversation scenarios (General, Cafe, Interview, Office Hours)

### 6. **Vocabulary Highlighting System** (`MarkdownWithVocab.tsx`)
- **Otomatik Vurgu:** 400+ kelimeyi metinlerde otomatik tespit
- **Apple-style Tooltips:** Hover ile definition/source gösterimi
- **Regex Optimizasyonu:** Uzundan kısaya sıralama, whole-word matching

### 7. **Authentication & UI Experience** (`LoginPage.tsx`, `ParticleBackground.tsx`)
- **Neural Particle Network:** Canvas tabanlı, mouse etkileşimli dinamik arka plan.
- **Glassmorphism Login:** Premium blur efektleri ve modern form tasarımı.
- **Secure Simulation:** Demo giriş simülasyonu ve validasyon.

---

## 🎨 Design System

### Visual Effects
- **Neural Particle Network:** Interaktif, bağlantılı noktalar ağı (Canvas).
- **Spotlight Effect:** Mouse-following radial gradient (Purple/Indigo glow).
- **Glassmorphism:** `bg-gray-900/60`, `backdrop-blur-md`, `border-white/10`.
- **Dark Mode:** Full system-wide dark mode support (toggleable).

### Renkler
- **Primary:** Indigo (600/700) - Butonlar, vurgular
- **Secondary:** Red (ODTÜ rengi) - Schedule, bazı vurgular
- **Neutral:** Gray scale - Backgrounds, text
- **Success:** Green - Feedback panels
- **Warning:** Orange - Assessments

### Typography
- **Font Family:** Plus Jakarta Sans (primary), Outfit, Inter (fallbacks)
- **Weights:** 300 (light), 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

### Components
- **Logo:** Custom Eduio Figure Logo (replaced generic 'E')
- **Rounded Corners:** `rounded-xl` (12px), `rounded-2xl` (16px), `rounded-3xl` (24px)
- **Shadows:** `shadow-sm`, `shadow-md`, `shadow-lg`, `shadow-2xl`
- **Transitions:** `transition-all duration-200/700`

### Scrollbar (Apple-style)
- Width: 8px
- Thumb: #C1C1C1 → #A8A8A8 (hover)
- Track: transparent

---

## 📊 Data Structure

### Syllabus (`SyllabusWeek`)
```typescript
{
  weekNum: number;
  dates: string;
  focusTopics: string[];
  grammar: string[];
  homework: string[];
  assessments?: string[];
}
```

### Vocabulary (`VocabularyItem`)
```typescript
{
  word: string;
  definition: string;
  example: string;
  week: number;
  source: string; // "RHO8", "MTR W1", etc.
}
```

### Note (`Note`)
```typescript
{
  id: string;
  title: string;
  content: string; // Markdown
  date: string; // ISO
  tags: string[];
}
```

---

## 🤖 AI Integration

### Gemini Models
1. **gemini-2.5-flash**
   - PDF/Image analysis
   - Writing feedback
   - Assessment generation
   - Video explanations
   
2. **gemini-2.5-flash** (Chat mode)
   - Chat mode
   - Note organization
   
3. **gemini-2.5-flash-native-audio-preview-09-2025**
   - Live voice conversation

### System Instructions
- **ODTU_PROFESSOR_INSTRUCTION:** Akademik ton, exam strategies, gentle corrections
- **VOCAB_CONTEXT:** Active word list injection
- **CHAT_INSTRUCTION:** Text chat için özel direktifler
- **SYSTEM_INSTRUCTION (Voice):** Concise spoken responses (1-3 sentences)

### API Functions
- `analyzePdfContent(base64, mimeType)` → Summary + vocab extraction
- `explainYoutubeVideo(description)` → Lecture-style explanation
- `generateWritingFeedback(text, topic)` → Grade + corrections
- `generateAssessment(type)` → Quiz generation
- `organizeNotes(raw)` → Structured guide

---

## 🔧 Technical Details

### Environment
- **Node.js** required
- **API Key:** `process.env.API_KEY` (.env.local file)
- **Build Tool:** Vite 6.2.0
- **TypeScript:** 5.8.2

### Key Dependencies
```json
{
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "@google/genai": "^1.30.0",
  "react-markdown": "^10.1.0"
}
```

### Dev Commands
```bash
npm install       # Bağımlılıkları yükle
npm run dev       # Dev server (Vite)
npm run build     # Production build
npm run preview   # Preview build
```

### Vite Config
- **React plugin:** @vitejs/plugin-react
- **Define:** `process.env.API_KEY` → `import.meta.env.VITE_API_KEY`

---

## 📝 Local Storage

### Keys
- `span2_notes`: JSON array of Note objects
- `theme`: 'light' | 'dark'
- `language`: 'en' | 'tr'
- `vocab_srs`: SRS state for flashcards
- `eduio_current_view`: Current navigation section (persists across reloads)

### Save/Load Logic
- **Save:** `onSave(title, content, tags, id?)` → localStorage.setItem
- **Load:** useEffect on App.tsx mount
- **Delete:** `onDelete(id)` → filter + update localStorage

---

## 🎤 Voice Mode Technical

### Audio Processing
- **Input:** 16kHz, 1 channel, PCM (microphone → ScriptProcessor → Int16 → base64)
- **Output:** 24kHz, 1 channel (Gemini → base64 → AudioBuffer → playback)
- **WebAudio API:** AudioContext, AudioBufferSourceNode
- **Streaming:** Real-time duplex (send mic, receive audio chunks)

### UI States
- `isConnected`: Session active
- `isSpeaking`: Model is talking (disable interruption, show waveform)
- `audioLevel`: Mic volume for visual feedback

---

## 🐛 Known Issues & Improvements Needed
5. **💾 Note Export:** PDF/Markdown export özelliği (Markdown export eklendi, PDF eksik)
   
6. **🔍 Advanced Search:** Full-text note search eksik (sadece title)
   
7. **📊 Progress Tracking:** Öğrenci ilerleme takibi yok
   - Quiz scores history
   - Vocabulary mastery tracking

### Low Priority
8. **🔔 Notifications:** Quiz reminder sistemi

---

## 🚀 Future Enhancements

### Phase 1 (Critical)
- [x] Gemini model adlarını güncelle
- [x] API key yönetimini düzelt (.env.local → VITE_API_KEY)
- [x] Error boundary ekle (React Error Boundary)
- [ ] Mobile responsive layout

### Phase 2 (Feature)
- [x] Dark mode
- [x] Multi-language support (Basic EN/TR)
- [ ] Note export (PDF)
- [ ] Progress dashboard (charts)
- [ ] Vocabulary quiz mode (flashcard style)
- [ ] Reading speed tracker

### Phase 3 (Polish)
- [x] UI/UX Polish (Light/Dark Mode, Icons)
- [ ] Accessibility (ARIA labels, keyboard nav)
- [ ] PWA support (offline mode)
- [ ] Analytics integration

---

**End of Memory Bank**  
*For updates or questions, refer to this document.*
