import { Question } from "./types";

export const QUESTION_BANK: Question[] = [
  {
    id: 1,
    text: "Cho 5,6 gam Sắt (Fe) tác dụng hoàn toàn với bột Lưu huỳnh (S) nóng thu được muối Sắt(II) sulfide (FeS). Sau phản ứng khối lượng muối thu được là 8,8 gam. Khối lượng bột Lưu huỳnh đã tham gia phản ứng là:",
    chemicalEquation: "Fe + S —(t°)-> FeS",
    options: ["2,4 gam", "3,2 gam", "4,4 gam", "14,4 gam"],
    correctAnswerIndex: 1,
    explanation: "Áp dụng định luật bảo toàn khối lượng: m_Fe + m_S = m_FeS => m_S = m_FeS - m_Fe = 8,8 - 5,6 = 3,2 gam.",
    category: "BAO_TOAN_KHOI_LUONG",
    difficulty: "easy"
  },
  {
    id: 2,
    text: "Đốt cháy hoàn toàn 2,4 gam Magnesium (Mg) trong khí Oxygen (O₂), thu được 4,0 gam Magie oxide (MgO). Khối lượng khí Oxygen đã phản ứng là:",
    chemicalEquation: "2Mg + O₂ —(t°)-> 2MgO",
    options: ["1,6 gam", "6,4 gam", "2,0 gam", "1,2 gam"],
    correctAnswerIndex: 0,
    explanation: "Áp dụng định luật bảo toàn khối lượng: m_Mg + m_O₂ = m_MgO => m_O₂ = m_MgO - m_Mg = 4,0 - 2,4 = 1,6 gam.",
    category: "BAO_TOAN_KHOI_LUONG",
    difficulty: "easy"
  },
  {
    id: 3,
    text: "Nung hoàn toàn m gam Calcium carbonate (CaCO₃) sinh ra 5,6 gam Calcium oxide (CaO) và 4,4 gam khí Carbon dioxide (CO₂). Giá trị của m là:",
    chemicalEquation: "CaCO₃ —(t°)-> CaO + CO₂",
    options: ["1,2 gam", "10,0 gam", "11,2 gam", "5,6 gam"],
    correctAnswerIndex: 1,
    explanation: "Theo định luật bảo toàn khối lượng: m_CaCO₃ = m_CaO + m_CO₂ = 5,6 + 4,4 = 10,0 gam.",
    category: "BAO_TOAN_KHOI_LUONG",
    difficulty: "easy"
  },
  {
    id: 4,
    text: "Cho phản ứng tổng quát: A + B -> C + D. Biết khối lượng của chất A là 15g, chất B là 20g, sau phản ứng thu được 18g chất C. Khối lượng chất D tạo thành là:",
    options: ["17 gam", "20 gam", "23 gam", "37 gam"],
    correctAnswerIndex: 0,
    explanation: "Định luật bảo toàn khối lượng: m_A + m_B = m_C + m_D => 15 + 20 = 18 + m_D => m_D = 35 - 18 = 17 gam.",
    category: "BAO_TOAN_KHOI_LUONG",
    difficulty: "medium"
  },
  {
    id: 5,
    text: "Đốt cháy hoàn toàn một thanh củi khô trong không khí thu được phần tro có khối lượng nhỏ hơn thanh củi ban đầu. Giải thích nào sau đây về định luật bảo toàn khối lượng là đúng?",
    options: [
      "Trường hợp này vi phạm định luật bảo toàn khối lượng.",
      "Tro có khối lượng nhỏ hơn vì một lượng lớn vật chất đã chuyển đổi hoàn toàn thành năng lượng ánh sáng.",
      "Không vi phạm định luật, vì một phần khối lượng của củi đã chuyển hóa thành khí Carbon dioxide (CO₂) và hơi nước bay vào không khí.",
      "Củi bị ngót đi do nhiệt độ nung cao."
    ],
    correctAnswerIndex: 2,
    explanation: "Phản ứng đốt cháy tạo ra khí Carbon dioxide và hơi nước bay đi. Nếu cân cả khối lượng oxygen tham gia phản ứng và lượng khí sinh ra thì định luật bảo toàn khối lượng luôn luôn được nghiệm đúng.",
    category: "BAO_TOAN_KHOI_LUONG",
    difficulty: "medium"
  },
  {
    id: 6,
    text: "Cho 6,5 gam kim loại Kẽm (Zn) tác dụng hoàn toàn với dung dịch hydrochloric acid (HCl) thu được muối Zinc chloride (ZnCl₂) và 0,2 gam khí hydrogen (H₂). Biết khối lượng acid HCl đã phản ứng là 7,3 gam. Khối lượng muối Zinc chloride thu được là:",
    chemicalEquation: "Zn + 2HCl -> ZnCl₂ + H₂",
    options: ["13,6 gam", "13,8 gam", "14,0 gam", "14,2 gam"],
    correctAnswerIndex: 0,
    explanation: "Bảo toàn khối lượng: m_Zn + m_HCl = m_ZnCl₂ + m_H₂ => 6,5 + 7,3 = m_ZnCl₂ + 0,2 => m_ZnCl₂ = 13,8 - 0,2 = 13,6 gam.",
    category: "BAO_TOAN_KHOI_LUONG",
    difficulty: "medium"
  },
  {
    id: 7,
    text: "Đốt cháy hết m gam carbon (C) cần vừa đủ 4,8 gam khí oxygen (O₂) thu được 6,6 gam khí carbon dioxide (CO₂). Giá trị của m là:",
    chemicalEquation: "C + O₂ —(t°)-> CO₂",
    options: ["1,2 gam", "1,8 gam", "2,4 gam", "3,0 gam"],
    correctAnswerIndex: 1,
    explanation: "Bảo toàn khối lượng: m_C + m_O₂ = m_CO₂ => m_C = 6,6 - 4,8 = 1,8 gam.",
    category: "BAO_TOAN_KHOI_LUONG",
    difficulty: "easy"
  },
  {
    id: 8,
    text: "Cho phản ứng hóa học: 2NaOH + H₂SO₄ -> Na₂SO₄ + 2H₂O. Biết khối lượng NaOH và H₂SO₄ phản ứng lần lượt là 8,0g và 9,8g; khối lượng muối Na₂SO₄ sinh ra là 14,2g. Khối lượng nước tạo thành là:",
    options: ["1,8 gam", "2,7 gam", "3,6 gam", "5,4 gam"],
    correctAnswerIndex: 2,
    explanation: "Bảo toàn khối lượng: m_NaOH + m_H₂SO₄ = m_Na₂SO₄ + m_H₂O => 8,0 + 9,8 = 14,2 + m_H₂O => 17,8 = 14,2 + m_H₂O => m_H₂O = 3,6 gam.",
    category: "BAO_TOAN_KHOI_LUONG",
    difficulty: "medium"
  },
  {
    id: 9,
    text: "Nung nóng m gam một thanh đồng (Copper - Cu) trong không khí thu được 10,0g Copper(II) oxide (CuO). Biết rằng khối lượng khí Oxygen đã tham gia phản ứng là 2,0g. Giá trị của m là:",
    chemicalEquation: "2Cu + O₂ —(t°)-> 2CuO",
    options: ["4,0 gam", "6,0 gam", "8,0 gam", "12,0 gam"],
    correctAnswerIndex: 2,
    explanation: "Định luật bảo toàn khối lượng: m_Cu + m_O₂ = m_CuO => m_Cu = m_CuO - m_O₂ = 10,0 - 2,0 = 8,0 gam.",
    category: "BAO_TOAN_KHOI_LUONG",
    difficulty: "easy"
  },
  {
    id: 10,
    text: "Hòa tan hoàn toàn 5,4 gam Aluminium (Al) vào dung dịch sulfuric acid dư thu được dung dịch Aluminium sulfate và khí hydrogen. Biết khối lượng dung dịch sau phản ứng tăng 4,8 gam so với ban đầu. Hãy xác định khối lượng khí hydrogen thoát ra.",
    options: ["0,3 gam", "0,6 gam", "0,9 gam", "1,2 gam"],
    correctAnswerIndex: 1,
    explanation: "Độ tăng khối lượng dung dịch = khối lượng kim loại thêm vào - khối lượng chất khí bay đi => Δm = m_Al - m_H₂ => 4,8 = 5,4 - m_H₂ => m_H₂ = 0,6 gam.",
    category: "BAO_TOAN_KHOI_LUONG",
    difficulty: "medium"
  },
  {
    id: 11,
    text: "Tính số mol của 5,6 gam kim loại Sắt (Fe). Biết nguyên tử khối của Fe là 56.",
    options: ["0,1 mol", "0,2 mol", "0,5 mol", "1,0 mol"],
    correctAnswerIndex: 0,
    explanation: "Công thức tính số mol: n = m / M = 5,6 / 56 = 0,1 mol.",
    category: "TINH_SO_MOL",
    difficulty: "easy"
  },
  {
    id: 12,
    text: "Tính số mol của 4,4 gam khí Carbon dioxide (CO₂). Biết khối lượng mol của CO₂ là 44 g/mol (C = 12, O = 16).",
    options: ["0,05 mol", "0,10 mol", "0,15 mol", "0,20 mol"],
    correctAnswerIndex: 1,
    explanation: "Số mol khí CO₂: n = m / M = 4,4 / 44 = 0,10 mol.",
    category: "TINH_SO_MOL",
    difficulty: "easy"
  },
  {
    id: 13,
    text: "Số mol tương ứng của 1,204 * 10²³ phân tử nước (H₂O) là bao nhiêu? Biết hằng số Avogadro (N_A) là 6,022 * 10²³ mol⁻¹.",
    options: ["0,1 mol", "0,2 mol", "0,3 mol", "0,5 mol"],
    correctAnswerIndex: 1,
    explanation: "Số mol n = Số phân tử / N_A = (1,204 * 10²³) / (6,022 * 10²³) ≈ 0,2 mol.",
    category: "TINH_SO_MOL",
    difficulty: "medium"
  },
  {
    id: 14,
    text: "Theo chương trình giáo dục phổ thông Hóa học mới, ở điều kiện chuẩn (nhiệt độ 25 °C, áp suất 1 bar), thể tích của 1 mol chất khí bất kỳ bằng bao nhiêu lít?",
    options: ["22,4 lít", "24,0 lít", "24,79 lít", "22,7 lít"],
    correctAnswerIndex: 2,
    explanation: "Theo chuẩn IUPAC mới áp dụng cho SGK lớp 10, ở điều kiện chuẩn (25°C, 1 bar), thể tích của V của 1 mol khí là 24,79 lít.",
    category: "TINH_SO_MOL",
    difficulty: "easy"
  },
  {
    id: 15,
    text: "Tính thể tích ở điều kiện chuẩn (25 °C, 1 bar) của 0,2 mol khí Hydrogen (H₂).",
    options: ["4,48 lít", "4,958 lít", "5,60 lít", "3,718 lít"],
    correctAnswerIndex: 1,
    explanation: "Công thức tính thể tích khí ở đkc: V = n * 24,79 = 0,2 * 24,79 = 4,958 lít.",
    category: "TINH_SO_MOL",
    difficulty: "easy"
  },
  {
    id: 16,
    text: "Tính khối lượng của 0,5 mol phân tử khí Oxygen (O₂). Biết nguyên tử khối O = 16.",
    options: ["8,0 gam", "16,0 gam", "32,0 gam", "4,0 gam"],
    correctAnswerIndex: 1,
    explanation: "Khối lượng mol phân tử O₂ là 16 * 2 = 32 g/mol. Khối lượng của 0,5 mol khí O₂ là: m = n * M = 0,5 * 32 = 16,0 gam.",
    category: "TINH_SO_MOL",
    difficulty: "easy"
  },
  {
    id: 17,
    text: "Khí Helium (He) siêu nhẹ thường được bơm vào bong bóng. Hãy tính số mol khí He có trong một bong bóng chứa thể tích là 12,395 lít ở điều kiện chuẩn (25 °C, 1 bar).",
    options: ["0,25 mol", "0,50 mol", "0,75 mol", "1,00 mol"],
    correctAnswerIndex: 1,
    explanation: "Số mol khí He: n = V / 24,79 = 12,395 / 24,79 = 0,50 mol.",
    category: "TINH_SO_MOL",
    difficulty: "easy"
  },
  {
    id: 18,
    text: "Tính khối lượng của 0,2 mol hợp chất Sodium hydroxide (NaOH). Biết Na = 23, O = 16, H = 1.",
    options: ["4,0 gam", "6,0 gam", "8,0 gam", "10,0 gam"],
    correctAnswerIndex: 2,
    explanation: "Khối lượng mol của NaOH là 23 + 16 + 1 = 40 g/mol. Khối lượng m = n * M = 0,2 * 40 = 8,0 gam.",
    category: "TINH_SO_MOL",
    difficulty: "easy"
  },
  {
    id: 19,
    text: "Một mẫu đá vôi chứa 0,25 mol chất Calcium carbonate (CaCO₃). Biết Ca = 40, C = 12, O = 16. Khối lượng của mẫu đá vôi sạch đó là:",
    options: ["25,0 gam", "10,0 gam", "50,0 gam", "12,5 gam"],
    correctAnswerIndex: 0,
    explanation: "Khối lượng mol M_CaCO₃ = 40 + 12 + 16 * 3 = 100 g/mol. Khối lượng của m = n * M = 0,25 * 100 = 25,0 gam.",
    category: "TINH_SO_MOL",
    difficulty: "easy"
  },
  {
    id: 20,
    text: "Một bình kín chứa hỗn hợp khí gồm 0,1 mol khí CO₂ và 0,1 mol khí O₂. Tổng thể tích của hỗn hợp khí này ở điều kiện chuẩn (25 °C, 1 bar) là bao nhiêu?",
    options: ["2,24 lít", "4,48 lít", "4,958 lít", "2,479 lít"],
    correctAnswerIndex: 2,
    explanation: "Tổng số mol khí trong bình là: n_hợp_chất = 0,1 + 0,1 = 0,2 mol. Thể tích hỗn hợp khí ở đkc là: V = n * 24,79 = 0,2 * 24,79 = 4,958 lít.",
    category: "TINH_SO_MOL",
    difficulty: "medium"
  },
  {
    id: 21,
    text: "Khối lượng của 1,5 mol khí Nitrogen (N₂) là bao nhiêu? Biết nguyên tử khối N = 14.",
    options: ["21,0 gam", "42,0 gam", "28,0 gam", "14,0 gam"],
    correctAnswerIndex: 1,
    explanation: "Khối lượng mol phân tử khí Nitrogen (N₂) là 14 * 2 = 28 g/mol. Khối lượng m = n * M = 1,5 * 28 = 42,0 gam.",
    category: "TINH_SO_MOL",
    difficulty: "medium"
  },
  {
    id: 22,
    text: "Có bao nhiêu mol phân tử khí Chlorine (Cl₂) trong một bình xịt dung dịch diệt khuẩn chứa 7,437 lít khí Chlorine ở điều kiện chuẩn (25 °C, 1 bar)?",
    options: ["0,2 mol", "0,3 mol", "0,4 mol", "0,5 mol"],
    correctAnswerIndex: 1,
    explanation: "Số mol khí: n = V / 24,79 = 7,437 / 24,79 = 0,3 mol.",
    category: "TINH_SO_MOL",
    difficulty: "medium"
  },
  {
    id: 23,
    text: "Hiện tượng gỉ sét của đinh sắt ngoài không khí ẩm là ví dụ thực tế của loại phản ứng nào sau đây?",
    options: ["Phản ứng phân hủy", "Phản ứng thế", "Phản ứng trùng hợp", "Phản ứng oxi hóa - khử"],
    correctAnswerIndex: 3,
    explanation: "Sắt phản ứng với oxygen và hơi nước ngoài không khí tạo rỉ sắt. Đây là phản ứng oxi hóa - khử, một kiến thức lý thuyết cơ bản lớp 10.",
    category: "LY_THUYET_THUCTE",
    difficulty: "easy"
  },
  {
    id: 24,
    text: "Chất khí nào sau đây thường được nạp vào vỏ gói bim bim (khoai tây chiên) để làm phồng bảo quản, giữ độ giòn và tránh hư hỏng?",
    options: ["Khí Oxygen", "Khí Nitrogen", "Khí Chlorine", "Hơi nước"],
    correctAnswerIndex: 1,
    explanation: "Khí nitrogen (N₂) rất trơ ở nhiệt độ thường, được bơm vào gói bim bim để ngăn chặn sự oxi hóa chất béo bởi oxygen bên ngoài.",
    category: "LY_THUYET_THUCTE",
    difficulty: "easy"
  },
  {
    id: 25,
    text: "Nước đá khô thường được sử dụng để làm lạnh nhanh hoặc tạo khói trắng trên sân khấu. Bản chất hóa học của nước đá khô là:",
    options: ["Nước đóng băng ở -100 °C", "Methane hóa lỏng", "Khí Sulfur dioxide dạng rắn", "Khí Carbon dioxide dạng rắn"],
    correctAnswerIndex: 3,
    explanation: "Nước đá khô là Carbon dioxide (CO₂) thể rắn, thăng hoa trực tiếp thành dạng khí tạo ra màn khói trắng đẹp mắt.",
    category: "LY_THUYET_THUCTE",
    difficulty: "easy"
  },
  {
    id: 26,
    text: "Để giữ thực phẩm tươi sống lâu hỏng hơn, chúng ta thường cất giữ chúng vào trong tủ lạnh. Yếu tố ảnh hưởng chủ yếu đến tốc độ phân hủy thực phẩm ở đây là gì?",
    options: ["Nồng độ chất bảo quản", "Nhiệt độ", "Chất xúc tác", "Diện tích tiếp xúc"],
    correctAnswerIndex: 1,
    explanation: "Khi giảm nhiệt độ, tốc độ sinh trưởng của vi khuẩn và tốc độ các phản ứng phân hủy thực phẩm đều giảm đáng kể.",
    category: "LY_THUYET_THUCTE",
    difficulty: "easy"
  },
  {
    id: 27,
    text: "Khi nhóm bếp lò, hành động chẻ nhỏ các khúc củi to ra giúp củi bắt lửa nhanh và cháy mạnh hơn. Yếu tố ảnh hưởng đến tốc độ phản ứng ở đây là gì?",
    options: ["Nhiệt độ chất đốt", "Áp suất không khí", "Diện tích bề mặt tiếp xúc", "Sử dụng chất xúc tác sinh học"],
    correctAnswerIndex: 2,
    explanation: "Chẻ củi nhỏ làm tăng tổng diện tích bề mặt tiếp xúc của gỗ với Oxygen trong không khí, giúp phản ứng cháy xảy ra nhanh và mạnh hơn.",
    category: "LY_THUYET_THUCTE",
    difficulty: "easy"
  },
  {
    id: 28,
    text: "Khi làm sữa chua, bánh mì hoặc lên men rượu, người ta thường cho thêm các loại men phù hợp. Các loại men này đóng vai trò gì trong phản ứng?",
    options: ["Chất phản ứng chính", "Sản phẩm của phản ứng", "Chất xúc tác sinh học (Enzyme)", "Chất ức chế tốc độ phản ứng"],
    correctAnswerIndex: 2,
    explanation: "Men chứa các enzyme đóng vai trò là chất xúc tác sinh học giúp đẩy nhanh tốc độ chuyển hóa đường thành acid lactic hoặc ethanol.",
    category: "LY_THUYET_THUCTE",
    difficulty: "easy"
  },
  {
    id: 29,
    text: "Phản ứng tỏa nhiệt là phản ứng có đặc điểm đặc trưng nào sau đây?",
    options: ["Giải phóng năng lượng dưới dạng nhiệt ra môi trường xung quanh", "Hấp thu liên tục năng lượng từ môi trường bên ngoài", "Không làm thay đổi nhiệt độ môi trường xung quanh phản ứng", "Chỉ xảy ra khi liên tục cung cấp nhiệt độ rất cao"],
    correctAnswerIndex: 0,
    explanation: "Phản ứng tỏa nhiệt là phản ứng giải phóng năng lượng dưới dạng nhiệt ra môi trường xung quanh (Enthalpy tạo thành âm).",
    category: "LY_THUYET_THUCTE",
    difficulty: "easy"
  },
  {
    id: 30,
    text: "Phản ứng thu nhiệt là phản ứng hóa học có đặc điểm đặc trưng nào sau đây?",
    options: ["Tự giải phóng nhiệt rất lớn khi bắt đầu phản ứng", "Hấp thu năng lượng dưới dạng nhiệt từ môi trường xung quanh", "Làm cho nhiệt độ của hỗn hợp môi trường xung quanh tăng lên", "Không cần năng lượng để khơi mào hiệu ứng"],
    correctAnswerIndex: 1,
    explanation: "Phản ứng thu nhiệt hấp thu nhiệt lượng từ môi trường bên ngoài, thường làm cho môi trường xung quanh bị lạnh đi.",
    category: "LY_THUYET_THUCTE",
    difficulty: "easy"
  },
  {
    id: 31,
    text: "Trong sản xuất công nghiệp, việc dùng quạt gió thổi liên tục không khí vào lò nung đá vôi giúp lò cháy mạnh hơn nhờ tăng yếu tố nào?",
    options: ["Diện tích tiếp xúc của than", "Chất xúc tác của phản ứng", "Nhiệt độ lò nung đá vôi", "Nồng độ khí Oxygen"],
    correctAnswerIndex: 3,
    explanation: "Thổi không khí cung cấp liên tục khí Oxygen (tăng nồng độ chất phản ứng), giúp than cháy nhanh và tỏa lượng nhiệt lớn để phân hủy đá vôi.",
    category: "LY_THUYET_THUCTE",
    difficulty: "easy"
  },
  {
    id: 32,
    text: "Quá trình quang hợp của cây xanh hấp thụ ánh sáng mặt trời để chuyển đổi CO₂ và nước thành glucose là một ví dụ của loại phản ứng nào sau đây?",
    options: ["Phản ứng thu nhiệt", "Phản ứng tỏa nhiệt lớn", "Phản ứng phân hủy không nhiệt", "Phản ứng nổ mạnh"],
    correctAnswerIndex: 0,
    explanation: "Quang hợp hấp thụ năng lượng ánh sáng liên tục từ mặt trời để tổng hợp chất hữu cơ, do đó được xếp vào nhóm phản ứng thu nhiệt.",
    category: "LY_THUYET_THUCTE",
    difficulty: "easy"
  },
  {
    id: 33,
    text: "Quá trình đốt cháy bếp gas (với thành phần chính là khí hóa lỏng LPG) để nấu chín thức ăn hằng ngày là ví dụ của loại phản ứng nào?",
    options: ["Phản ứng thế không nhiệt", "Phản ứng tỏa nhiệt", "Phản ứng thu nhiệt", "Phản ứng trung hòa lạnh"],
    correctAnswerIndex: 1,
    explanation: "Phản ứng đốt cháy hydrocarbon trong gas giải phóng lượng nhiệt và ánh sáng rất lớn để phục vụ đun nấu, nên là phản ứng tỏa nhiệt.",
    category: "LY_THUYET_THUCTE",
    difficulty: "easy"
  },
  {
    id: 34,
    text: "Khí Carbon monoxide (CO) cực kỳ độc hại, sinh ra khi đốt than củi, than tổ ong trong phòng kín. Khí CO gây ngạt thở chủ yếu vì nguyên nhân lý thuyết nào?",
    options: [
      "Khí CO ăn mòn trực tiếp niêm mạc phổi",
      "Khí CO kết hợp rất chặt với hemoglobin trong máu làm mất chức năng vận chuyển oxygen",
      "Khí CO phản ứng mãnh liệt với nước tạo acid mạnh",
      "Khí CO ngăn cản phản ứng tiêu hóa của dạ dày"
    ],
    correctAnswerIndex: 1,
    explanation: "Khí CO liên kết với hemoglobin trong tế bào hồng cầu mạnh hơn Oxygen gấp hàng trăm lần, khiến tế bào cơ thể không nhận được Oxygen và gây tử vong nhanh chóng.",
    category: "LY_THUYET_THUCTE",
    difficulty: "easy"
  },
  {
    id: 35,
    text: "Khi bị ong hoặc kiến đốt, nọc độc chứa acid formic gây sưng tấy đau rát. Theo kinh nghiệm dân gian, người ta thường bôi chất nào nhẹ sau đây chứa base để trung hòa bớt acid?",
    options: ["Giấm ăn chanh chua", "Dung dịch muối ăn", "Nước vôi trong hoặc kem đánh răng", "Dung dịch cồn sát trùng"],
    correctAnswerIndex: 2,
    explanation: "Nước vôi trong và kem đánh răng có tính base nhẹ, sẽ trung hòa lượng acid formic có trong nọc ong/kiến, làm giảm nhanh sưng tấy và đau rát.",
    category: "LY_THUYET_THUCTE",
    difficulty: "easy"
  },
  {
    id: 36,
    text: "Liên kết hóa học giữa hai nguyên tử Hydrogen (H) và nguyên tử Oxygen (O) trong một phân tử chất nước (H₂O) thuộc loại liên kết nào?",
    options: ["Liên kết ion", "Liên kết cộng hóa trị không cực", "Liên kết kim loại", "Liên kết cộng hóa trị phân cực"],
    correctAnswerIndex: 3,
    explanation: "Vì Oxygen có độ âm điện lớn hơn nhiều so với Hydrogen, cặp electron dùng chung bị lệch hẳn về phía nguyên tử Oxygen, tạo thành liên kết cộng hóa trị phân cực.",
    category: "LY_THUYET_THUCTE",
    difficulty: "easy"
  },
  {
    id: 37,
    text: "Sự xuất hiện liên kết yếu đặc trưng nào giữa các phân tử nước giải thích vì sao nước có nhiệt độ sôi cao bất thường so với các hợp chất tương tự?",
    options: ["Liên kết hydrogen", "Liên kết van der Waals", "Liên kết ion mạnh", "Liên kết kim loại thể lỏng"],
    correctAnswerIndex: 0,
    explanation: "Liên kết hydrogen giữa các phân tử nước giữ chúng liên kết chặt chẽ với nhau, yêu cầu phải cung cấp nhiều năng lượng hơn (nhiệt độ cao hơn) để hóa hơi.",
    category: "LY_THUYET_THUCTE",
    difficulty: "easy"
  },
  {
    id: 38,
    text: "Chất khí nào sau đây chiếm tỉ lệ thể tích lớn nhất (khoảng 78%) trong thành phần khí quyển bao quanh Trái Đất của chúng ta?",
    options: ["Khí Oxygen (O₂)", "Khí Carbon dioxide (CO₂)", "Khí Nitrogen (N₂)", "Khí Argon (Ar)"],
    correctAnswerIndex: 2,
    explanation: "Thành phần thể tích không khí khô gồm khoảng 78% khí Nitrogen, 21% khí Oxygen, phần còn lại là khí hiếm, carbon dioxide và các khí khác.",
    category: "LY_THUYET_THUCTE",
    difficulty: "easy"
  },
  {
    id: 39,
    text: "Kim loại nào sau đây duy nhất ở trạng thái lỏng ở điều kiện nhiệt độ thường, được dùng trong các nhiệt kế truyền thống nhưng cực kỳ độc hại nếu phát tán tự do?",
    options: ["Chì (Pb)", "Sắt (Fe)", "Thủy ngân (Hg)", "Bạc (Ag)"],
    correctAnswerIndex: 2,
    explanation: "Thủy ngân (Mercury - Hg) là kim loại duy nhất ở thể lỏng ở nhiệt độ thường, có tính độc cao, dễ bay hơi và gây hại nặng nề cho hệ thần kinh nếu hít phải.",
    category: "LY_THUYET_THUCTE",
    difficulty: "easy"
  },
  {
    id: 40,
    text: "Để dập tắt một đám cháy thông thường bằng giấy, củi khô hoặc cỏ khô, việc phun nước trực tiếp vào đám cháy chủ yếu là để tác động vào mục đích nào?",
    options: ["Hạ nhiệt độ của chất cháy xuống dưới nhiệt độ tự cháy", "Ngăn cản hoàn toàn khí CO₂ tiếp xúc", "Tăng nồng độ chất phản ứng trong lửa", "Chuyển hóa chất cháy thành kim loại nặng"],
    correctAnswerIndex: 0,
    explanation: "Nước bay hơi hấp thụ lượng nhiệt lớn, làm hạ nhanh nhiệt độ của chất cháy xuống dưới nhiệt độ cháy, đồng thời hơi nước bao bọc ngăn bớt khí Oxygen tiếp xúc.",
    category: "LY_THUYET_THUCTE",
    difficulty: "easy"
  },
  {
    id: 41,
    text: "Công thức hóa học của muối ăn dùng hàng ngày để nêm nếm gia vị và bảo quản thức ăn trong mọi gia đình là gì?",
    options: ["NaCl", "KCl", "NaHCO₃", "CaSO₄"],
    correctAnswerIndex: 0,
    explanation: "Muối ăn có thành phần hóa học chính là Sodium chloride (NaCl), cấu trúc dạng mạng tinh thể ion rất bền.",
    category: "LY_THUYET_THUCTE",
    difficulty: "easy"
  },
  {
    id: 42,
    text: "Hiện tượng nào sau đây là minh chứng thực tế của phản ứng thu nhiệt?",
    options: [
      "Que diêm bùng cháy khi quẹt vào vỏ bao diêm",
      "Hòa tan phân urê vào nước làm nước lạnh buốt đi rõ rệt",
      "Đốt cồn lỏng để nướng mực khô trên đĩa sứ",
      "Sắt nóng đỏ cháy sáng khi đưa vào bình chứa khí chlorine"
    ],
    correctAnswerIndex: 1,
    explanation: "Hòa tan phân urê vào nước hấp thụ nhiệt lượng từ môi trường rất mạnh, khiến nhiệt độ của cốc nước hạ xuống đáng kể gây buốt lạnh tay.",
    category: "LY_THUYET_THUCTE",
    difficulty: "easy"
  }
];
