import { useState, useEffect, useRef } from "react";
import { 
  Beaker, 
  Atom, 
  CheckCircle, 
  XCircle, 
  Brain, 
  Clock, 
  ChevronRight, 
  RotateCcw, 
  Sparkles, 
  Lightbulb, 
  TrendingUp, 
  BookOpen, 
  Star, 
  HelpCircle,
  Award,
  BookMarked,
  Layers,
  ArrowRight
} from "lucide-react";
import { QUESTION_BANK } from "./questionsData";
import { Question, UserAnswerResult, AIAnalysisReport, QuizAnalysisResponse } from "./types";

export default function App() {
  // Navigation & configuration states
  const [appState, setAppState] = useState<"setup" | "quiz" | "result">("setup");
  const [totalQuestionsCount, setTotalQuestionsCount] = useState<number>(10);
  const [quizMode, setQuizMode] = useState<"TINH_TOAN" | "LY_THUYET" | "HON_HOP">("LY_THUYET");
  const [currentQuestionsList, setCurrentQuestionsList] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  
  // Quiz progress states
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answersList, setAnswersList] = useState<UserAnswerResult[]>([]);
  const [timerSeconds, setTimerSeconds] = useState<number>(0);
  
  // Quiz timing and analytics states
  const [quizStartTime, setQuizStartTime] = useState<number>(0);
  const [questionStartTime, setQuestionStartTime] = useState<number>(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Analysis & AI diagnostic states
  const [loadingAnalysis, setLoadingAnalysis] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<QuizAnalysisResponse | null>(null);
  const [openedReviewId, setOpenedReviewId] = useState<number | null>(null);

  // Handle countdown/timer
  useEffect(() => {
    if (appState === "quiz") {
      setQuizStartTime(Date.now());
      setQuestionStartTime(Date.now());
      setTimerSeconds(0);
      
      timerRef.current = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [appState]);

  // Method to shuffle questions and pick selected number
  const startQuiz = () => {
    // Filter questions based on selected quizMode
    let filteredQuestions = [...QUESTION_BANK];
    if (quizMode === "TINH_TOAN") {
      filteredQuestions = filteredQuestions.filter(
        (q) => q.category === "BAO_TOAN_KHOI_LUONG" || q.category === "TINH_SO_MOL"
      );
    } else if (quizMode === "LY_THUYET") {
      filteredQuestions = filteredQuestions.filter((q) => q.category === "LY_THUYET_THUCTE");
    }

    // Shuffle the question bank
    const shuffled = [...filteredQuestions].sort(() => 0.5 - Math.random());
    
    // Clamp to bank size
    const finalCount = Math.min(totalQuestionsCount, shuffled.length);
    const selected = shuffled.slice(0, finalCount);
    
    setCurrentQuestionsList(selected);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setAnswersList([]);
    setAppState("quiz");
    setAnalysisResult(null);
  };

  // Move to next question or end quiz
  const handleNextQuestion = () => {
    if (selectedOption === null) return;

    const timeSpent = Math.max(1, Math.round((Date.now() - questionStartTime) / 1000));
    const currentQuestion = currentQuestionsList[currentQuestionIndex];
    const isCorrect = selectedOption === currentQuestion.correctAnswerIndex;

    const result: UserAnswerResult = {
      question: currentQuestion,
      selectedOptionIndex: selectedOption,
      isCorrect,
      timeSpent,
    };

    const updatedAnswers = [...answersList, result];
    setAnswersList(updatedAnswers);

    if (currentQuestionIndex + 1 < currentQuestionsList.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setQuestionStartTime(Date.now());
    } else {
      // Calculate total time
      const totalTime = Math.max(1, Math.round((Date.now() - quizStartTime) / 1000));
      setAppState("result");
      fetchAIDiagnostics(updatedAnswers, totalTime);
    }
  };

  // Call the backend endpoint `/api/analyze` to fetch full performance assessment
  const fetchAIDiagnostics = async (resultsPayload: UserAnswerResult[], timeInSeconds: number) => {
    setLoadingAnalysis(true);
    try {
      const correctAnswersCount = resultsPayload.filter((r) => r.isCorrect).length;
      
      const payload = {
        totalQuestions: resultsPayload.length,
        score: correctAnswersCount,
        timeInSeconds,
        results: resultsPayload.map((r) => ({
          id: r.question.id,
          category: r.question.category,
          correctAnswerIndex: r.question.correctAnswerIndex,
          selectedOptionIndex: r.selectedOptionIndex,
        })),
      };

      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Lỗi mạng khi tải phân tích.");
      }

      const data: QuizAnalysisResponse = await response.json();
      setAnalysisResult(data);
    } catch (err) {
      console.error("Lỗi khi fetch phân tích AI:", err);
    } finally {
      setLoadingAnalysis(false);
    }
  };

  // Helper formats
  const formatTime = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const getAccuracyRate = () => {
    if (answersList.length === 0) return 0;
    const correct = answersList.filter((a) => a.isCorrect).length;
    return Math.round((correct / answersList.length) * 100);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col antialiased">
      {/* Header section */}
      <header className="bg-white border-b border-slate-200 py-4 px-6 sticky top-0 z-10 shadow-xs">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 text-white p-2.5 rounded-xl shadow-md shadow-indigo-100 flex items-center justify-center">
              <Beaker className="h-6 w-6" id="logo-icon-beaker" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900" id="main-title">
                Hóa Học 10 <span className="text-indigo-600 font-semibold text-lg">Diagnostics</span>
              </h1>
              <p className="text-xs text-slate-500 font-medium">Bảo toàn khối lượng &amp; Số mol cơ bản</p>
            </div>
          </div>
          
          {appState === "quiz" && (
            <div className="flex items-center gap-2 bg-slate-100 py-1.5 px-3.5 rounded-full text-slate-600 font-semibold text-sm">
              <Clock className="w-4 h-4 text-indigo-500 animate-pulse" />
              <span>{formatTime(timerSeconds)}</span>
            </div>
          )}
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto p-4 md:p-6 flex flex-col justify-center">
        
        {/* SETUP SCREEN */}
        {appState === "setup" && (
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-100 overflow-hidden" id="setup-card">
            <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white p-8 text-center relative overflow-hidden">
              <div className="absolute right-0 top-0 opacity-10 translate-x-12 -translate-y-12">
                <Atom className="w-64 h-64 animate-spin-slow" />
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold" id="setup-greeting">
                Chào mừng em đến với Trắc nghiệm Hóa 10!
              </h2>
              <p className="mt-2 text-indigo-100 text-sm md:text-base max-w-xl mx-auto font-medium">
                Hệ thống đánh giá năng lực tính toán hóa học cơ bản của học sinh lớp 10, bám sát sách giáo khoa mới.
              </p>
              {/* Choose Mode */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Các chế độ rèn luyện</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Mode 1: LY_THUYET */}
                  <button
                    type="button"
                    id="mode-theory-btn"
                    onClick={() => {
                      setQuizMode("LY_THUYET");
                      // Adjust default list length if they had standard length but wants simple start
                      if (totalQuestionsCount > 20) {
                        setTotalQuestionsCount(20);
                      }
                    }}
                    className={`text-left p-5 rounded-2xl border-2 transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between h-full ${
                      quizMode === "LY_THUYET"
                        ? "bg-emerald-50/70 border-emerald-500 text-emerald-950 shadow-md shadow-emerald-50"
                        : "bg-white border-slate-200 hover:border-slate-350 hover:bg-slate-50/60 text-slate-700"
                    }`}
                  >
                    <div className="space-y-2">
                      <span className="inline-flex items-center text-[9px] uppercase font-black tracking-wider bg-emerald-600 text-white px-2 py-0.5 rounded-md shadow-xs">
                        Mới &amp; Đề xuất
                      </span>
                      <div className={`p-2.5 rounded-xl w-10 h-10 flex items-center justify-center ${
                        quizMode === "LY_THUYET" ? "bg-emerald-600 text-white animate-pulse" : "bg-emerald-50 text-emerald-600"
                      }`}>
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <h4 className="font-extrabold text-sm md:text-base text-slate-900">Lý thuyết thực tế</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Đề 5 - 20 câu trắc nghiệm thuần lý thuyết nhận biết (không cần hiểu/tính toán). Cực kỳ mát mẻ, gần gũi với cuộc sống đời thường!
                      </p>
                    </div>
                  </button>

                  {/* Mode 2: TINH_TOAN */}
                  <button
                    type="button"
                    id="mode-calc-btn"
                    onClick={() => setQuizMode("TINH_TOAN")}
                    className={`text-left p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between h-full ${
                      quizMode === "TINH_TOAN"
                        ? "bg-indigo-50 border-indigo-600 text-indigo-950 shadow-md shadow-indigo-50"
                        : "bg-white border-slate-200 hover:border-slate-350 hover:bg-slate-50/60 text-slate-700"
                    }`}
                  >
                    <div className="space-y-2">
                      <span className="inline-flex items-center text-[9px] uppercase font-black tracking-wider bg-slate-200 text-slate-700 px-2 py-0.5 rounded-md">
                        Bài tập tính
                      </span>
                      <div className={`p-2.5 rounded-xl w-10 h-10 flex items-center justify-center ${
                        quizMode === "TINH_TOAN" ? "bg-indigo-600 text-white" : "bg-indigo-50 text-indigo-600"
                      }`}>
                        <Beaker className="w-5 h-5" />
                      </div>
                      <h4 className="font-extrabold text-sm md:text-base text-slate-900">Tính toán cơ bản</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Bài tập tính số mol khí ở đkc mới (24,79L), quy đổi khối lượng và các câu hỏi Định luật bảo toàn khối lượng linh hoạt.
                      </p>
                    </div>
                  </button>

                  {/* Mode 3: HON_HOP */}
                  <button
                    type="button"
                    id="mode-mixed-btn"
                    onClick={() => setQuizMode("HON_HOP")}
                    className={`text-left p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between h-full ${
                      quizMode === "HON_HOP"
                        ? "bg-indigo-950 border-indigo-950 text-white shadow-lg shadow-indigo-200"
                        : "bg-white border-slate-200 hover:border-slate-350 hover:bg-slate-50/60 text-slate-700"
                    }`}
                  >
                    <div className="space-y-2">
                      <span className={`inline-flex items-center text-[9px] uppercase font-black tracking-wider px-2 py-0.5 rounded-md ${
                        quizMode === "HON_HOP" ? "bg-indigo-800 text-indigo-100" : "bg-slate-100 text-slate-600"
                      }`}>
                        Đầy đủ nhất
                      </span>
                      <div className={`p-2.5 rounded-xl w-10 h-10 flex items-center justify-center ${
                        quizMode === "HON_HOP" ? "bg-white text-indigo-950" : "bg-slate-100 text-slate-700"
                      }`}>
                        <Layers className="w-5 h-5" />
                      </div>
                      <h4 className={`font-extrabold text-sm md:text-base ${quizMode === "HON_HOP" ? "text-white" : "text-slate-900"}`}>
                        Đề kiểm tra Tổng hợp
                      </h4>
                      <p className={`text-xs leading-relaxed ${quizMode === "HON_HOP" ? "text-indigo-200" : "text-slate-500"}`}>
                        Thích hợp ôn luyện toàn diện: xen kẽ tính số mol, bảo toàn khối lượng lẫn những câu hỏi lý thuyết đời sống nhận biết phong dật.
                      </p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Slider Config Limit Selection */}
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                       Chọn số lượng câu hỏi
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Độ dài đề kiểm tra phù hợp với quỹ thời gian của em.
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    {[5, 10, 15, 20].map((num) => (
                      <button
                        key={num}
                        id={`btn-select-num-${num}`}
                        onClick={() => setTotalQuestionsCount(num)}
                        className={`py-1.5 px-4 rounded-xl font-bold text-sm transition-all cursor-pointer ${
                          totalQuestionsCount === num 
                            ? "bg-indigo-600 text-white shadow-md shadow-indigo-150" 
                            : "bg-white text-slate-600 border border-slate-200 hover:border-slate-350"
                        }`}
                      >
                        {num} câu
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex justify-between text-xs text-slate-400 font-bold mb-2">
                    <span>Ngắn (5 câu)</span>
                    <span className="text-indigo-600 font-extrabold text-sm">{totalQuestionsCount} câu hỏi</span>
                    <span>Toàn diện (20 câu)</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="20"
                    step="1"
                    id="slider-num-questions"
                    value={totalQuestionsCount}
                    onChange={(e) => setTotalQuestionsCount(parseInt(e.target.value))}
                    className="w-full accent-indigo-650 cursor-pointer h-2 bg-slate-200 rounded-lg appearance-none"
                  />
                </div>
              </div>

              {/* Action Button */}
              <button
                id="btn-quiz-start"
                onClick={startQuiz}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-2xl font-extrabold text-base md:text-lg tracking-wide transition-all duration-200 shadow-xl shadow-indigo-150 flex items-center justify-center gap-2.5 cursor-pointer transform hover:-translate-y-0.5"
              >
                Nhận đề kiểm tra ngay
                <ChevronRight className="w-5 h-5 text-indigo-100" />
              </button>
            </div>
          </div>
        )}


        {/* QUIZ SCREEN */}
        {appState === "quiz" && currentQuestionsList.length > 0 && (
          <div className="space-y-6">
            {/* Quiz Progress header bar */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs bg-indigo-50 text-indigo-600 font-black py-1 px-2.5 rounded-lg uppercase">
                  {currentQuestionsList[currentQuestionIndex].category === "BAO_TOAN_KHOI_LUONG" 
                    ? "Bảo toàn khối lượng" 
                    : currentQuestionsList[currentQuestionIndex].category === "TINH_SO_MOL" 
                      ? "Tính số mol" 
                      : "Lý thuyết thực tế"}
                </span>
                <span className="text-xs bg-slate-100 text-slate-600 font-bold py-1 px-2.5 rounded-lg">
                  Mức: {currentQuestionsList[currentQuestionIndex].difficulty === "easy" ? "Cơ bản" : "Trung bình"}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-extrabold text-indigo-600">
                  Câu {currentQuestionIndex + 1} <span className="text-slate-400 font-semibold">/ {currentQuestionsList.length}</span>
                </span>
              </div>
            </div>

            {/* Main Interactive Question Card */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-lg overflow-hidden" id="interactive-quiz-container">
              {/* Question progress visually */}
              <div className="w-full bg-slate-100 h-1.5 overflow-hidden">
                <div 
                  className="bg-indigo-600 h-full transition-all duration-300"
                  style={{ width: `${((currentQuestionIndex + 1) / currentQuestionsList.length) * 100}%` }}
                ></div>
              </div>

              <div className="p-6 md:p-8 space-y-6">
                {/* Question Text */}
                <h3 className="text-lg md:text-xl font-bold text-slate-900 leading-relaxed" id="question-text">
                  {currentQuestionsList[currentQuestionIndex].text}
                </h3>

                {/* Optional Chemical equation display decorator */}
                {currentQuestionsList[currentQuestionIndex].chemicalEquation && (
                  <div className="bg-slate-55 border border-slate-200 p-4 rounded-2xl flex items-center justify-center gap-3 shadow-inner">
                    <Beaker className="w-5 h-5 text-indigo-500 shrink-0" />
                    <span className="font-mono text-sm md:text-base font-bold text-slate-700 tracking-wide select-all bg-white py-1 px-3.5 rounded-lg border border-slate-150">
                      {currentQuestionsList[currentQuestionIndex].chemicalEquation}
                    </span>
                  </div>
                )}

                {/* Interactive Radio-Style Option Buttons */}
                <div className="space-y-3.5" id="options-group">
                  {currentQuestionsList[currentQuestionIndex].options.map((option, idx) => {
                    const isSelected = selectedOption === idx;
                    return (
                      <button
                        key={idx}
                        id={`option-btn-${idx}`}
                        onClick={() => setSelectedOption(idx)}
                        className={`w-full text-left p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between group ${
                          isSelected 
                            ? "bg-indigo-50 border-indigo-600 text-indigo-900 shadow-md shadow-indigo-50" 
                            : "bg-white border-slate-200 hover:border-slate-350 hover:bg-slate-50 text-slate-700"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <span className={`w-8 h-8 rounded-xl font-black text-sm flex items-center justify-center transition-all ${
                            isSelected 
                              ? "bg-indigo-600 text-white" 
                              : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                          }`}>
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span className="font-semibold text-sm md:text-base">{option}</span>
                        </div>
                        
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                          isSelected 
                            ? "border-indigo-600 bg-indigo-600 text-white" 
                            : "border-slate-300 bg-white"
                        }`}>
                          {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white"></div>}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action layout */}
              <div className="bg-slate-50 py-5 px-6 border-t border-slate-200/80 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400">
                  Câu trả lời hiện tại được lưu tự động
                </span>
                
                <button
                  id="btn-confirm-next"
                  disabled={selectedOption === null}
                  onClick={handleNextQuestion}
                  className={`py-3 px-6 rounded-xl font-extrabold text-sm transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                    selectedOption !== null
                      ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-150"
                      : "bg-slate-200 text-slate-400 cursor-not-allowed"
                  }`}
                >
                  {currentQuestionIndex + 1 === currentQuestionsList.length ? "Nộp bài kiểm tra" : "Câu tiếp theo"}
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            {/* Hint tip reminder card */}
            <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div className="text-xs text-amber-800 leading-relaxed">
                <span className="font-bold">Lưu ý nhỏ hóa lớp 10:</span> Nguyên tử khối cơ bản thường gặp: chất khí Hydrogen (H₂ = 2), Nitrogen (N₂ = 28), Oxygen (O₂ = 32), Sắt (Fe = 56), Lưu huỳnh (S = 32), Đồng (Cu = 64), Sodium hydroxide (NaOH = 40), Calcium carbonate (CaCO₃ = 100).
              </div>
            </div>
          </div>
        )}


        {/* RESULT SCREEN */}
        {appState === "result" && (
          <div className="space-y-6">
            
            {/* Banner top score */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-lg p-6 md:p-8 text-center relative overflow-hidden" id="summary-badge-banner">
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-emerald-550 via-indigo-600 to-indigo-800"></div>
              
              <div className="max-w-md mx-auto space-y-4">
                <div className="inline-flex p-4 rounded-full bg-indigo-50 border-4 border-white shadow-md text-indigo-600 mx-auto">
                  <Award className="w-12 h-12" id="trophy-award-icon" />
                </div>
                
                <div>
                  <h2 className="text-2xl md:text-3xl font-black text-slate-900" id="result-heading">
                    Kết Quả Đánh Giá
                  </h2>
                  <p className="text-slate-500 text-sm font-medium mt-1">
                    Em đã xuất sắc hoàn thành xuất sắc đề trắc nghiệm chẩn đoán!
                  </p>
                </div>

                {/* Score Stats grid dashboard */}
                <div className="grid grid-cols-3 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="text-center">
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Số câu đúng</p>
                    <p className="text-xl md:text-2xl font-black text-slate-955 mt-1" id="score-text">
                      {answersList.filter((a) => a.isCorrect).length} <span className="text-slate-450 text-sm font-medium">/ {answersList.length}</span>
                    </p>
                  </div>
                  <div className="text-center border-x border-slate-200/80">
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Độ chính xác</p>
                    <p className="text-xl md:text-2xl font-black text-indigo-600 mt-1" id="accuracy-rate">
                      {getAccuracyRate()}%
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Thời gian</p>
                    <p className="text-xl md:text-2xl font-black text-slate-950 mt-1" id="duration-time">
                      {formatTime(timerSeconds)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Domain category breakdown statistics bars */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-md p-6 space-y-5">
              <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                <Layers className="w-5 h-5 text-indigo-550" />
                Hiệu suất chi tiết từng chủ đề
              </h3>

              <div className="space-y-4">
                {/* 1. Conservation of Mass Stat breakdown */}
                {(() => {
                  const massQ = answersList.filter((q) => q.question.category === "BAO_TOAN_KHOI_LUONG");
                  if (massQ.length === 0) return null;
                  const massCorrect = massQ.filter((q) => q.isCorrect).length;
                  const massRate = Math.round((massCorrect / massQ.length) * 100);
                  return (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-extrabold text-slate-700">Định luật bảo toàn khối lượng</span>
                        <span className="font-bold text-slate-500">
                          Đúng {massCorrect}/{massQ.length} câu ({massRate}%)
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                        <div 
                          className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                          style={{ width: `${massRate}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })()}

                {/* 2. Mole calculation breakdown */}
                {(() => {
                  const moleQ = answersList.filter((q) => q.question.category === "TINH_SO_MOL");
                  if (moleQ.length === 0) return null;
                  const moleCorrect = moleQ.filter((q) => q.isCorrect).length;
                  const moleRate = Math.round((moleCorrect / moleQ.length) * 100);
                  return (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-extrabold text-slate-700">Cách tính số mol cơ bản</span>
                        <span className="font-bold text-slate-500">
                          Đúng {moleCorrect}/{moleQ.length} câu ({moleRate}%)
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                        <div 
                          className="bg-indigo-500 h-full rounded-full transition-all duration-500"
                          style={{ width: `${moleRate}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })()}

                {/* 3. Theory facts breakdown */}
                {(() => {
                  const theoryQ = answersList.filter((q) => q.question.category === "LY_THUYET_THUCTE");
                  if (theoryQ.length === 0) return null;
                  const theoryCorrect = theoryQ.filter((q) => q.isCorrect).length;
                  const theoryRate = Math.round((theoryCorrect / theoryQ.length) * 100);
                  return (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-extrabold text-slate-700">Lý thuyết nhận biết thực tế</span>
                        <span className="font-bold text-slate-500">
                          Đúng {theoryCorrect}/{theoryQ.length} câu ({theoryRate}%)
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                        <div 
                          className="bg-emerald-600 h-full rounded-full transition-all duration-500"
                          style={{ width: `${theoryRate}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* AI DIAGNOSTICS PANELS */}
            <div className="bg-gradient-to-r from-indigo-900 to-slate-900 rounded-3xl text-white shadow-xl overflow-hidden" id="ai-powered-insights">
              <div className="p-6 md:p-8 space-y-6">
                
                {/* AI title branding banner */}
                <div className="flex items-center justify-between border-b border-slate-750 pb-5">
                  <div className="flex items-center gap-3">
                    <div className="bg-indigo-600 p-2 rounded-xl text-yellow-300">
                      <Sparkles className="w-6 h-6 animate-pulse" />
                    </div>
                    <div>
                      <h3 className="font-black text-lg md:text-xl tracking-tight">AI Diagnostic Report</h3>
                      <p className="text-xs text-indigo-200">Được cá nhân hóa dựa trên kết quả bài làm lớp 10 của em</p>
                    </div>
                  </div>
                  <span className="text-xs bg-slate-850 border border-slate-700 text-indigo-300 font-bold px-2.5 py-1 rounded-full">
                    Model: gemini-3.5-flash
                  </span>
                </div>

                {/* LOADING SKELETON */}
                {loadingAnalysis && (
                  <div className="space-y-4 py-4 animate-pulse">
                    <div className="h-6 bg-slate-800 rounded w-1/3"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-slate-800 rounded w-full"></div>
                      <div className="h-4 bg-slate-800 rounded w-5/6"></div>
                      <div className="h-4 bg-slate-800 rounded w-4/5"></div>
                    </div>
                    <div className="pt-4 grid grid-cols-2 gap-4">
                      <div className="h-24 bg-slate-800 rounded-2xl"></div>
                      <div className="h-24 bg-slate-800 rounded-2xl"></div>
                    </div>
                  </div>
                )}

                {/* DETAILED INSIGHTS */}
                {!loadingAnalysis && analysisResult && (
                  <div className="space-y-6">
                    {/* Overall feedback */}
                    <div className="space-y-2">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-indigo-300">Nhận xét từ giáo viên AI</h4>
                      <p className="text-sm md:text-base leading-relaxed text-slate-200 font-medium whitespace-pre-line">
                        {analysisResult.analysis.overallEvaluation}
                      </p>
                    </div>

                    {/* Strengths & Weaknesses side-by-side card items */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                      <div className="bg-emerald-950/40 border border-emerald-800/45 p-5 rounded-2xl">
                        <h5 className="flex items-center gap-2 font-black text-emerald-400 text-sm md:text-base mb-2">
                          <CheckCircle className="w-5 h-5" />
                          Điểm mạnh của em
                        </h5>
                        <p className="text-xs md:text-sm text-slate-200 leading-relaxed">
                          {analysisResult.analysis.strength}
                        </p>
                      </div>

                      <div className="bg-amber-950/40 border border-amber-800/40 p-5 rounded-2xl">
                        <h5 className="flex items-center gap-2 font-black text-amber-400 text-sm md:text-base mb-2">
                          <TrendingUp className="w-5 h-5 animate-bounce-slow" />
                          Điểm cần cải thiện
                        </h5>
                        <p className="text-xs md:text-sm text-slate-200 leading-relaxed">
                          {analysisResult.analysis.weakness}
                        </p>
                      </div>
                    </div>

                    {/* Actionable items checklist */}
                    <div className="border-t border-slate-750 pt-5 space-y-3">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-indigo-300">Lộ trình rèn luyện cho em</h4>
                      <ul className="space-y-3">
                        {analysisResult.analysis.actionableSteps.map((step, index) => (
                          <li key={index} className="flex gap-3 text-sm text-slate-100">
                            <div className="bg-indigo-650/50 text-indigo-300 w-6 h-6 rounded-lg text-xs font-black flex items-center justify-center shrink-0">
                              {index + 1}
                            </div>
                            <span className="leading-relaxed">{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Study Chemistry Hacks */}
                    {analysisResult.analysis.studyTip && (
                      <div className="bg-indigo-600/20 border border-indigo-500/25 p-5 rounded-2xl flex gap-4 items-start">
                        <div className="bg-indigo-600 text-yellow-300 p-2.5 rounded-xl flex items-center justify-center shrink-0">
                          <Lightbulb className="w-5 h-5" id="insight-bulb-icon" />
                        </div>
                        <div>
                          <h5 className="font-extrabold text-sm md:text-base text-white">Mẹo ghi nhớ nhanh học tốt!</h5>
                          <p className="text-xs md:text-sm text-slate-200 mt-1 leading-relaxed">
                            {analysisResult.analysis.studyTip}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* QUESTION REVIEW LOG ACCORDION */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-md p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-indigo-500" />
                  Xem lại chi tiết bài làm
                </h3>
                <span className="text-xs text-slate-400 font-bold">Bấm vào câu hỏi để mở rộng lời giải</span>
              </div>

              <div className="space-y-3" id="review-questions-list">
                {answersList.map((answer, index) => {
                  const isOpened = openedReviewId === index;
                  return (
                    <div 
                      key={index}
                      className={`border rounded-2xl transition-all overflow-hidden ${
                        answer.isCorrect 
                          ? "border-slate-150" 
                          : "border-rose-150 bg-rose-50/5"
                      }`}
                    >
                      {/* Accordion Header bar */}
                      <button
                        onClick={() => setOpenedReviewId(isOpened ? null : index)}
                        className="w-full text-left p-4 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`p-1.5 rounded-full ${
                            answer.isCorrect 
                              ? "bg-emerald-50 text-emerald-600" 
                              : "bg-rose-50 text-rose-600"
                          }`}>
                            {answer.isCorrect ? (
                              <CheckCircle className="w-5 h-5" />
                            ) : (
                              <XCircle className="w-5 h-5" />
                            )}
                          </div>
                          <div>
                            <span className="text-xs text-slate-400 font-bold">
                              Câu số {index + 1} • {
                                answer.question.category === "BAO_TOAN_KHOI_LUONG" 
                                  ? "Bảo toàn khối lượng" 
                                  : answer.question.category === "TINH_SO_MOL" 
                                    ? "Tính số mol" 
                                    : "Lý thuyết thực tế"
                              }
                            </span>
                            <p className="font-bold text-slate-800 text-sm md:text-base line-clamp-1 mt-0.5 font-sans">
                              {answer.question.text}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-indigo-600 shrink-0">
                          {isOpened ? "Thu gọn" : "Xem lời giải"}
                        </span>
                      </button>

                      {/* Accordion Collapsible Panel */}
                      {isOpened && (
                        <div className="p-4 bg-slate-50 border-t border-slate-100 space-y-4">
                          {/* Full Question Text */}
                          <p className="text-sm font-bold text-slate-850 leading-relaxed">
                            {answer.question.text}
                          </p>

                          {answer.question.chemicalEquation && (
                            <div className="inline-flex items-center gap-2 bg-white py-1.5 px-3.5 rounded-xl border border-slate-150 text-xs font-mono font-bold text-slate-650">
                              <span>Phương trình:</span>
                              <span className="text-indigo-600 text-sm">{answer.question.chemicalEquation}</span>
                            </div>
                          )}

                          {/* Options visualizer display */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {answer.question.options.map((option, idx) => {
                              const isCorrectAnswer = idx === answer.question.correctAnswerIndex;
                              const isSelectedAnswer = idx === answer.selectedOptionIndex;
                              
                              let optionStyle = "border-slate-200 text-slate-600 bg-white";
                              if (isCorrectAnswer) {
                                optionStyle = "border-emerald-500 bg-emerald-50/50 text-emerald-900";
                              } else if (isSelectedAnswer && !answer.isCorrect) {
                                optionStyle = "border-rose-450 bg-rose-55/30 text-rose-900";
                              }

                              return (
                                <div key={idx} className={`p-3 rounded-xl border-2 text-xs font-semibold flex items-center justify-between ${optionStyle}`}>
                                  <span>{String.fromCharCode(65 + idx)}. {option}</span>
                                  {isCorrectAnswer && (
                                    <span className="bg-emerald-600 text-white font-bold py-0.5 px-1.5 rounded-md text-[9px] uppercase">Đáp án đúng</span>
                                  )}
                                  {isSelectedAnswer && !answer.isCorrect && (
                                    <span className="bg-rose-500 text-white font-bold py-0.5 px-1.5 rounded-md text-[9px] uppercase">Em chọn</span>
                                  )}
                                </div>
                              );
                            })}
                          </div>

                          {/* Explanation banner */}
                          <div className="bg-indigo-50/60 border border-indigo-100 p-4 rounded-xl space-y-1">
                            <h5 className="text-xs font-black text-indigo-700 uppercase tracking-wide flex items-center gap-1">
                              <BookOpen className="w-3.5 h-3.5" />
                              Giải thích chi tiết:
                            </h5>
                            <p className="text-xs md:text-sm text-indigo-900 leading-relaxed font-semibold">
                              {answer.question.explanation}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Actions CTA buttons bottom */}
            <button
              id="btn-quiz-retry"
              onClick={() => setAppState("setup")}
              className="w-full bg-white hover:bg-slate-100 border-2 border-slate-350 text-slate-800 py-4 rounded-2xl font-black text-sm tracking-wide transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-slate-505" />
              Luyện tập lại đề kiểm tra khác
            </button>
          </div>
        )}

      </main>

      {/* Footer copyright */}
      <footer className="bg-white border-t border-slate-200/80 py-5 text-center mt-auto">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-xs text-slate-400 font-bold">
            Thiết kế &amp; biên soạn theo chương trình giáo dục phổ thông mới THPT. Bản quyền © 2026.
          </p>
        </div>
      </footer>
    </div>
  );
}
