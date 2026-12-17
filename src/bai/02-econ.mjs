// Economics (8 module). Đề mẫu TỰ VIẾT.
export default [
  {
    id: "econ-1", ten: "The Firm and Market Structures", dang: [
      {
        k: "hhi", t: "HHI và concentration ratio", en: "Herfindahl–Hirschman index, N-firm concentration ratio",
        ct: "HHI = Σ thị phần²",
        de: "Bốn hãng lớn nhất có thị phần 35%, 22%, 18%, 12%.",
        b: [["Bình phương từng số rồi cộng", "0.35 x² + 0.22 x² + 0.18 x² + 0.12 x² =", ".2177"], ["Concentration ratio: cộng thẳng", "0.35 + 0.22 + 0.18 + 0.12 =", ".87"]],
        kq: "HHI = {1|3}, tỷ lệ tập trung 4 hãng = {2|%0}.",
        nho: "Đề có thể tính HHI bằng số nguyên (35² + 22² + …) ra {=2177|0}: cùng một chuyện, khác đơn vị. CẢ thị trường có n hãng chia đều thì HHI = 1 ÷ n.",
      },
      {
        k: "hoavon", t: "Sản lượng hoà vốn", en: "breakeven quantity",
        ct: "Q = FC ÷ (P − VC)",
        de: "Chi phí cố định 50,000, giá bán 20, chi phí biến đổi 12 mỗi sản phẩm.",
        b: [["FC ÷ (P − VC)", "50000 ÷ ( 20 - 12 ) =", "6250"]],
        kq: "{1|0} sản phẩm.",
        nho: "Có bảng riêng [[2nd]][[BRKEVN]] (FC, VC, P, PFT, Q) nhưng bấm tay nhanh hơn.",
      },
      {
        k: "dongcua", t: "Nên chạy tiếp hay đóng cửa?", en: "shutdown point, total variable cost",
        ct: "TR ≥ TVC thì chạy tiếp trong ngắn hạn",
        de: "Doanh thu 9.5 triệu, chi phí biến đổi 8.2 triệu, chi phí cố định 2 triệu.",
        b: [["Phần dư để bù chi phí cố định: TR − TVC", "9.5 - 8.2 =", "1.3"], ["Lời hay lỗ: trừ tiếp TFC", "- 2 =", "-.7"]],
        kq: "Lỗ {2|a1} triệu nhưng vẫn bù được {1|1} triệu chi phí cố định, nên ngắn hạn vẫn chạy.",
        nho: "TR thấp hơn TVC thì đóng cửa ngay, khi đó lỗ đúng bằng chi phí cố định. Dài hạn phải TR ≥ tổng chi phí mới ở lại.",
      },
    ],
  },
  {
    id: "econ-2", ten: "Understanding Business Cycles", dang: [
      {
        k: "diff", t: "Diffusion index", en: "diffusion index",
        ct: "(số tăng + ½ số đi ngang) ÷ tổng × 100",
        de: "10 thành phần: 5 tăng, 2 đi ngang, 3 giảm.",
        b: [["5 + nửa của 2", "2 ÷ 2 + 5 =", "6"], ["Chia 10, nhân 100", "÷ 10 × 100 =", "60"]],
        kq: "{2|0}: trên 50 là đa số thành phần đang tăng.", nho: "",
      },
    ],
  },
  {
    id: "econ-3", ten: "Fiscal Policy", dang: [
      {
        k: "mult", t: "Số nhân tài khoá", en: "fiscal multiplier, marginal propensity to consume",
        ct: "1 ÷ [1 − MPC × (1 − t)]",
        de: "MPC 90%, thuế suất ròng 20%, chính phủ chi thêm 60 tỷ.",
        b: [["MPC × (1 − t)", "0.9 × 0.8 =", ".72"], ["1 trừ đi, rồi nghịch đảo", "+/- + 1 = 1/x", "1/.28"], ["Nhân chi tiêu thêm", "× 60 =", "60/.28"]],
        kq: "Số nhân {2|2}; tổng cầu tăng {3|0} tỷ.",
        nho: "Mẹo «1 trừ số đang hiện»: bấm [[+|-]] rồi + 1. Tăng chi và tăng thuế bằng nhau (balanced budget) thì số nhân bằng 1.",
      },
    ],
  },
  {
    id: "econ-4", ten: "Monetary Policy", dang: [
      {
        k: "neutral", t: "Lãi suất trung lập", en: "neutral rate",
        ct: "Tăng trưởng THỰC xu hướng + mục tiêu lạm phát",
        de: "Tăng trưởng thực xu hướng 2.5%, mục tiêu lạm phát 2%.",
        b: [["Cộng lại", "2.5 + 2 =", "4.5"]],
        kq: "{1|1}%. Lãi suất chính sách thấp hơn mức này là nới lỏng, cao hơn là thắt chặt.", nho: "",
      },
    ],
  },
  { id: "econ-5", ten: "Introduction to Geopolitics", dang: [] },
  {
    id: "econ-6", ten: "International Trade", dang: [
      {
        k: "dwl", t: "Phần mất trắng do thuế nhập khẩu", en: "deadweight loss of a tariff",
        ct: "½ × thuế × (ΔQ cung + ΔQ cầu)",
        de: "Thuế 5 mỗi sản phẩm. Sản xuất trong nước từ 40 lên 60, tiêu dùng từ 150 xuống 130.",
        b: [["Tổng thay đổi lượng", "60 - 40 + 150 - 130 =", "40"], ["Nhân thuế, chia 2", "× 5 ÷ 2 =", "100"], ["Thu thuế: thuế × lượng còn nhập", "130 - 60 = × 5 =", "350"]],
        kq: "Mất trắng {2|0}; chính phủ thu {3|0}.", nho: "Hạn ngạch (quota): phần 350 này thành quota rent, ai hưởng thì tuỳ (nước ngoài, người có giấy phép, hoặc chính phủ nếu bán giấy phép).",
      },
    ],
  },
  {
    id: "econ-7", ten: "Capital Flows and the FX Market", dang: [
      {
        k: "real-chg", t: "Tỷ giá THỰC thay đổi bao nhiêu phần trăm", en: "change in the real exchange rate",
        ct: "(1 + ΔS)(1 + lạm phát nước ngoài) ÷ (1 + lạm phát trong nước) − 1",
        de: "Tỷ giá d/f tăng 5%, giá nước ngoài tăng 3%, giá trong nước tăng 6%.",
        b: [["Nhân, chia, trừ 1", "1.05 × 1.03 ÷ 1.06 - 1 =", "1.05*1.03/1.06-1"]],
        kq: "{1|%2}: hàng nước ngoài đắt lên tương đối.",
        nho: "Tỷ giá d/f là số tiền TRONG NƯỚC cho 1 đồng nước ngoài.",
      },
      {
        k: "real", t: "Mức tỷ giá thực", en: "real exchange rate, CPI",
        ct: "S(d/f) × CPI nước ngoài ÷ CPI trong nước",
        de: "Tỷ giá d/f 1.25, CPI nước ngoài 118, CPI trong nước 110.",
        b: [["Nhân CPI nước ngoài, chia CPI trong nước", "1.25 × 118 ÷ 110 =", "1.25*118/110"]],
        kq: "{1|4}.", nho: "",
      },
      {
        k: "pct", t: "Đồng nào tăng, đồng nào giảm, bao nhiêu %", en: "percentage change in the base / price currency",
        ct: "Đồng cơ sở: S₁ ÷ S₀ − 1 · Đồng yết giá: S₀ ÷ S₁ − 1",
        de: "USD/EUR từ 1.10 lên 1.21.",
        b: [["EUR (đồng cơ sở)", "1.21 ÷ 1.1 - 1 =", ".1"], ["USD (đồng yết giá)", "1.1 ÷ 1.21 - 1 =", "1.1/1.21-1"]],
        kq: "EUR tăng {1|%2}, USD giảm {2|a%2}.",
        nho: "Hai con số KHÔNG bằng nhau. Biết EUR tăng 10% thì USD đổi 1 ÷ 1.1 − 1. Trong đề CFA, USD/EUR là số USD cho 1 EUR.",
      },
      {
        k: "inv", t: "Đảo cách viết tỷ giá, có bid / offer", en: "invert a quote, bid and offer",
        ct: "Bid mới = 1 ÷ offer cũ · Offer mới = 1 ÷ bid cũ",
        de: "(a) 1 EUR = 1.25 USD. (b) CAD/USD bid 1.3480, offer 1.3500: đổi sang USD/CAD.",
        b: [["(a) Bấm 1/x", "1.25 1/x", ".8"], ["(b) Bid mới: đảo OFFER", "1.35 1/x", "1/1.35"], ["(b) Offer mới: đảo BID", "1.348 1/x", "1/1.348"]],
        kq: "(a) 1 USD = {1|4} EUR; (b) USD/CAD {2|4} / {3|4}.", nho: "Bid luôn thấp hơn offer: ra ngược là đã đảo nhầm cặp.",
      },
      {
        k: "bop", t: "Cán cân thương mại từ tiết kiệm và ngân sách", en: "trade balance, private saving, fiscal balance",
        ct: "X − M = (S − I) + (T − G)",
        de: "S = 20, I = 18, T = 12, G = 19 (tỷ).",
        b: [["Cộng hai khoảng chênh", "20 - 18 + 12 - 19 =", "-5"]],
        kq: "Thâm hụt {1|a0} tỷ.", nho: "",
      },
    ],
  },
  {
    id: "econ-8", ten: "Exchange Rate Calculations", dang: [
      {
        k: "cross", t: "Tỷ giá chéo", en: "cross-rate", hay: 1,
        ct: "A/B × B/C = A/C: đồng ở giữa triệt tiêu",
        de: "CAD/USD 1.35, USD/EUR 1.10, JPY/USD 148.",
        b: [["CAD/EUR = CAD/USD × USD/EUR", "1.35 × 1.1 =", "1.485"], ["JPY/CAD = JPY/USD ÷ CAD/USD", "148 ÷ 1.35 =", "148/1.35"]],
        kq: "CAD/EUR = {1|4}; JPY/CAD = {2|2}.",
        nho: "USD nằm chéo nhau thì nhân, cùng ở dưới hoặc cùng ở trên thì chia. Viết ra dạng phân số cho chắc rồi hãy bấm.",
      },
      {
        k: "points", t: "Tỷ giá kỳ hạn từ forward points", en: "forward rate, forward points", hay: 1,
        ct: "F = S + points ÷ 10,000 (JPY: ÷ 100)",
        de: "Spot 1.0850, points −32.5.",
        b: [["Points chia 10,000", "32.5 +/- ÷ 10000 =", "-.00325"], ["Cộng spot", "+ 1.085 =", "1.08175"]],
        kq: "{2|5}.", nho: "Cặp có JPY chỉ có 2 số lẻ nên chia 100. Bốn số lẻ của máy làm tròn mất số cuối: muốn thấy đủ, bấm [[2nd]][[FORMAT]] 5 [[ENTER]].",
      },
      {
        k: "points2", t: "Tìm forward points", en: "forward points quoted", hay: 1,
        ct: "(F − S) × 10,000",
        de: "Spot 1.2520, forward 1.2584.",
        b: [["Hiệu nhân 10,000", "1.2584 - 1.252 = × 10000 =", "64"]],
        kq: "{1|1} points.", nho: "",
      },
      {
        k: "prem", t: "Forward premium, discount theo %", en: "forward premium or discount", hay: 1,
        ct: "F ÷ S − 1",
        de: "Spot 1.2520, forward 1.2584.",
        b: [["F ÷ S, trừ 1", "1.2584 ÷ 1.252 - 1 =", "1.2584/1.252-1"]],
        kq: "Đồng cơ sở có premium {1|%2}.",
        nho: "Tính cho đồng CƠ SỞ (đồng ở dưới). Đề cho sẵn % thì F = S × (1 + %).",
      },
      {
        k: "cip", t: "Tỷ giá kỳ hạn từ lãi suất hai nước", en: "interest rate parity, no-arbitrage forward rate",
        ct: "F = S × (1 + r đồng trên × ngày/360) ÷ (1 + r đồng dưới × ngày/360)",
        de: "USD/EUR spot 1.1200. Lãi USD 4.5%, EUR 2.5%, 120 ngày.",
        b: [["Mẫu số: hệ số lãi EUR, cất M1", "0.025 × 120 ÷ 360 + 1 = STO 1", "1+.025/3"], ["Tử số: hệ số lãi USD", "0.045 × 120 ÷ 360 + 1 =", "1.015"], ["Nhân spot, chia M1", "× 1.12 ÷ RCL 1 =", "1.12*1.015/(1+.025/3)"], ["Ra forward points", "- 1.12 = × 10000 =", "(1.12*1.015/(1+.025/3)-1.12)*10000"]],
        kq: "F = {3|4}, tức {4|1} points.",
        nho: "Đồng nào viết TRÊN thì lãi suất của nó ở tử. Kỳ hạn đúng 1 năm thì bỏ phần ngày/360.",
      },
      {
        k: "cip2", t: "Suy ngược spot hoặc lãi suất", en: "implied spot rate, implied foreign interest rate",
        de: "F = 1.1200, S = 1.1000 (USD/EUR), lãi EUR 1 năm 3%. Lãi USD?",
        b: [["F ÷ S × (1 + lãi EUR), trừ 1", "1.12 ÷ 1.1 × 1.03 - 1 =", "1.12/1.1*1.03-1"]],
        kq: "Lãi USD {1|%2}.", nho: "Tìm spot: S = F × (1 + r dưới) ÷ (1 + r trên).",
      },
      {
        k: "arb", t: "Lời không rủi ro khi tỷ giá lệch", en: "triangular arbitrage, dealer quote",
        de: "CAD/USD 1.35, JPY/USD 148. Một đại lý báo JPY/CAD 110.",
        b: [["Tỷ giá chéo đúng", "148 ÷ 1.35 =", "148/1.35"], ["Đại lý báo hơn bao nhiêu", "+/- + 110 =", "110-148/1.35"]],
        kq: "Bán CAD cho đại lý, lời {2|2} JPY mỗi CAD.", nho: "Mua ở chỗ rẻ, bán ở chỗ đắt: đại lý trả nhiều JPY hơn cho 1 CAD thì bán CAD cho họ. Nhân số tiền giao dịch ra tổng lời.",
      },
      {
        k: "cia", t: "Arbitrage lãi suất có bảo hiểm tỷ giá", en: "covered interest rate arbitrage, hedged return",
        ct: "Lợi nhuận bảo hiểm = F ÷ S × (1 + lãi đồng dưới) − 1",
        de: "USD/EUR spot 1.1000, kỳ hạn 1 năm 1.1150. Lãi USD 5%, EUR 3%.",
        b: [["Gửi EUR, bán kỳ hạn lấy USD: lời bao nhiêu", "1.115 ÷ 1.1 × 1.03 - 1 =", "1.115/1.1*1.03-1"], ["So với gửi USD thẳng", "+/- + 0.05 =", ".05-(1.115/1.1*1.03-1)"]],
        kq: "Gửi EUR chỉ được {1|%2}, gửi USD được 5%: vay EUR, gửi USD, lời {2|%2}.", nho: "Hai con số bằng nhau thì không có arbitrage: kỳ hạn đang đúng giá.",
      },
    ],
  },
];
