export interface MathPreset {
  id: string;
  label: string;
  latex: string;
  example: string;
}

export const MATH_PRESETS_COMMON: MathPreset[] = [
  { id: "m-frac", label: "Phân số", latex: "\\frac{x}{y}", example: "\\frac{x}{y}" },
  { id: "m-pow", label: "Số mũ", latex: "x^{n}", example: "x^{n}" },
  { id: "m-sub", label: "Chỉ số", latex: "x_{n}", example: "x_{n}" },
  { id: "m-sqrt", label: "Căn bậc 2", latex: "\\sqrt{x}", example: "\\sqrt{x}" },
  { id: "m-rootn", label: "Căn bậc n", latex: "\\sqrt[n]{x}", example: "\\sqrt[n]{x}" },
  { id: "m-abs", label: "Trị tuyệt đối", latex: "|x|", example: "|x|" },
  { id: "m-log", label: "Logarit", latex: "\\log_a{x}", example: "\\log_a{x}" },
  { id: "m-ln", label: "Logarit tự nhiên", latex: "\\ln{x}", example: "\\ln{x}" }
];

export const MATH_PRESETS_ALGEBRA: MathPreset[] = [
  { id: "m-quad", label: "Phương trình bậc 2", latex: "ax^2+bx+c=0", example: "ax^2+bx+c=0" },
  { id: "m-quad-sol", label: "Nghiệm PTHB2", latex: "x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}", example: "x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}" },
  { id: "m-sigma", label: "Tổng (Sigma)", latex: "\\sum_{i=1}^{n} x_i", example: "\\sum_{i=1}^{n} x_i" },
  { id: "m-prod", label: "Tích (Pi)", latex: "\\prod_{i=1}^{n} x_i", example: "\\prod_{i=1}^{n} x_i" },
  { id: "m-int", label: "Tích phân", latex: "\\int_{a}^{b} f(x) dx", example: "\\int_{a}^{b} f(x) dx" },
  { id: "m-lim", label: "Giới hạn", latex: "\\lim_{x \\to \\infty} f(x)", example: "\\lim_{x \\to \\infty} f(x)" },
  { id: "m-deriv", label: "Đạo hàm", latex: "\\frac{d}{dx}f(x)", example: "\\frac{d}{dx}f(x)" },
  { id: "m-cases", label: "Hệ phương trình", latex: "\\begin{cases} x+y=1 \\\\ x-y=0 \\end{cases}", example: "\\begin{cases} x+y=1 \\\\ x-y=0 \\end{cases}" },
  { id: "m-matrix", label: "Ma trận vuông", latex: "\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}", example: "\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}" }
];

export const MATH_PRESETS_GEOMETRY: MathPreset[] = [
  { id: "m-sin", label: "Sin", latex: "\\sin(x)", example: "\\sin(x)" },
  { id: "m-cos", label: "Cos", latex: "\\cos(x)", example: "\\cos(x)" },
  { id: "m-tan", label: "Tan", latex: "\\tan(x)", example: "\\tan(x)" },
  { id: "m-cot", label: "Cot", latex: "\\cot(x)", example: "\\cot(x)" },
  { id: "m-vec", label: "Vector", latex: "\\vec{v}", example: "\\vec{v}" },
  { id: "m-angle", label: "Góc", latex: "\\widehat{ABC}", example: "\\widehat{ABC}" },
  { id: "m-triangle", label: "Tam giác", latex: "\\triangle ABC", example: "\\triangle ABC" },
  { id: "m-perp", label: "Vuông góc", latex: "AB \\perp CD", example: "AB \\perp CD" },
  { id: "m-parallel", label: "Song song", latex: "AB \\parallel CD", example: "AB \\parallel CD" },
  { id: "m-pythagoras", label: "Định lý Pytago", latex: "a^2 + b^2 = c^2", example: "a^2 + b^2 = c^2" }
];

export const MATH_PRESETS_SYMBOLS: MathPreset[] = [
  // Nhóm 1: alpha, beta, gamma, pi
  { id: "m-alpha", label: "Alpha", latex: "\\alpha", example: "\\alpha" },
  { id: "m-beta", label: "Beta", latex: "\\beta", example: "\\beta" },
  { id: "m-gamma", label: "Gamma", latex: "\\gamma", example: "\\gamma" },
  { id: "m-pi", label: "Pi", latex: "\\pi", example: "\\pi" },
  // Nhóm 2: vo cuc, xap xi, khac, nho hon hoac bang
  { id: "m-infty", label: "Vô cực", latex: "\\infty", example: "\\infty" },
  { id: "m-approx", label: "Xấp xỉ", latex: "\\approx", example: "\\approx" },
  { id: "m-neq", label: "Khác", latex: "\\neq", example: "\\neq" },
  { id: "m-leq", label: "Nhỏ hơn/bằng", latex: "\\leq", example: "\\leq" },
  // Nhóm 3: lon hon/bang, cong tru, nhan, chia
  { id: "m-geq", label: "Lớn hơn/bằng", latex: "\\geq", example: "\\geq" },
  { id: "m-pm", label: "Cộng trừ", latex: "\\pm", example: "\\pm" },
  { id: "m-times", label: "Phép nhân", latex: "\\times", example: "\\times" },
  { id: "m-div", label: "Phép chia", latex: "\\div", example: "\\div" },
  // Nhóm 4: do, thuoc, khong thuoc, rong
  { id: "m-degree", label: "Độ", latex: "90^\\circ", example: "90^\\circ" },
  { id: "m-in", label: "Thuộc", latex: "\\in", example: "\\in" },
  { id: "m-notin", label: "Không thuộc", latex: "\\notin", example: "\\notin" },
  { id: "m-emptyset", label: "Tập rỗng", latex: "\\emptyset", example: "\\emptyset" },
  // Nhóm 5: R, Z, N, Q
  { id: "m-real", label: "Tập số thực", latex: "\\mathbb{R}", example: "\\mathbb{R}" },
  { id: "m-integer", label: "Tập số nguyên", latex: "\\mathbb{Z}", example: "\\mathbb{Z}" },
  { id: "m-natural", label: "Tập số tự nhiên", latex: "\\mathbb{N}", example: "\\mathbb{N}" },
  { id: "m-rational", label: "Tập số hữu tỉ", latex: "\\mathbb{Q}", example: "\\mathbb{Q}" }
];
