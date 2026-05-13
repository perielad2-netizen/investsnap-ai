import { useEffect, useState } from "react";
import "./App.css";

const countryToLanguage = {
  IL: "he",

  US: "en",
  GB: "en",
  CA: "en",
  AU: "en",
  NZ: "en",
  IE: "en",
  IN: "en",
  ZA: "en",
  SG: "en",

  RU: "ru",
  UA: "ru",
  BY: "ru",
  KZ: "ru",

  FR: "fr",
  BE: "fr",
  CH: "fr",

  ES: "es",
  MX: "es",
  AR: "es",
  CO: "es",
  CL: "es",
  PE: "es",
  VE: "es",

  SA: "ar",
  AE: "ar",
  EG: "ar",
  JO: "ar",
  MA: "ar",
  QA: "ar",
  KW: "ar",
  BH: "ar",
  OM: "ar",
  LB: "ar",

  DE: "en",
  IT: "en",
  NL: "en",
  BR: "en",
  PT: "en",
  TR: "en",
  JP: "en",
  CN: "en",
  KR: "en",
  TH: "en",
  PH: "en",
  ID: "en",
  VN: "en",
  GR: "en",
  PL: "en",
  RO: "en",
  SE: "en",
  NO: "en",
  DK: "en",
  FI: "en",
};

const countries = [
  { code: "IL", name: "🇮🇱 Israel" },

  { code: "US", name: "🇺🇸 United States" },
  { code: "GB", name: "🇬🇧 United Kingdom" },
  { code: "CA", name: "🇨🇦 Canada" },
  { code: "AU", name: "🇦🇺 Australia" },
  { code: "NZ", name: "🇳🇿 New Zealand" },
  { code: "IE", name: "🇮🇪 Ireland" },
  { code: "IN", name: "🇮🇳 India" },
  { code: "ZA", name: "🇿🇦 South Africa" },
  { code: "SG", name: "🇸🇬 Singapore" },

  { code: "RU", name: "🇷🇺 Russia" },
  { code: "UA", name: "🇺🇦 Ukraine" },
  { code: "BY", name: "🇧🇾 Belarus" },
  { code: "KZ", name: "🇰🇿 Kazakhstan" },

  { code: "FR", name: "🇫🇷 France" },
  { code: "BE", name: "🇧🇪 Belgium" },
  { code: "CH", name: "🇨🇭 Switzerland" },

  { code: "ES", name: "🇪🇸 Spain" },
  { code: "MX", name: "🇲🇽 Mexico" },
  { code: "AR", name: "🇦🇷 Argentina" },
  { code: "CO", name: "🇨🇴 Colombia" },
  { code: "CL", name: "🇨🇱 Chile" },
  { code: "PE", name: "🇵🇪 Peru" },
  { code: "VE", name: "🇻🇪 Venezuela" },

  { code: "SA", name: "🇸🇦 Saudi Arabia" },
  { code: "AE", name: "🇦🇪 United Arab Emirates" },
  { code: "EG", name: "🇪🇬 Egypt" },
  { code: "JO", name: "🇯🇴 Jordan" },
  { code: "MA", name: "🇲🇦 Morocco" },
  { code: "QA", name: "🇶🇦 Qatar" },
  { code: "KW", name: "🇰🇼 Kuwait" },
  { code: "BH", name: "🇧🇭 Bahrain" },
  { code: "OM", name: "🇴🇲 Oman" },
  { code: "LB", name: "🇱🇧 Lebanon" },

  { code: "DE", name: "🇩🇪 Germany" },
  { code: "IT", name: "🇮🇹 Italy" },
  { code: "NL", name: "🇳🇱 Netherlands" },
  { code: "BR", name: "🇧🇷 Brazil" },
  { code: "PT", name: "🇵🇹 Portugal" },
  { code: "TR", name: "🇹🇷 Turkey" },
  { code: "JP", name: "🇯🇵 Japan" },
  { code: "CN", name: "🇨🇳 China" },
  { code: "KR", name: "🇰🇷 South Korea" },
  { code: "TH", name: "🇹🇭 Thailand" },
  { code: "PH", name: "🇵🇭 Philippines" },
  { code: "ID", name: "🇮🇩 Indonesia" },
  { code: "VN", name: "🇻🇳 Vietnam" },
  { code: "GR", name: "🇬🇷 Greece" },
  { code: "PL", name: "🇵🇱 Poland" },
  { code: "RO", name: "🇷🇴 Romania" },
  { code: "SE", name: "🇸🇪 Sweden" },
  { code: "NO", name: "🇳🇴 Norway" },
  { code: "DK", name: "🇩🇰 Denmark" },
  { code: "FI", name: "🇫🇮 Finland" },
];

const translations = {
  he: {
    signInTitle: "כניסה לאפליקציה",
    usernamePlaceholder: "שם משתמש",
    passwordPlaceholder: "סיסמה",
    emailPlaceholder: "אימייל",
    rememberMe: "זכור אותי",
    forgotPassword: "שכחת סיסמה?",
    createAccount: "צור חשבון",
    newHere: "משתמש חדש?",
    enterButton: "כניסה",

    appTitle: "InvestSnap AI",
    subtitle: "העלה צילום מסך של השקעה וקבל ניתוח AI ראשוני",
    newAnalysis: "📸 ניתוח חדש",
    historyButton: "📜 היסטוריית ניתוחים",
    chooseImage: "בחר צילום מסך",
    analyze: "נתח השקעה",
    analyzing: "מנתח...",
    loadingStep1: "🔍 קורא את צילום המסך...",
    loadingStep2: "📈 מזהה את סוג ההשקעה...",
    loadingStep3: "📰 בודק מידע שוק וחדשות...",
    loadingStep4: "🤖 מכין ניתוח AI...",

    results: "תוצאות ניתוח",
    historyTitle: "📜 היסטוריית ניתוחים",
    noHistory: "עדיין אין ניתוחים שמורים.",
    clearHistory: "מחק היסטוריה",

    assetName: "שם",
    ticker: "סימול",
    assetType: "סוג השקעה",
    price: "מחיר בתמונה",
    dailyChange: "שינוי יומי",
    latestPrice: "מחיר שוק עדכני",
    monthChange: "שינוי חודשי",
    chartTrend: "מגמת גרף",
    marketStatus: "מצב שוק",
    risk: "סיכון",
    score: "ציון AI",
    news: "חדשות",
    summary: "סיכום",
    direction: "כיוון אפשרי",
    watch: "מה לבדוק",

    logout: "התנתק",
    noAdvice: "אין לראות במידע זה ייעוץ השקעות. זה כלי עזר בלבד.",
    chooseFirst: "בחר צילום מסך קודם",
    serverError: "שגיאה בחיבור לשרת. תוודא שה־Backend פתוח.",
    timeoutError:
      "הניתוח לקח יותר מדי זמן. כנראה שיש בעיה ב־Backend או ב־OpenAI API.",
    guest: "אורח",
    unknown: "לא זוהה",
  },

  en: {
    signInTitle: "Sign in",
    usernamePlaceholder: "Username",
    passwordPlaceholder: "Password",
    emailPlaceholder: "Email",
    rememberMe: "Remember me",
    forgotPassword: "Forgot password?",
    createAccount: "Create account",
    newHere: "New here?",
    enterButton: "Login",

    appTitle: "InvestSnap AI",
    subtitle: "Upload an investment screenshot and get an initial AI analysis",
    newAnalysis: "📸 New analysis",
    historyButton: "📜 Analysis history",
    chooseImage: "Choose screenshot",
    analyze: "Analyze investment",
    analyzing: "Analyzing...",
    loadingStep1: "🔍 Reading the screenshot...",
    loadingStep2: "📈 Detecting the asset type...",
    loadingStep3: "📰 Checking market data and news...",
    loadingStep4: "🤖 Preparing AI analysis...",

    results: "Analysis results",
    historyTitle: "📜 Analysis history",
    noHistory: "No saved analyses yet.",
    clearHistory: "Clear history",

    assetName: "Name",
    ticker: "Ticker",
    assetType: "Asset type",
    price: "Detected price",
    dailyChange: "Daily change",
    latestPrice: "Latest market price",
    monthChange: "One month change",
    chartTrend: "Chart trend",
    marketStatus: "Market status",
    risk: "Risk",
    score: "AI score",
    news: "News",
    summary: "Summary",
    direction: "Possible direction",
    watch: "What to watch",

    logout: "Logout",
    noAdvice:
      "This is not investment advice. This is an informational tool only.",
    chooseFirst: "Please choose a screenshot first.",
    serverError: "Server connection error. Make sure the Backend is running.",
    timeoutError:
      "The analysis took too long. There may be a Backend or OpenAI API issue.",
    guest: "Guest",
    unknown: "Unknown",
  },

  ru: {
    signInTitle: "Вход",
    usernamePlaceholder: "Имя пользователя",
    passwordPlaceholder: "Пароль",
    emailPlaceholder: "Эл. почта",
    rememberMe: "Запомнить меня",
    forgotPassword: "Забыли пароль?",
    createAccount: "Создать аккаунт",
    newHere: "Новый пользователь?",
    enterButton: "Войти",

    appTitle: "InvestSnap AI",
    subtitle: "Загрузите скриншот инвестиции и получите AI-анализ",
    newAnalysis: "📸 Новый анализ",
    historyButton: "📜 История анализов",
    chooseImage: "Выбрать скриншот",
    analyze: "Анализировать",
    analyzing: "Анализ...",
    loadingStep1: "🔍 Читаю скриншот...",
    loadingStep2: "📈 Определяю тип актива...",
    loadingStep3: "📰 Проверяю рынок и новости...",
    loadingStep4: "🤖 Готовлю AI-анализ...",

    results: "Результаты анализа",
    historyTitle: "📜 История анализов",
    noHistory: "Сохранённых анализов пока нет.",
    clearHistory: "Очистить историю",

    assetName: "Название",
    ticker: "Тикер",
    assetType: "Тип актива",
    price: "Цена на изображении",
    dailyChange: "Дневное изменение",
    latestPrice: "Рыночная цена",
    monthChange: "Изменение за месяц",
    chartTrend: "Тренд графика",
    marketStatus: "Состояние рынка",
    risk: "Риск",
    score: "AI оценка",
    news: "Новости",
    summary: "Сводка",
    direction: "Возможное направление",
    watch: "На что смотреть",

    logout: "Выйти",
    noAdvice:
      "Это не инвестиционная рекомендация. Только информационный инструмент.",
    chooseFirst: "Сначала выберите скриншот.",
    serverError:
      "Ошибка подключения к серверу. Убедитесь, что Backend запущен.",
    timeoutError: "Анализ занял слишком много времени.",
    guest: "Гость",
    unknown: "Не определено",
  },

  fr: {
    signInTitle: "Connexion",
    usernamePlaceholder: "Nom d'utilisateur",
    passwordPlaceholder: "Mot de passe",
    emailPlaceholder: "Email",
    rememberMe: "Se souvenir de moi",
    forgotPassword: "Mot de passe oublié?",
    createAccount: "Créer un compte",
    newHere: "Nouveau ici?",
    enterButton: "Connexion",

    appTitle: "InvestSnap AI",
    subtitle: "Importez une capture d’investissement et obtenez une analyse IA",
    newAnalysis: "📸 Nouvelle analyse",
    historyButton: "📜 Historique",
    chooseImage: "Choisir une capture",
    analyze: "Analyser",
    analyzing: "Analyse...",
    loadingStep1: "🔍 Lecture de la capture...",
    loadingStep2: "📈 Détection du type d’actif...",
    loadingStep3: "📰 Vérification du marché et des actualités...",
    loadingStep4: "🤖 Préparation de l’analyse IA...",

    results: "Résultats",
    historyTitle: "📜 Historique",
    noHistory: "Aucune analyse enregistrée.",
    clearHistory: "Effacer l’historique",

    assetName: "Nom",
    ticker: "Symbole",
    assetType: "Type d’actif",
    price: "Prix détecté",
    dailyChange: "Variation journalière",
    latestPrice: "Prix du marché",
    monthChange: "Variation mensuelle",
    chartTrend: "Tendance du graphique",
    marketStatus: "État du marché",
    risk: "Risque",
    score: "Score IA",
    news: "Actualités",
    summary: "Résumé",
    direction: "Direction possible",
    watch: "À surveiller",

    logout: "Déconnexion",
    noAdvice:
      "Ceci n’est pas un conseil en investissement. Outil informatif uniquement.",
    chooseFirst: "Choisissez d’abord une capture.",
    serverError:
      "Erreur de connexion serveur. Vérifiez que le Backend fonctionne.",
    timeoutError: "L’analyse a pris trop de temps.",
    guest: "Invité",
    unknown: "Non identifié",
  },

  es: {
    signInTitle: "Iniciar sesión",
    usernamePlaceholder: "Nombre de usuario",
    passwordPlaceholder: "Contraseña",
    emailPlaceholder: "Email",
    rememberMe: "Recuérdame",
    forgotPassword: "¿Olvidaste tu contraseña?",
    createAccount: "Crear cuenta",
    newHere: "¿Nuevo aquí?",
    enterButton: "Entrar",

    appTitle: "InvestSnap AI",
    subtitle: "Sube una captura de inversión y recibe un análisis con IA",
    newAnalysis: "📸 Nuevo análisis",
    historyButton: "📜 Historial",
    chooseImage: "Elegir captura",
    analyze: "Analizar inversión",
    analyzing: "Analizando...",
    loadingStep1: "🔍 Leyendo la captura...",
    loadingStep2: "📈 Detectando el tipo de activo...",
    loadingStep3: "📰 Revisando mercado y noticias...",
    loadingStep4: "🤖 Preparando análisis IA...",

    results: "Resultados",
    historyTitle: "📜 Historial",
    noHistory: "Todavía no hay análisis guardados.",
    clearHistory: "Borrar historial",

    assetName: "Nombre",
    ticker: "Ticker",
    assetType: "Tipo de activo",
    price: "Precio detectado",
    dailyChange: "Cambio diario",
    latestPrice: "Precio de mercado",
    monthChange: "Cambio mensual",
    chartTrend: "Tendencia del gráfico",
    marketStatus: "Estado del mercado",
    risk: "Riesgo",
    score: "Puntuación IA",
    news: "Noticias",
    summary: "Resumen",
    direction: "Dirección posible",
    watch: "Qué vigilar",

    logout: "Salir",
    noAdvice:
      "Esto no es asesoramiento financiero. Es solo una herramienta informativa.",
    chooseFirst: "Primero elige una captura.",
    serverError:
      "Error de conexión al servidor. Asegúrate de que el Backend esté activo.",
    timeoutError: "El análisis tardó demasiado.",
    guest: "Invitado",
    unknown: "No identificado",
  },

  ar: {
    signInTitle: "تسجيل الدخول",
    usernamePlaceholder: "اسم المستخدم",
    passwordPlaceholder: "كلمة المرور",
    emailPlaceholder: "البريد الإلكتروني",
    rememberMe: "تذكرني",
    forgotPassword: "نسيت كلمة المرور؟",
    createAccount: "إنشاء حساب",
    newHere: "مستخدم جديد؟",
    enterButton: "دخول",

    appTitle: "InvestSnap AI",
    subtitle: "ارفع لقطة شاشة لاستثمار واحصل على تحليل AI أولي",
    newAnalysis: "📸 تحليل جديد",
    historyButton: "📜 سجل التحليلات",
    chooseImage: "اختر لقطة شاشة",
    analyze: "تحليل الاستثمار",
    analyzing: "جاري التحليل...",
    loadingStep1: "🔍 قراءة لقطة الشاشة...",
    loadingStep2: "📈 تحديد نوع الأصل...",
    loadingStep3: "📰 فحص بيانات السوق والأخبار...",
    loadingStep4: "🤖 تجهيز تحليل AI...",

    results: "نتائج التحليل",
    historyTitle: "📜 سجل التحليلات",
    noHistory: "لا توجد تحليلات محفوظة بعد.",
    clearHistory: "حذف السجل",

    assetName: "الاسم",
    ticker: "الرمز",
    assetType: "نوع الأصل",
    price: "السعر الظاهر",
    dailyChange: "التغير اليومي",
    latestPrice: "سعر السوق الحالي",
    monthChange: "التغير الشهري",
    chartTrend: "اتجاه الرسم",
    marketStatus: "حالة السوق",
    risk: "المخاطرة",
    score: "تقييم AI",
    news: "الأخبار",
    summary: "ملخص",
    direction: "الاتجاه المحتمل",
    watch: "ما يجب متابعته",

    logout: "تسجيل خروج",
    noAdvice: "هذه ليست نصيحة استثمارية. هذه أداة معلومات فقط.",
    chooseFirst: "اختر لقطة شاشة أولاً.",
    serverError: "خطأ في الاتصال بالخادم. تأكد أن Backend يعمل.",
    timeoutError: "استغرق التحليل وقتاً طويلاً.",
    guest: "زائر",
    unknown: "غير معروف",
  },
};

function App() {
  const [user, setUser] = useState(null);
  const [language, setLanguage] = useState("he");

  const [loginForm, setLoginForm] = useState({
    username: "",
    password: "",
    email: "",
    country: "IL",
    rememberMe: true,
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState("");
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  const t = translations[language] || translations.he;
  const isRtl = language === "he" || language === "ar";

  useEffect(() => {
    const savedUser = localStorage.getItem("investsnap_user");
    const sessionUser = sessionStorage.getItem("investsnap_user_session");

    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      setUser(parsed);
      setLanguage(parsed.language || "he");
    } else if (sessionUser) {
      const parsed = JSON.parse(sessionUser);
      setUser(parsed);
      setLanguage(parsed.language || "he");
    } else {
      const browserLang = navigator.language || "he";

      if (browserLang.startsWith("he")) setLanguage("he");
      else if (browserLang.startsWith("ru")) setLanguage("ru");
      else if (browserLang.startsWith("fr")) setLanguage("fr");
      else if (browserLang.startsWith("es")) setLanguage("es");
      else if (browserLang.startsWith("ar")) setLanguage("ar");
      else setLanguage("en");
    }

    const savedHistory = localStorage.getItem("investsnap_history");

    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  const handleCountryChange = (e) => {
    const country = e.target.value;
    const nextLanguage = countryToLanguage[country] || "en";

    setLoginForm((prev) => ({
      ...prev,
      country,
    }));

    setLanguage(nextLanguage);
  };

  const handleLogin = () => {
    const selectedLanguage = countryToLanguage[loginForm.country] || "en";

    const newUser = {
      username: loginForm.username || translations[selectedLanguage].guest,
      email: loginForm.email,
      country: loginForm.country,
      language: selectedLanguage,
    };

    if (loginForm.rememberMe) {
      localStorage.setItem("investsnap_user", JSON.stringify(newUser));
    } else {
      sessionStorage.setItem(
        "investsnap_user_session",
        JSON.stringify(newUser),
      );
    }

    setUser(newUser);
    setLanguage(selectedLanguage);

    // Send welcome email after login
    if (newUser.email) {
      fetch("http://127.0.0.1:8000/send-welcome-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: newUser.email,
          username: newUser.username,
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          console.log("Welcome email response:", data);
        })
        .catch((err) => {
          console.error("Failed to send welcome email:", err);
        });
    }
  };

  const logout = () => {
    localStorage.removeItem("investsnap_user");
    sessionStorage.removeItem("investsnap_user_session");

    setUser(null);
    setImage(null);
    setPreview(null);
    setResult(null);
    setShowHistory(false);

    setLoginForm({
      username: "",
      password: "",
      email: "",
      country: "IL",
      rememberMe: true,
    });

    setLanguage("he");
  };

  const chooseImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setResult(null);
    setShowHistory(false);
  };

  const analyzeImage = async () => {
    if (!image) {
      alert(t.chooseFirst);
      return;
    }

    setLoading(true);
    setResult(null);
    setShowHistory(false);
    setLoadingStep(t.loadingStep1);

    const formData = new FormData();
    formData.append("file", image);

    let stepTimer1 = null;
    let stepTimer2 = null;
    let stepTimer3 = null;

    try {
      stepTimer1 = setTimeout(() => {
        setLoadingStep(t.loadingStep2);
      }, 1200);

      stepTimer2 = setTimeout(() => {
        setLoadingStep(t.loadingStep3);
      }, 3000);

      stepTimer3 = setTimeout(() => {
        setLoadingStep(t.loadingStep4);
      }, 5000);

      const controller = new AbortController();

      const timeoutId = setTimeout(() => {
        controller.abort();
      }, 60000);

      const res = await fetch("http://127.0.0.1:8000/analyze-image", {
        method: "POST",
        body: formData,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      const data = await res.json();

      setResult(data);

      const newHistoryItem = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        asset_name: data.asset_name || t.unknown,
        ticker: data.ticker || t.unknown,
        asset_type: data.asset_type || t.unknown,
        detected_price: data.detected_price || t.unknown,
        latest_market_price: data.latest_market_price || t.unknown,
        risk: data.risk || t.unknown,
        ai_score: data.ai_score || t.unknown,
        summary: data.summary || t.unknown,
      };

      const updatedHistory = [newHistoryItem, ...history];

      setHistory(updatedHistory);
      localStorage.setItem(
        "investsnap_history",
        JSON.stringify(updatedHistory),
      );
    } catch (err) {
      if (err.name === "AbortError") {
        alert(t.timeoutError);
      } else {
        alert(t.serverError);
      }

      console.error(err);
    } finally {
      clearTimeout(stepTimer1);
      clearTimeout(stepTimer2);
      clearTimeout(stepTimer3);

      setLoading(false);
      setLoadingStep("");
    }
  };

  if (!user) {
    return (
      <div className={`app login-screen ${isRtl ? "rtl" : "ltr"}`}>
        <div className="login-box">
          <div className="brand-logo premium-logo">
            <div className="logo-mark">
              <div className="logo-glow"></div>
              <span className="logo-arrow">↗</span>
              <span className="logo-ai-text">AI</span>
            </div>

            <h2>
              InvestSnap <span>AI</span>
            </h2>

            <p>Scan. Analyze. Invest smarter.</p>
          </div>

          <h1 className="login-title">{t.signInTitle}</h1>

          <input
            className="login-input"
            type="text"
            placeholder={t.usernamePlaceholder}
            value={loginForm.username}
            onChange={(e) =>
              setLoginForm((prev) => ({
                ...prev,
                username: e.target.value,
              }))
            }
          />

          <input
            className="login-input"
            type="password"
            placeholder={t.passwordPlaceholder}
            value={loginForm.password}
            onChange={(e) =>
              setLoginForm((prev) => ({
                ...prev,
                password: e.target.value,
              }))
            }
          />

          <input
            className="login-input"
            type="email"
            placeholder={t.emailPlaceholder}
            value={loginForm.email}
            onChange={(e) =>
              setLoginForm((prev) => ({
                ...prev,
                email: e.target.value,
              }))
            }
          />

          <select
            className="login-input"
            value={loginForm.country}
            onChange={handleCountryChange}
          >
            {countries.map((country) => (
              <option key={country.code} value={country.code}>
                {country.name}
              </option>
            ))}
          </select>

          <div className="login-options">
            <label className="remember-row">
              <input
                type="checkbox"
                checked={loginForm.rememberMe}
                onChange={(e) =>
                  setLoginForm((prev) => ({
                    ...prev,
                    rememberMe: e.target.checked,
                  }))
                }
              />
              <span>{t.rememberMe}</span>
            </label>

            <button
              type="button"
              className="text-link"
              onClick={() => alert("Forgot password will be added later")}
            >
              {t.forgotPassword}
            </button>
          </div>

          <button className="login-btn" onClick={handleLogin}>
            {t.enterButton}
          </button>

          <div className="create-account">
            <span>{t.newHere}</span>

            <button
              type="button"
              className="text-link create-link"
              onClick={() => alert("Create account will be added later")}
            >
              {t.createAccount}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`app main-screen ${isRtl ? "rtl" : "ltr"}`}>
      <div className="card">
        <div className="top-bar">
          <span>{user.username}</span>

          <button className="logout-btn" onClick={logout}>
            {t.logout}
          </button>
        </div>

        <div className="main-logo-row">
          <div className="mini-logo-mark">
            <span>↗</span>
          </div>

          <div>
            <h1>{t.appTitle}</h1>
            <p className="subtitle">{t.subtitle}</p>
          </div>
        </div>

        <div className="action-row">
          <button
            className="small-action-btn"
            onClick={() => {
              setShowHistory(false);
              setResult(null);
            }}
          >
            {t.newAnalysis}
          </button>

          <button
            className="small-action-btn"
            onClick={() => {
              setShowHistory(true);
              setResult(null);
            }}
          >
            {t.historyButton}
          </button>
        </div>

        {!showHistory && (
          <>
            <label className="upload">
              {t.chooseImage}
              <input type="file" accept="image/*" onChange={chooseImage} />
            </label>

            {preview && <img className="preview" src={preview} alt="preview" />}

            <button className="main-btn" onClick={analyzeImage}>
              {loading ? t.analyzing : t.analyze}
            </button>

            {loading && (
              <div className="loading-card">
                <div className="loader"></div>
                <p>{loadingStep || t.analyzing}</p>
              </div>
            )}
          </>
        )}

        {showHistory && (
          <div className="history-box">
            <h2>{t.historyTitle}</h2>

            {history.length === 0 ? (
              <p className="empty-history">{t.noHistory}</p>
            ) : (
              history.map((item) => (
                <div className="history-item" key={item.id}>
                  <div className="history-header">
                    <strong>{item.asset_name}</strong>
                    <span>{item.date}</span>
                  </div>

                  <p>
                    <b>{t.ticker}:</b> {item.ticker}
                  </p>
                  <p>
                    <b>{t.assetType}:</b> {item.asset_type}
                  </p>
                  <p>
                    <b>{t.price}:</b> {item.detected_price}
                  </p>
                  <p>
                    <b>{t.latestPrice}:</b> {item.latest_market_price}
                  </p>
                  <p>
                    <b>{t.risk}:</b> {item.risk}
                  </p>
                  <p>
                    <b>{t.score}:</b> {item.ai_score}
                  </p>
                  <p>
                    <b>{t.summary}:</b> {item.summary}
                  </p>
                </div>
              ))
            )}

            {history.length > 0 && (
              <button
                className="clear-history-btn"
                onClick={() => {
                  localStorage.removeItem("investsnap_history");
                  setHistory([]);
                }}
              >
                {t.clearHistory}
              </button>
            )}
          </div>
        )}

        {result && (
          <div className="result">
            <h2>{t.results}</h2>

            <p>
              <b>{t.assetName}:</b> {result.asset_name}
            </p>
            <p>
              <b>{t.ticker}:</b> {result.ticker}
            </p>
            <p>
              <b>{t.assetType}:</b> {result.asset_type}
            </p>
            <p>
              <b>{t.price}:</b> {result.detected_price}
            </p>
            <p>
              <b>{t.dailyChange}:</b> {result.daily_change}
            </p>
            <p>
              <b>{t.latestPrice}:</b> {result.latest_market_price}
            </p>
            <p>
              <b>{t.monthChange}:</b> {result.one_month_change}
            </p>
            <p>
              <b>{t.chartTrend}:</b> {result.chart_trend}
            </p>
            <p>
              <b>{t.marketStatus}:</b> {result.market_status}
            </p>
            <p>
              <b>{t.risk}:</b> {result.risk}
            </p>
            <p>
              <b>{t.score}:</b> {result.ai_score}
            </p>
            <p>
              <b>{t.news}:</b> {result.news_summary}
            </p>
            <p>
              <b>{t.summary}:</b> {result.summary}
            </p>
            <p>
              <b>{t.direction}:</b> {result.possible_direction}
            </p>
            <p>
              <b>{t.watch}:</b> {result.what_to_watch}
            </p>

            <small>{result.disclaimer || t.noAdvice}</small>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
