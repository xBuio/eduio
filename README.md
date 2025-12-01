# 🎓 Eduio - SPAN 2 Smart Study Hub

> **ODTÜ (METU) SPAN 2 İngilizce kursu için geliştirilmiş, yapay zeka destekli yeni nesil akıllı çalışma platformu.**

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![React](https://img.shields.io/badge/React-19.2.0-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6)
![Vite](https://img.shields.io/badge/Vite-6.2-646cff)
![Gemini AI](https://img.shields.io/badge/AI-Gemini%202.5-8E75B2)

---

## 🌟 Proje Hakkında

**Eduio**, ODTÜ SPAN 2 (Pre-Intermediate/Intermediate) öğrencileri için özel olarak tasarlanmış kapsamlı bir öğrenme asistanıdır. Google Gemini 2.5 yapay zeka modellerini kullanarak öğrencilere kişiselleştirilmiş, interaktif ve verimli bir çalışma deneyimi sunar.

Platform, statik ders materyallerini (PDF, video, metin) interaktif öğrenme araçlarına dönüştürür ve 7/24 erişilebilir bir "AI Profesör" ile konuşma ve yazma pratiği imkanı sağlar.

---

## ✨ Özellikler ve Ekran Görüntüleri

### 1. 🔐 Modern Giriş ve Güvenlik
Neural Particle Network arka planı ve Glassmorphism tasarımı ile premium bir giriş deneyimi.
![Login Screen](screenshots/login.png)

### 2. 📊 Akıllı Dashboard (Bento Grid)
Tüm ilerlemenizi tek bakışta görün. Haftalık görevler, yaklaşan quizler ve hızlı erişim menüleri ile organize olun.
![Dashboard](screenshots/dashboard.png)

### 3. 📚 Müfredat Takibi (Syllabus)
8 haftalık SPAN 2 programını takip edin. Hangi hafta hangi konuların işleneceğini, ödevleri ve sınav tarihlerini görüntüleyin.
![Curriculum](screenshots/curriculum.png)

### 4. 🧠 Kelime Çalışması ve Flashcardlar
400+ kelimelik SPAN 2 kelime bankası. Leitner kutu sistemi ile çalışan akıllı flashcardlar ve haftalık kelime listeleri.
![Vocabulary](screenshots/vocab.png)

### 5. 🎯 Değerlendirme Merkezi
Writing, Reading, Listening ve Grammar becerilerinizi test edin. Yapay zeka, kompozisyonlarınızı anında puanlar ve detaylı geri bildirim verir.
![Assessment Center](screenshots/assessment.png)

### 6. 🎥 Video Analiz ve Açıklayıcı
YouTube videolarını yapay zeka ile analiz edin. Video içeriğini ODTÜ profesörü tarzında özetler ve önemli kelimeleri vurgular.
![Video Study](screenshots/video-study.png)

### 7. 🎙️ AI Profesör - Sesli Mod (Living Orb)
Gemini Live API ile güçlendirilmiş, gerçek zamanlı sesli sohbet. "Living Orb" visualizer ile konuşmanıza tepki veren, akıcı ve doğal bir konuşma pratiği.
![Voice Mode](screenshots/orb.png)

### 8. 💬 AI Profesör - Sohbet Modu
Ders konuları, gramer kuralları veya genel sohbet için 7/24 hazır asistan. Anlamadığınız konuları sorun, anında yanıt alın.
![Chat Mode](screenshots/Ekran%20görüntüsü%202025-12-01%20220430.png)

---

## 🛠️ Teknolojiler

Bu proje en güncel web teknolojileri ile geliştirilmiştir:

- **Frontend Framework:** React 19
- **Dil:** TypeScript 5.8
- **Build Tool:** Vite 6.2
- **Styling:** TailwindCSS 3.4
- **AI Entegrasyonu:** Google GenAI SDK (Gemini 2.5 Flash & Pro)
- **Visuals:** React Three Fiber, WebGL, GLSL Shaders
- **State Management:** React Hooks & Context

---

## 🚀 Kurulum ve Çalıştırma

Projeyi yerel ortamınızda çalıştırmak için aşağıdaki adımları izleyin:

### Gereksinimler
- Node.js (v18+)
- npm veya yarn

### Adım 1: Projeyi Klonlayın
```bash
git clone https://github.com/yourusername/eduio.git
cd eduio
```

### Adım 2: Bağımlılıkları Yükleyin
```bash
npm install
```

### Adım 3: API Anahtarını Ayarlayın
Kök dizinde `.env.local` dosyası oluşturun ve Gemini API anahtarınızı ekleyin:
```env
VITE_API_KEY=AIzaSy...
```
> API anahtarını [Google AI Studio](https://aistudio.google.com/) üzerinden ücretsiz alabilirsiniz.

### Adım 4: Uygulamayı Başlatın
```bash
npm run dev
```
Tarayıcınızda `http://localhost:3000` adresine gidin.

---

## 📁 Proje Yapısı

```
c:/eduio/
├── components/          # React bileşenleri
│   ├── visuals/        # WebGL/Canvas görselleştirmeleri (LivingOrb vb.)
│   ├── AITutor.tsx     # AI Asistan ana modülü
│   ├── Dashboard.tsx   # Ana kontrol paneli
│   └── ...
├── services/           # API servisleri (Gemini AI)
├── screenshots/        # Dokümantasyon görselleri
├── App.tsx             # Ana uygulama router yapısı
└── constants.ts        # Müfredat ve sabit veriler
```

---

## 📝 Lisans

Bu proje eğitim amaçlı geliştirilmiştir. Tüm hakları saklıdır.

---

**Made with ❤️ for ODTÜ Students**
