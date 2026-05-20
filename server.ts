import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client on the server securely
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
} else {
  console.warn("Cảnh báo: Không tìm thấy GEMINI_API_KEY. Tính năng AI nhận xét sẽ chạy ở chế độ dự phòng gốc (fallback).");
}

// API endpoint to analyze quiz results and generate feedback
app.post("/api/analyze", async (req, res) => {
  try {
    const { totalQuestions, score, timeInSeconds, results } = req.body;

    if (!results || !Array.isArray(results)) {
      return res.status(400).json({ error: "Dữ liệu kết quả không hợp lệ." });
    }

    // Classify results by topic: "Bảo toàn khối lượng" vs "Tính số mol" vs "Lý thuyết thực tế"
    const massConservationStats = { total: 0, correct: 0 };
    const moleCalculationStats = { total: 0, correct: 0 };
    const theoryStats = { total: 0, correct: 0 };

    results.forEach((q: any) => {
      const isCorrect = q.selectedOptionIndex === q.correctAnswerIndex;
      if (q.category === "BAO_TOAN_KHOI_LUONG") {
        massConservationStats.total++;
        if (isCorrect) massConservationStats.correct++;
      } else if (q.category === "TINH_SO_MOL") {
        moleCalculationStats.total++;
        if (isCorrect) moleCalculationStats.correct++;
      } else if (q.category === "LY_THUYET_THUCTE") {
        theoryStats.total++;
        if (isCorrect) theoryStats.correct++;
      }
    });

    const isHighPerformance = score / totalQuestions >= 0.8;
    const isMediumPerformance = score / totalQuestions >= 0.5 && score / totalQuestions < 0.8;

    // AI Prompt Construction
    const prompt = `Bạn là một giáo viên Hóa học lớp 10 tận tâm và am hiểu. Hãy phân tích kết quả bài kiểm tra của một học sinh lớp 10 để đưa ra lời đánh giá chi tiết, thân thiện và các lời khuyên hữu ích.

Thông số kết quả bài kiểm tra của học sinh:
- Tổng số câu hỏi: ${totalQuestions}
- Số câu trả lời đúng (Điểm): ${score}/${totalQuestions}
- Phần trăm chính xác: ${Math.round((score / totalQuestions) * 100)}%
- Thời gian làm bài: ${Math.floor(timeInSeconds / 60)} phút ${timeInSeconds % 60} giây

Thông số chi tiết theo chủ đề:
1. Định luật bảo toàn khối lượng: Đúng ${massConservationStats.correct}/${massConservationStats.total} câu.
2. Cách tính số mole/mol (Khối lượng - Số mol - Thể tích khí ở điều kiện chuẩn 24.79 lít): Đúng ${moleCalculationStats.correct}/${moleCalculationStats.total} câu.
3. Lý thuyết thực tế nhận biết: Đúng ${theoryStats.correct}/${theoryStats.total} câu.

Dựa trên kết quả này, hãy phản hồi bằng một cấu trúc JSON tiếng Việt chứa các trường phân tích sau:
- "overallEvaluation": Nhận xét tổng quan đầy tính cổ vũ, khoa học và giàu động lực. Nhấn mạnh việc các em đang tiếp cận kiến thức nền tảng của hóa học THPT.
- "strength": Đánh giá điểm mạnh chi tiết dựa trên số câu đúng ở từng mảng (Bảo toàn khối lượng, Tính số mol hoặc Lý thuyết nhận biết thực tế). Nêu rõ kỹ năng nào học sinh đã làm tốt (ví dụ: hiểu bản chất phản ứng, thành thạo công thức chuyển đổi n = m/M hoặc V/24.79, dập tắt lửa, vai trò khí nitơ trong bim bim...).
- "weakness": Chỉ ra điểm cần cải thiện một cách nhẹ nhàng dựa trên các lỗi sai hoặc hiệu suất kém hơn.
- "actionableSteps": Danh sách (gồm 3-4 mục) chứa các bước hành động, phương pháp luyện tập cụ thể ngắn gọn, dễ thực hiện (ví dụ: rèn luyện kỹ năng đọc đề, ghi nhớ đơn vị, hay ôn tập công thức nào).
- "studyTip": Một mẹo học tập hoặc ghi nhớ nhanh thú vị liên quan tới kiến thức Số mol, Bảo toàn khối lượng hoặc Thực tế giúp học sinh ghi nhớ lâu dài.

Yêu cầu trả về JSON chuẩn theo định dạng mong muốn để ứng dụng có thể hiển thị trực tiếp lên giao diện.`;

    // Attempt to use Gemini API if available
    if (ai) {
      try {
        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                overallEvaluation: {
                  type: Type.STRING,
                  description: "Nhận xét tổng quan đầy tính cổ vũ, truyền cảm hứng.",
                },
                strength: {
                  type: Type.STRING,
                  description: "Đánh giá chi tiết các điểm mạnh của học sinh.",
                },
                weakness: {
                  type: Type.STRING,
                  description: "Chỉ ra điểm cần cải thiện một cách tinh tế, xây dựng.",
                },
                actionableSteps: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Danh sách 3-4 hành động cụ thể để cải thiện.",
                },
                studyTip: {
                  type: Type.STRING,
                  description: "Mẹo học nhanh hoặc cách ghi nhớ thú vị.",
                },
              },
              required: ["overallEvaluation", "strength", "weakness", "actionableSteps", "studyTip"],
            },
          },
        });

        if (response.text) {
          const aiResult = JSON.parse(response.text.trim());
          return res.json({
            aiPowered: true,
            massConservationStats,
            moleCalculationStats,
            theoryStats,
            analysis: aiResult,
          });
        }
      } catch (geminiError: any) {
        console.error("Gemini API Error, falling back to rule-based:", geminiError);
      }
    }

    // Rule-based Fallback Analysis in case API falls back or key is missing
    let fallbackSteps: string[] = [];
    let fallbackStrength = "";
    let fallbackWeakness = "";
    let fallbackEvaluation = "";
    let fallbackTip = "";

    if (score / totalQuestions === 1) {
      fallbackEvaluation = "Xuất sắc! Em đã hoàn thành bài kiểm tra với điểm số tuyệt đối. Khả năng tư duy và hệ thống lý thuyết thực tế lớp 10 của em rất vững vàng!";
      fallbackStrength = "Em nắm rất chắc cả hai chuyên đề tính toán khối lượng, tính số mol và cả các câu lý thuyết thực tế nhận biết.";
      fallbackWeakness = "Hầu như không có điểm yếu nào trong phạm vi bài kiểm tra này. Em hãy tiếp tục giữ vững phong độ phát huy tốt nhé.";
      fallbackSteps = [
        "Tiếp tục thói quen tìm hiểu thực tế lý thuyết qua lớp học.",
        "Rèn luyện các dòng câu hỏi liên hệ đời sống sâu sắc hơn để củng cố đam mê môn Hóa học.",
      ];
      fallbackTip = "Mẹo: Hãy lưu ý khí Nitrogen chiếm 78% thể tích không khí và rất trơ ở nhiệt độ thường, được sử dụng bảo quản bim bim thơm ngon tròn vị!";
    } else {
      const activeTopics = [
        { name: "Định luật bảo toàn khối lượng", stats: massConservationStats, desc: "biết cách áp dụng ĐL bảo toàn khối lượng m_trước = m_sau" },
        { name: "Tính số mol cơ bản", stats: moleCalculationStats, desc: "nhớ tốt cách tính số mol từ khối lượng và từ khí đkc (V/24.79)" },
        { name: "Lý thuyết nhận biết thực tế", stats: theoryStats, desc: "nhận biết tốt các hiện tượng thực tế (bim bim, tủ lạnh, nhóm lò...)" }
      ].filter(t => t.stats.total > 0);

      if (activeTopics.length > 0) {
        const sorted = [...activeTopics].sort((a,b) => (b.stats.correct/b.stats.total || 0) - (a.stats.correct/a.stats.total || 0));
        const best = sorted[0];
        const worst = sorted[sorted.length - 1];

        fallbackStrength = `Em có điểm mạnh vượt trội hẳn ở mảng "${best.name}" khi đã ${best.desc}.`;
        
        if (best.name === worst.name) {
          fallbackWeakness = "Khả năng phân chia đều nhưng em cần đọc đề kỹ để tránh các phương án nhiễu cơ bản.";
          fallbackSteps = [
            "Đọc kỹ đề bài để xem chất phản ứng cho gì, hỏi gì.",
            "Ôn tập lại các nguyên tử khối cơ bản của Fe (56), O (16), N (14)..."
          ];
          fallbackTip = "Mẹo: Đối với câu hỏi lý thuyết thực tế nhận biết, hãy tin vào trực giác và lý giải thực tiễn cuộc sống của bản thân!";
        } else {
          fallbackWeakness = `Mảng "${worst.name}" là phần em cần dành thời gian rèn luyện thêm một chút để hoàn hảo hơn.`;
          
          if (worst.name.includes("Lý thuyết")) {
            fallbackSteps = [
              "Hệ thống hóa lại các từ khóa thực tế cơ bản: khí nitrogen trơ không gỉ bảo quản bim bim, đá khô là CO₂ rắn thăng hoa sân khấu, bôi nước vôi để trung hòa nọc ong acid lỏng.",
              "Đọc kỹ câu hỏi lý thuyết đời sống cơ bản ở mức độ nhận biết.",
              "Xem kỹ các phần liên hệ thực tiễn trong bài học."
            ];
            fallbackTip = "Mẹo: Khi bị kiến hay ong đốt, hãy xoa nước vôi hoặc kem đánh răng có tính base nhẹ để trung hòa nhanh nọc độc acid!";
          } else if (worst.name.includes("Số mol")) {
            fallbackSteps = [
              "Nhớ kỹ đổi thể tích khí ở điều kiện chuẩn lớp 10 mới là mốc 24,79 lít chứ không dùng 22,4 lít cũ.",
              "Xoáy sâu luyện tập các phép nhân chia đơn giản của n = m/M."
            ];
            fallbackTip = "Mẹo: Với n = V/24.79, hãy nhớ số 24.79 tương ứng cho điều kiện tiêu chuẩn mới 25°C, 1 bar!";
          } else {
            fallbackSteps = [
              "Với Định luật bảo toàn khối lượng, tổng khối lượng các chất ban đầu luôn bằng tổng khối lượng sản phẩm tạo thành.",
              "Tập viết sơ đồ bảo toàn nhanh: m_Fe + m_S = m_FeS."
            ];
            fallbackTip = "Mẹo: Luôn quy đổi phương trình chữ ra biểu thức đại số m để tính toán dễ dàng nhất!";
          }
        }
      }

      if (isHighPerformance) {
        fallbackEvaluation = "Khá tốt! Điểm của em rất khả quan. Chỉ cần tập trung rèn thêm các tiểu tiết là hoàn hảo.";
      } else if (isMediumPerformance) {
        fallbackEvaluation = "Tốt! Em đã đạt mức độ trung bình khá tốt. Hãy chịu khó rèn luyện thêm bài tập để tự tin gặt hái điểm cao nhé!";
      } else {
        fallbackEvaluation = "Cố gắng lên nào em! Môn Hóa học lớp 10 rất thú vị nếu em chịu khó gắn lý thuyết nhận biết với đời sống hằng ngày đấy.";
      }
    }

    res.json({
      aiPowered: false,
      massConservationStats,
      moleCalculationStats,
      theoryStats,
      analysis: {
        overallEvaluation: fallbackEvaluation,
        strength: fallbackStrength,
        weakness: fallbackWeakness,
        actionableSteps: fallbackSteps,
        studyTip: fallbackTip,
      },
    });
  } catch (error: any) {
    console.error("Tổng lỗi phân tích kết quả:", error);
    res.status(500).json({ error: "Lỗi hệ thống khi phân tích kết quả bài kiểm tra." });
  }
});

// Serve static elements and support Vite middleware integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
  });
}

startServer();
