import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// API health endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Lazy-initialize Gemini client to avoid crashes if API key is not set immediately on workspace start
let aiClient: GoogleGenAI | null = null;
function getAiClient() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY" || key.trim() === "") {
      throw new Error("GEMINI_API_KEY chưa được cấu hình. Vui lòng thêm key tại mục Settings > Secrets ở góc ứng dụng.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// 1. Endpoint generate quiz questions for interactive video
app.post("/api/gemini/generate-quiz", async (req: express.Request, res: express.Response) => {
  try {
    const { topic, duration, questionCount, ageGroup } = req.body;
    const ai = getAiClient();
    
    const limitDuration = typeof duration === "number" ? duration : 180;
    const count = typeof questionCount === "number" ? questionCount : 3;
    const targetAudience = ageGroup || "Học sinh trung học cơ sở";

    const prompt = `Bạn là một chuyên gia thiết kế bài giảng E-Learning của nền tảng QLINHITANA_LEARNING GPRO.
Hãy tạo danh sách gồm ${count} câu hỏi tương tác dạng trắc nghiệm hoặc đúng/sai cho bài giảng điện tử.
Mỗi câu hỏi tương tác cần có mốc thời gian (timestamp tính bằng giây, từ 5 đến ${limitDuration - 5} giây) để dừng video, câu hỏi tương ứng và đáp án đúng.
Chủ đề bài giảng: "${topic}"
Đối tượng học sinh: ${targetAudience}

Yêu cầu định dạng kết quả chính xác theo cấu trúc Schema được cung cấp. Lời văn tiếng Việt truyền cảm hứng học tập, kích thích sự tò mò của học sinh Việt Nam. Ensure timestamps are sorted in chronological order.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Bạn là trợ lý AI chuyên nghiệp thuộc hệ sinh thái giáo dục số QLINHITANA_LEARNING GPRO.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          description: "Mảng danh sách các câu hỏi tương tác chèn dòng thời gian.",
          items: {
            type: Type.OBJECT,
            properties: {
              timestamp: {
                type: Type.INTEGER,
                description: "Thời điểm dừng video để hỏi (giây, từ 5 đến độ dài tối đa)",
              },
              question: {
                type: Type.STRING,
                description: "Nội dung câu hỏi tương tác chi tiết bằng tiếng Việt sinh động",
              },
              type: {
                type: Type.STRING,
                description: "Kiểu câu hỏi, chỉ chọn một trong: 'multiple_choice' hoặc 'true_false'",
              },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Mảng các phương án lựa chọn. Trắc nghiệm cần tối thiểu 3 phương án. Đúng/Sai thì ghi là ['Đúng', 'Sai']"
              },
              correctAnswer: {
                type: Type.STRING,
                description: "Nội dung đáp án đúng (phải trùng khớp hoàn toàn một trong các phương án trong mảng options)",
              },
              hint: {
                type: Type.STRING,
                description: "Gợi ý hoặc chú thích bổ ích khi học sinh chọn sai bài học",
              }
            },
            required: ["timestamp", "question", "type", "options", "correctAnswer", "hint"]
          }
        }
      }
    });

    const text = response.text || "[]";
    const data = JSON.parse(text);
    res.json({ success: true, questions: data });
  } catch (error: any) {
    console.error("Quiz gen error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// 1.5. Endpoint generate educational lessons text by Gemini
app.post("/api/gemini/generate-text", async (req: express.Request, res: express.Response) => {
  try {
    const { topic, audience, lengthLevel } = req.body;
    const ai = getAiClient();
    
    const audienceStr = audience || "Học sinh Tiểu học (6-11 tuổi)";
    const styleStr = lengthLevel === "short" ? "ngắn gọn, tối đa 3 câu" : "đầy đủ, có ví dụ trực quan, sinh động";

    const prompt = `Bạn là một nhà giáo dục tiểu học xuất sắc của hệ sinh thái QLINHITANA_LEARNING GPRO.
Hãy soạn thảo một đoạn văn kiến thức giảng dạy về chủ đề: "${topic}"
Dành cho đối tượng người nghe: "${audienceStr}"
Độ dài và phong cách: ${styleStr}

Yêu cầu nội dung:
- Lời văn cực kỳ lôi cuốn, dễ thương, sử dụng phép nhân hóa hoặc ví dụ cuộc sống thực tế gần gũi.
- Chèn thêm 2-3 icon cảm xúc (emoji) dễ thương ở các đoạn.
- Trình bày dạng văn xuôi kết hợp danh sách gạch đầu dòng ngộ nghĩnh nếu cần thiết.
- Không dùng ngôn ngữ hàn lâm khó hiểu.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Bạn là chuyên gia soạn thảo học liệu mầm non và tiểu học vui nhộn cho QLINHITANA_LEARNING GPRO.",
        temperature: 1.0,
      }
    });

    res.json({ success: true, text: response.text });
  } catch (error: any) {
    console.error("Text gen error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// 1.8. Endpoint suggest English search queries for student asset/stickers
app.post("/api/gemini/suggest-assets", async (req: express.Request, res: express.Response) => {
  try {
    const { slideTitle, slideDescription } = req.body;
    const ai = getAiClient();
    
    const context = `Tiêu đề slide: "${slideTitle || 'Chưa định nghĩa'}"
Mô tả nội dung: "${slideDescription || 'Chưa định nghĩa'}"`;

    const prompt = `Từ nội dung bài giảng slide sau đây:
${context}

Hãy gợi ý định dạng 5 từ khóa tiếng Anh viết thường (english search queries, ví dụ: 'laptop', 'owl', 'math', 'rocket', 'trophy', 'star', 'backpack', 'dino', 'globe') phục vụ giáo viên tìm nhãn dán sticker chèn vào trang slide tiểu học này. Trả về đúng mảng schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Bạn là chuyên gia thiết kế hình ảnh học đường, thông thạo tiếng Anh và thiết kế đồ họa mầm non QLINHITANA_LEARNING GPRO.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Mảng danh sách 5 từ khóa tiếng Anh tìm kiếm tốt nhất."
        }
      }
    });

    const text = response.text || "[]";
    const data = JSON.parse(text);
    res.json({ success: true, suggestions: data });
  } catch (error: any) {
    console.error("Asset suggestion error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// 2. Endpoint generate interactive game trivia questions
app.post("/api/gemini/generate-game", async (req: express.Request, res: express.Response) => {
  try {
    const { theme, count, difficulty } = req.body;
    const ai = getAiClient();
    
    const questionCount = typeof count === "number" ? count : 6;
    const level = difficulty || "Phổ thông";

    const prompt = `Thiết kế bộ câu hỏi trò chơi giáo dục (quiz gameshow hoặc tương tác vòng quay diệu kỳ) của hệ thống QLINHITANA_LEARNING GPRO.
Chủ đề / Khái niệm: "${theme}"
Độ dốc thử thách: ${level}
Hãy tạo ra ${questionCount} câu hỏi hấp dẫn, vui vẻ, hài hước, kích thích tinh thần thi đấu của học sinh.
Mỗi câu hỏi có 4 lựa chọn, đáp án chính xác, số điểm thưởng tương ứng và một nhãn chủ đề phụ (category).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Bạn là đạo diễn nội dung trò chơi giáo dục kỳ cựu của QLINHITANA_LEARNING GPRO.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING, description: "Nội dung câu đố vui tương tác lý thú" },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Mảng 4 phương án trắc nghiệm gây nhiễu tốt"
              },
              correctAnswer: { type: Type.STRING, description: "Đáp án chuẩn xác tuyệt đối, khớp với 1 phương án trong options" },
              points: { type: Type.INTEGER, description: "Số điểm người học nhận được (ví dụ: 10, 20, 50, 100)" },
              category: { type: Type.STRING, description: "Phân loại câu hỏi (ví dụ: 'Khởi động', 'Tăng tốc', 'Vượt chướng ngại vật')" }
            },
            required: ["question", "options", "correctAnswer", "points", "category"]
          }
        }
      }
    });

    const text = response.text || "[]";
    const data = JSON.parse(text);
    res.json({ success: true, trivia: data });
  } catch (error: any) {
    console.error("Game gen error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Configure Vite integration or served files
async function serveApp() {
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
    console.log(`[QLINHITANA_LEARNING GPRO] Express Server running on port ${PORT}`);
  });
}

serveApp().catch((err) => {
  console.error("Failed to start server:", err);
});
