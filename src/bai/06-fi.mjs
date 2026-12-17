// Fixed Income (19 module). Đề mẫu TỰ VIẾT.
export default [
  {
    id: "fixed-1", ten: "Fixed-Income Instrument Features", dang: [
      {
        k: "cpn", t: "Tiền coupon mỗi kỳ, kể cả lãi thả nổi", en: "coupon payment, market reference rate plus spread",
        de: "(a) Mệnh giá 1,000, coupon 5%, trả nửa năm. (b) FRN trả theo quý: MRR 3.2% + 150 bps, mệnh giá 1 triệu.",
        b: [["(a) 1,000 × 5% ÷ 2", "1000 × 0.05 ÷ 2 =", "25"], ["(b) (3.2% + 1.5%) ÷ 4 × 1 triệu", "0.032 + 0.015 = ÷ 4 × 1000000 =", "11750"]], kq: "(a) {1|2}; (b) {2|0}.", nho: "100 bps = 1%, tức 0.01.",
      },
      {
        k: "cy", t: "Current yield", en: "current yield",
        ct: "coupon một năm ÷ giá",
        de: "Coupon 4.5%, giá 96 trên 100 mệnh giá.",
        b: [["4.5 ÷ 96", "4.5 ÷ 96 =", "4.5/96"]], kq: "{1|%2}.", nho: "Luôn lấy coupon CẢ NĂM, dù trả nửa năm một lần.",
      },
    ],
  },
  {
    id: "fixed-2", ten: "Fixed-Income Cash Flows and Types", dang: [
      {
        k: "amort", t: "Trái phiếu trả góp đều (fully amortizing)", en: "fully amortizing bond, level payment",
        de: "Gốc 1,000, lãi 6%/năm, trả nửa năm, 5 năm.",
        b: [["Xoá TVM", "QUIT CLR_TVM"], ["10 kỳ, lãi 3 mỗi kỳ", "10 N 3 I/Y"], ["Gốc nhận về", "1000 PV"], ["Trả đều mỗi kỳ", "CPT PMT", "-1000*.03/(1-1.03**-10)"]], kq: "{4|a2} mỗi kỳ.", nho: "Kỳ đầu: lãi = 1,000 × 3% = 30, phần còn lại là gốc. Các kỳ sau xem bảng AMORT.",
      },
      {
        k: "balloon", t: "Trả góp một phần, cuối kỳ trả một khoản lớn", en: "partially amortizing bond, balloon payment",
        de: "Gốc 1,000, lãi 6%/năm, trả nửa năm, 5 năm, khoản cuối (balloon) 300.",
        b: [["Xoá TVM", "QUIT CLR_TVM"], ["10 kỳ, lãi 3, nhận gốc 1,000", "10 N 3 I/Y 1000 PV"], ["Khoản cuối phải trả: số ÂM", "300 +/- FV"], ["Trả đều mỗi kỳ", "CPT PMT", "-(1000-300/1.03**10)*.03/(1-1.03**-10)"]], kq: "{4|a2} mỗi kỳ; kỳ cuối trả thêm 300, tổng {=(1000-300/1.03**10)*.03/(1-1.03**-10)+300|2}.", nho: "",
      },
      { lk: "thao-tac/amort" },
      {
        k: "ilb", t: "Trái phiếu chống lạm phát", en: "inflation-linked bond, TIPS, adjusted principal",
        de: "Mệnh giá 1,000, coupon 2% trả nửa năm, CPI nửa năm tăng 1.5%.",
        b: [["Gốc sau điều chỉnh", "1000 × 1.015 =", "1015"], ["Coupon kỳ này: × 2% ÷ 2", "× 0.02 ÷ 2 =", "10.15"]], kq: "Gốc {1|2}, coupon {2|2}.", nho: "Cho chỉ số CPI thì gốc × CPI mới ÷ CPI cũ.",
      },
      {
        k: "conv", t: "Trái phiếu chuyển đổi", en: "conversion price, conversion ratio, conversion value",
        ct: "Conversion ratio = mệnh giá ÷ giá chuyển đổi",
        de: "Mệnh giá 1,000, giá chuyển đổi 40, giá cổ phiếu 37.",
        b: [["Số cổ đổi được", "1000 ÷ 40 =", "25"], ["Conversion value", "× 37 =", "925"]], kq: "{1|0} cổ, trị giá {2|0}.", nho: "Giá cổ phiếu bằng giá chuyển đổi thì conversion value bằng đúng mệnh giá.",
      },
      {
        k: "oid", t: "Original issue discount", en: "original issue discount (OID)",
        de: "Phát hành 50 triệu mệnh giá ở giá 96.4.",
        b: [["50 × (100 − 96.4) ÷ 100", "100 - 96.4 = ÷ 100 × 50 =", "1.8"]], kq: "{1|2} triệu.", nho: "",
      },
      { lk: "fixed-6/zero" },
    ],
  },
  { id: "fixed-3", ten: "Fixed-Income Issuance and Trading", dang: [] },
  {
    id: "fixed-4", ten: "Fixed-Income Markets for Corporate Issuers", dang: [
      {
        k: "repo", t: "Repo: tiền vay, lãi, haircut", en: "repurchase agreement, initial margin, haircut, repo rate",
        ct: "Tiền vay = giá trị tài sản ÷ initial margin · Lãi = tiền vay × lãi suất × ngày/360",
        de: "Trái phiếu trị giá 10.3 triệu, initial margin 103%, repo rate 4%, 45 ngày.",
        b: [["Tiền vay được (triệu), cất M1", "10.3 ÷ 1.03 = STO 1", "10"], ["Tiền lãi (triệu)", "× 0.04 × 45 ÷ 360 =", ".05"], ["Haircut = 1 − tiền vay ÷ tài sản", "RCL 1 ÷ 10.3 = +/- + 1 =", "1-10/10.3"]], kq: "Vay {1|2} triệu, lãi {2|3} triệu (mua lại ở {=10.05|2} triệu), haircut {3|%2}.", nho: "Giá mua lại (repurchase price) = tiền vay + lãi. Initial margin 103% KHÔNG phải haircut 3%: haircut = 1 − 1 ÷ 1.03.",
      },
      {
        k: "vm", t: "Variation margin", en: "variation margin",
        ct: "Initial margin × (tiền vay + lãi repo đã dồn tới hôm nay) − giá tài sản hôm nay",
        de: "Initial margin 103%. Tới hôm nay tiền vay cộng lãi dồn là 10.02 triệu; tài sản đảm bảo còn 10.1 triệu.",
        b: [["1.03 × 10.02 − 10.1", "1.03 × 10.02 - 10.1 =", ".2206"]], kq: "Bên vay nộp thêm {1|4} triệu.", nho: "Ra số ÂM là tài sản đang dư: bên vay được rút bớt.",
      },
      { lk: "fixed-8/dr" },
    ],
  },
  { id: "fixed-5", ten: "Fixed-Income Markets for Government Issuers", dang: [] },
  {
    id: "fixed-6", ten: "Fixed-Income Bond Valuation: Prices and Yields", dang: [
      {
        k: "semi", t: "Giá trái phiếu trả coupon nửa năm", en: "price given yield-to-maturity, semiannual coupon", hay: 1,
        ct: "N × 2 · YTM ÷ 2 · coupon ÷ 2",
        de: "Mệnh giá 1,000, coupon 7%, trả nửa năm, còn 6 năm, YTM 8%.",
        b: [["Xoá TVM", "QUIT CLR_TVM"], ["6 năm = 12 kỳ", "12 N"], ["Lãi mỗi kỳ 8 ÷ 2", "4 I/Y"], ["Coupon mỗi kỳ 70 ÷ 2", "35 PMT"], ["Mệnh giá", "1000 FV"], ["Tính giá", "CPT PV", "-pvb(35,1000,.04,12)"]],
        kq: "Giá {6|a2}, tức {=pvb(35,1000,.04,12)/10|2} trên 100 mệnh giá.",
        nho: "Coupon thấp hơn YTM: giá dưới mệnh giá. Cao hơn: trên mệnh giá. Dùng câu này kiểm kết quả trước khi chọn đáp án. Trả theo quý thì nhân 4, chia 4, chia 4.",
      },
      {
        k: "nam", t: "Giá trái phiếu trả coupon hằng năm", en: "price of an annual-pay bond", hay: 1,
        de: "Coupon 5%, còn 4 năm, YTM 4%, trên 100 mệnh giá.",
        b: [["Xoá TVM", "QUIT CLR_TVM"], ["Nhập bốn số", "4 N 4 I/Y 5 PMT 100 FV"], ["Tính giá", "CPT PV", "-pvb(5,100,.04,4)"]], kq: "{3|a2}.", nho: "Đề ghi «issued 4 years ago, 20-year» thì N là số năm CÒN LẠI: 16.",
      },
      {
        k: "zero", t: "Giá zero-coupon, quy ước nửa năm", en: "zero-coupon bond price, semiannual bond basis", hay: 1,
        de: "Mệnh giá 1,000, còn 5 năm, YTM 6% (quy ước nửa năm).",
        b: [["Xoá TVM", "QUIT CLR_TVM"], ["10 kỳ, mỗi kỳ 3", "10 N 3 I/Y 1000 FV"], ["Tính giá", "CPT PV", "-1000/1.03**10"]], kq: "{3|a2}.", nho: "Không có coupon vẫn phải chia đôi lãi suất và nhân đôi số kỳ, trừ khi đề nói ghép lãi hằng năm.",
      },
      {
        k: "ytm", t: "YTM từ giá", en: "yield-to-maturity, given price", hay: 1,
        de: "Giá 942, mệnh giá 1,000, coupon 6% trả nửa năm, còn 8 năm.",
        b: [["Xoá TVM", "QUIT CLR_TVM"], ["16 kỳ", "16 N"], ["Trả 942 (số âm)", "942 +/- PV"], ["Coupon và mệnh giá", "30 PMT 1000 FV"], ["Lợi suất MỘT KỲ", "CPT I/Y", "ytm(942,30,1000,16)*100"], ["Nhân 2 ra YTM năm", "× 2 =", "ytm(942,30,1000,16)*200"]],
        kq: "YTM = {6|2}%.", nho: "Lỗi hay gặp: lấy con số ở bước 5 mà quên nhân 2. Error 5: quên dấu âm ở PV.",
      },
      {
        k: "doi-gia", t: "Lợi suất đổi thì giá đổi bao nhiêu", en: "price change when yield changes by … bps", hay: 1,
        de: "Coupon 5% trả hằng năm, còn 10 năm, YTM từ 5% lên 5.5%.",
        b: [["Xoá TVM, nhập ba số không đổi", "QUIT CLR_TVM 10 N 5 PMT 100 FV"], ["Giá ở 5%, cất M1", "5 I/Y CPT PV STO 1", "-100"], ["Chỉ sửa I/Y, tính lại", "5.5 I/Y CPT PV", "-pvb(5,100,.055,10)"], ["Giá mới ÷ giá cũ, trừ 1", "÷ RCL 1 - 1 =", "pvb(5,100,.055,10)/100-1"]],
        kq: "Giá giảm {4|a%2}.", nho: "TVM giữ các số cũ: chỉ cần gõ lại ô thay đổi. Coupon bằng YTM thì giá luôn bằng mệnh giá.",
      },
      {
        k: "tuong-lai", t: "Giá sau vài năm nữa", en: "price at horizon, constant-yield price trajectory, pull to par", hay: 1,
        de: "Trái phiếu 10 năm, coupon 8% hằng năm, YTM 6%. Hai năm nữa giá bao nhiêu nếu YTM vẫn 6%?",
        b: [["Xoá TVM", "QUIT CLR_TVM"], ["Còn 8 năm", "8 N 6 I/Y 8 PMT 100 FV"], ["Giá sau 2 năm", "CPT PV", "-pvb(8,100,.06,8)"], ["Giá hôm nay: chỉ sửa N", "10 N CPT PV", "-pvb(8,100,.06,10)"]], kq: "Từ {4|a2} xuống {3|a2}: trái phiếu trên mệnh giá trôi dần về 100.", nho: "Chỉ đổi N, mọi thứ khác giữ nguyên.",
      },
      {
        k: "giua-ky", t: "Giá giữa hai kỳ coupon: full, flat, lãi dồn", en: "full price, flat price, accrued interest, between coupon dates", hay: 1,
        ct: "Full = PV đầu kỳ × (1 + r)^(t/T) · AI = t/T × coupon kỳ · Flat = full − AI",
        de: "Coupon 6% trả nửa năm, YTM 5%, còn 8 kỳ tính từ lần trả coupon gần nhất. Đã qua 60 trong 180 ngày.",
        b: [["Xoá TVM", "QUIT CLR_TVM"], ["Giá tại lần trả coupon gần nhất", "8 N 2.5 I/Y 3 PMT 100 FV CPT PV", "-pvb(3,100,.025,8)"], ["Đổi dấu, nhân 1.025 mũ 60/180: FULL, cất M1", "+/- × ( 1.025 y^x ( 60 ÷ 180 ) ) = STO 1", "pvb(3,100,.025,8)*1.025**(1/3)"], ["Lãi dồn", "60 ÷ 180 × 3 =", "1"], ["FLAT = full − lãi dồn", "+/- + RCL 1 =", "pvb(3,100,.025,8)*1.025**(1/3)-1"]],
        kq: "Full {3|2}, lãi dồn {4|2}, flat {5|2}.", nho: "Giá niêm yết (quoted, clean) là FLAT; tiền phải trả (dirty, invoice) là FULL. Có ngày tháng cụ thể thì dùng bảng BOND.",
      },
      {
        k: "matrix", t: "Matrix pricing: nội suy lợi suất", en: "matrix pricing, interpolation",
        ct: "y = y₁ + (n − n₁) ÷ (n₂ − n₁) × (y₂ − y₁)",
        de: "Trái phiếu tương tự: 3 năm lợi suất 4.1%, 7 năm 4.9%. Cần lợi suất 5 năm, rồi định giá coupon 4% hằng năm.",
        b: [["Nội suy", "4.9 - 4.1 = × ( 5 - 3 ) ÷ ( 7 - 3 ) + 4.1 = STO 1", "4.5"], ["Xoá TVM", "QUIT CLR_TVM"], ["Đưa lợi suất vào I/Y", "RCL 1 I/Y 5 N 4 PMT 100 FV"], ["Tính giá", "CPT PV", "-pvb(4,100,.045,5)"]], kq: "Lợi suất {1|2}%, giá {4|a2}.", nho: "Nhiều trái phiếu cùng kỳ hạn thì lấy trung bình lợi suất của chúng trước. Ô nhớ không mất khi xoá TVM.",
      },
    ],
  },
  {
    id: "fixed-7", ten: "Yield and Yield Spread Measures for Fixed-Rate Bonds", dang: [
      { lk: "fixed-6/ytm" },
      {
        k: "ytc", t: "Yield-to-call và yield-to-worst", en: "yield-to-call, yield-to-first-call, yield-to-worst", hay: 1,
        de: "Giá 104, coupon 6% trả nửa năm, còn 10 năm, gọi lại sau 4 năm ở giá 102.",
        b: [["Xoá TVM", "QUIT CLR_TVM"], ["Giá và coupon", "104 +/- PV 3 PMT"], ["Đến ngày gọi: 8 kỳ, nhận 102", "8 N 102 FV"], ["YTC", "CPT I/Y × 2 =", "ytm(104,3,102,8)*200"], ["Đến đáo hạn: 20 kỳ, nhận 100", "20 N 100 FV"], ["YTM", "CPT I/Y × 2 =", "ytm(104,3,100,20)*200"]],
        kq: "YTC {4|2}%, YTM {6|2}%. Yield-to-worst là số NHỎ NHẤT.", nho: "FV là giá GỌI LẠI, không phải 100. PV và PMT giữ nguyên nên không phải gõ lại.",
      },
      {
        k: "ear", t: "Lãi suất thực một năm (EAR)", en: "effective annual rate", hay: 1,
        ct: "(1 + APR ÷ m)^m − 1",
        de: "YTM 6.4% theo quy ước nửa năm.",
        b: [["(1 + 0.064 ÷ 2) bình phương, trừ 1", "0.064 ÷ 2 + 1 = x² - 1 =", "1.032**2-1"]], kq: "{1|%2}.", nho: "Quý thì ÷ 4 rồi [[y^x]] 4. Ghép liên tục thì e^r − 1. Tìm ngược APR: dùng bảng ICONV.",
      },
      {
        k: "doi-ky", t: "Đổi lợi suất giữa các quy ước ghép lãi", en: "periodicity conversion, semiannual bond basis", hay: 1,
        ct: "(1 + APR_m ÷ m)^m = (1 + APR_n ÷ n)^n",
        de: "YTM 4.8% theo quý. Đổi sang quy ước nửa năm.",
        b: [["Lãi một quý, cộng 1", "0.048 ÷ 4 + 1 =", "1.012"], ["Mũ (4 ÷ 2): một nửa năm có 2 quý", "y^x ( 4 ÷ 2 ) =", "1.012**2"], ["Trừ 1, nhân 2", "- 1 = × 2 =", "(1.012**2-1)*2"]],
        kq: "{3|%3}.", nho: "Số mũ là m ÷ n (từ ÷ đến). Từ hằng năm sang nửa năm: mũ 1 ÷ 2. Chỉ so sánh hai trái phiếu khi đã cùng quy ước.",
      },
      {
        k: "gey", t: "Đổi lợi suất 30/360 sang actual/actual", en: "government equivalent yield, 30/360 to actual/actual",
        ct: "Yield × 365 ÷ 360",
        de: "Trái phiếu công ty YTM 5.4% theo 30/360, so với trái phiếu chính phủ theo actual/actual.",
        b: [["5.4 × 365 ÷ 360", "5.4 × 365 ÷ 360 =", "5.4*365/360"]], kq: "{1|3}%.", nho: "Đưa về cùng quy ước ngày trước khi tính spread.",
      },
      {
        k: "zero-y", t: "Lợi suất zero-coupon", en: "yield of a zero-coupon bond, periodicity",
        de: "Giá 84, còn 4 năm, quy ước nửa năm.",
        b: [["Xoá TVM", "QUIT CLR_TVM"], ["8 kỳ, trả 84, nhận 100", "8 N 84 +/- PV 100 FV"], ["Lợi suất kỳ × 2", "CPT I/Y × 2 =", "((100/84)**(1/8)-1)*200"]], kq: "{3|2}%.", nho: "",
      },
      {
        k: "cy", t: "Current yield, simple yield", en: "current yield, simple yield, flat price", hay: 1,
        ct: "Simple = [coupon + (100 − giá) ÷ số năm] ÷ giá",
        de: "Coupon 5%, giá sạch 92, còn 8 năm.",
        b: [["Current yield", "5 ÷ 92 =", "5/92"], ["Simple yield", "100 - 92 = ÷ 8 + 5 = ÷ 92 =", "6/92"]], kq: "{1|%2} và {2|%2}.", nho: "Đề chưa cho giá thì tính giá bằng TVM trước.",
      },
      {
        k: "g", t: "G-spread và I-spread", en: "G-spread, I-spread, interpolated government yield, swap rate",
        ct: "YTM − lợi suất chính phủ nội suy (G) · YTM − swap rate (I)",
        de: "YTM 5.2%, còn 7 năm. Chính phủ 5 năm 3.4%, 10 năm 3.9%. Swap 7 năm 3.75%.",
        b: [["Lợi suất chính phủ 7 năm", "3.9 - 3.4 = × ( 7 - 5 ) ÷ ( 10 - 5 ) + 3.4 =", "3.6"], ["G-spread (bps)", "+/- + 5.2 = × 100 =", "160"], ["I-spread (bps)", "5.2 - 3.75 = × 100 =", "145"]], kq: "G-spread {2|0} bps, I-spread {3|0} bps.", nho: "Có chính phủ đúng kỳ hạn thì trừ thẳng, không cần nội suy.",
      },
      {
        k: "z", t: "Giá với Z-spread; OAS", en: "Z-spread, zero-volatility spread, option-adjusted spread",
        ct: "Mỗi dòng tiền chiết khấu ở spot + Z · OAS = Z-spread − giá trị quyền chọn",
        de: "Coupon 5% hằng năm, 2 năm. Spot 3% và 3.6%, Z-spread 100 bps.",
        b: [["Năm 1 ở 4%, cất M1", "5 ÷ 1.04 = STO 1", "5/1.04"], ["Năm 2 ở 4.6%", "105 ÷ 1.046 x² =", "105/1.046**2"], ["Cộng M1", "+ RCL 1 =", "5/1.04+105/1.046**2"]], kq: "{3|2}.", nho: "Trái phiếu callable: OAS nhỏ hơn Z-spread. Z 180 bps, quyền gọi trị giá 45 bps thì OAS = 135. Hỏi ngược Z-spread từ giá: máy không giải thẳng được, thử từng đáp án vào bài này.",
      },
    ],
  },
  {
    id: "fixed-8", ten: "Yield and Yield Spread Measures for Floating-Rate Instruments", dang: [
      {
        k: "frn", t: "Giá FRN khi discount margin khác quoted margin", en: "floating-rate note, quoted margin, discount margin",
        ct: "PMT = (MRR + QM) ÷ m · I/Y = (MRR + DM) ÷ m",
        de: "MRR 3%, QM 80 bps, DM 120 bps, trả nửa năm, còn 2 năm.",
        b: [["Xoá TVM", "QUIT CLR_TVM"], ["4 kỳ", "4 N"], ["Coupon: (3 + 0.8) ÷ 2", "3 + 0.8 = ÷ 2 = PMT"], ["Chiết khấu: (3 + 1.2) ÷ 2", "3 + 1.2 = ÷ 2 = I/Y"], ["Mệnh giá, tính giá", "100 FV CPT PV", "-pvb(1.9,100,.021,4)"]], kq: "{5|a2}: DM cao hơn QM nên dưới mệnh giá.", nho: "DM = QM thì giá đúng 100.",
      },
      {
        k: "dm", t: "Tìm discount margin từ giá", en: "solve for the discount margin",
        de: "Giá 99.2, MRR 3%, QM 60 bps, trả theo quý, còn 3 năm.",
        b: [["Xoá TVM", "QUIT CLR_TVM"], ["12 kỳ, trả 99.2", "12 N 99.2 +/- PV"], ["Coupon: 3.6 ÷ 4", "3.6 ÷ 4 = PMT 100 FV"], ["Lãi một kỳ × 4", "CPT I/Y × 4 =", "ytm(99.2,.9,100,12)*400"], ["Trừ MRR, ra bps", "- 3 = × 100 =", "(ytm(99.2,.9,100,12)*400-3)*100"]], kq: "DM = {5|0} bps.", nho: "",
      },
      {
        k: "dr", t: "T-bill, commercial paper theo discount rate", en: "discount rate basis, T-bill price, commercial paper",
        ct: "PV = FV × (1 − ngày/360 × DR) · DR = 360/ngày × (FV − PV) ÷ FV",
        de: "180 ngày, discount rate 4%, mệnh giá 100.",
        b: [["Phần chiết khấu", "180 ÷ 360 × 0.04 =", ".02"], ["Giá = 100 × (1 − số đó)", "+/- + 1 = × 100 =", "98"], ["Ngược lại, từ giá ra DR", "100 - 98 = ÷ 100 × 360 ÷ 180 =", ".04"]], kq: "Giá {2|2}; kiểm lại DR {3|%2}.", nho: "Discount rate chia cho MỆNH GIÁ, nên luôn thấp hơn lợi suất thật. Thường là năm 360 ngày; đề ghi 365 hoặc 366 thì thay số đó.",
      },
      {
        k: "aor", t: "Add-on rate, bond equivalent yield, chứng chỉ tiền gửi", en: "add-on rate, bond equivalent yield (BEY), certificate of deposit",
        ct: "AOR = năm/ngày × (FV − PV) ÷ PV · PV = FV ÷ (1 + ngày/năm × AOR) · BEY là AOR với năm 365",
        de: "(a) Giá 98, nhận 100 sau 180 ngày. (b) CD add-on rate 4%, năm 365, sau 90 ngày nhận 1,000,000.",
        b: [["(a) (100 − 98) ÷ 98", "100 - 98 = ÷ 98 =", "2/98"], ["(a) × 365 ÷ 180", "× 365 ÷ 180 =", "2/98*365/180"], ["(b) 1 + 90/365 × 4%, cất M1", "90 ÷ 365 × 0.04 + 1 = STO 1", "1+.04*90/365"], ["(b) Số tiền gửi hôm nay", "1000000 ÷ RCL 1 =", "1000000/(1+.04*90/365)"]], kq: "(a) BEY = {2|%2}; (b) gửi {4|0}.", nho: "AOR chia cho tiền BỎ RA, discount rate chia cho MỆNH GIÁ. So sánh công cụ tiền tệ thì đưa hết về BEY.",
      },
      {
        k: "dr-bey", t: "Từ discount rate ra bond equivalent yield", en: "convert a discount rate to a bond equivalent yield",
        de: "Commercial paper 120 ngày, discount rate 3% (năm 360).",
        b: [["Giá trên 1 đồng mệnh giá, cất M1", "120 ÷ 360 × 0.03 = +/- + 1 = STO 1", ".99"], ["(1 − giá) ÷ giá", "1 - RCL 1 = ÷ RCL 1 =", ".01/.99"], ["× 365 ÷ 120", "× 365 ÷ 120 =", ".01/.99*365/120"]], kq: "BEY = {3|%3}, cao hơn 3%.", nho: "Hai lý do cao hơn: chia cho giá thay vì mệnh giá, và năm 365 thay vì 360.",
      },
      {
        k: "bey-semi", t: "Đổi BEY sang quy ước nửa năm", en: "convert to a semiannual bond basis",
        de: "BEY 4%, 91 ngày.",
        b: [["Lãi một kỳ, cộng 1", "0.04 × 91 ÷ 365 + 1 =", "1+.04*91/365"], ["Mũ (365 ÷ 91 ÷ 2)", "y^x ( 365 ÷ 91 ÷ 2 ) =", "(1+.04*91/365)**(365/182)"], ["Trừ 1, nhân 2", "- 1 = × 2 =", "2*((1+.04*91/365)**(365/182)-1)"]], kq: "{3|%3}.", nho: "",
      },
    ],
  },
  {
    id: "fixed-9", ten: "The Term Structure of Interest Rates: Spot, Par, and Forward Curves", dang: [
      {
        k: "spot", t: "Giá trái phiếu từ spot rate", en: "price using spot rates, no-arbitrage price", hay: 1,
        ct: "Σ CF_t ÷ (1 + z_t)^t",
        de: "Coupon 5% hằng năm, 3 năm. Spot 3%, 3.5%, 4%.",
        b: [["Năm 1", "5 ÷ 1.03 = STO 1", "5/1.03"], ["Năm 2, cộng dồn vào M1", "5 ÷ 1.035 x² = STO + 1", "5/1.035**2"], ["Năm 3 gồm cả gốc", "105 ÷ ( 1.04 y^x 3 ) =", "105/1.04**3"], ["Cộng M1", "+ RCL 1 =", "5/1.03+5/1.035**2+105/1.04**3"]], kq: "{4|2}.", nho: "[[STO]] [[+]] 1 là cộng thêm vào ô nhớ 1. Giá thị trường cao hơn số này: bán trái phiếu, mua từng dòng tiền.",
      },
      {
        k: "par", t: "Par rate", en: "par rate, par curve",
        ct: "PMT = 100 × (1 − DF_N) ÷ Σ DF",
        de: "Spot 1, 2, 3 năm: 3%, 3.5%, 4%.",
        b: [["DF năm 1", "1.03 1/x STO 1", "1/1.03"], ["DF năm 2, cộng vào M1", "1.035 x² 1/x STO + 1", "1/1.035**2"], ["DF năm 3, cất M2 và cộng vào M1", "1.04 y^x 3 = 1/x STO 2 STO + 1", "1/1.04**3"], ["100 × (1 − DF₃) ÷ tổng DF", "1 - RCL 2 = × 100 ÷ RCL 1 =", "100*(1-1/1.04**3)/(1/1.03+1/1.035**2+1/1.04**3)"]], kq: "Par rate 3 năm = {4|3}%.", nho: "Trái phiếu có coupon đúng bằng par rate thì giá bằng 100.",
      },
      {
        k: "ifr", t: "Forward rate một kỳ từ spot rate", en: "implied forward rate, 1y1y, 2y1y", hay: 1,
        ct: "(1 + z_B)^B ÷ (1 + z_A)^A − 1",
        de: "Spot 2 năm 3.5%, 3 năm 4%. Tìm 2y1y.",
        b: [["1.04 mũ 3", "1.04 y^x 3 =", "1.04**3"], ["Chia 1.035 bình phương, trừ 1", "÷ 1.035 x² - 1 =", "1.04**3/1.035**2-1"]], kq: "2y1y = {2|%2}.", nho: "2y1y: bắt đầu sau 2 năm, kéo dài 1 năm. Nhẩm nhanh: 3 × 4 − 2 × 3.5 = 5.",
      },
      {
        k: "ifr-n", t: "Forward rate nhiều năm", en: "implied forward rate, 2y2y, 3y2y", hay: 1,
        ct: "[(1 + z_B)^B ÷ (1 + z_A)^A]^(1/(B − A)) − 1",
        de: "Spot 2 năm 3.5%, 5 năm 4.4%. Tìm 2y3y.",
        b: [["1.044 mũ 5 chia 1.035 bình phương", "1.044 y^x 5 ÷ 1.035 x² =", "1.044**5/1.035**2"], ["Căn bậc 3 (kéo dài 3 năm), trừ 1", "y^x 3 1/x - 1 =", "(1.044**5/1.035**2)**(1/3)-1"]], kq: "2y3y = {2|%2} một năm.", nho: "Số sau chữ y là ĐỘ DÀI, cũng là bậc của căn.",
      },
      {
        k: "fwd-spot", t: "Spot rate từ các forward rate", en: "spot rate from forward rates",
        ct: "[(1 + f₀)(1 + f₁)(1 + f₂)]^(1/3) − 1",
        de: "0y1y 3%, 1y1y 4%, 2y1y 5%.",
        b: [["Nhân ba hệ số", "1.03 × 1.04 × 1.05 =", "1.03*1.04*1.05"], ["Căn bậc 3, trừ 1", "y^x 3 1/x - 1 =", "(1.03*1.04*1.05)**(1/3)-1"]], kq: "Spot 3 năm {2|%2}.", nho: "",
      },
      {
        k: "fwd-price", t: "Giá trái phiếu từ forward rate", en: "price using forward rates",
        de: "Coupon 4% hằng năm, 3 năm. Forward 3%, 4%, 5%.",
        b: [["Hệ số năm 1, PV cất M1", "4 ÷ 1.03 = STO 1", "4/1.03"], ["Năm 2: chia tiếp 1.04, cộng M1", "÷ 1.04 = STO + 1", "4/1.03/1.04"], ["Năm 3 gồm cả gốc: chia đủ ba forward", "104 ÷ 1.03 ÷ 1.04 ÷ 1.05 =", "104/1.03/1.04/1.05"], ["Cộng M1", "+ RCL 1 =", "4/1.03+4/1.03/1.04+104/1.03/1.04/1.05"]], kq: "{4|2}.", nho: "Mỗi năm chia thêm một forward rate, không dùng luỹ thừa như spot rate.",
      },
      {
        k: "semi", t: "Spot, forward theo quy ước nửa năm", en: "6-month forward rate, semiannual bond basis",
        de: "Spot 6 tháng 3%, spot 1 năm 3.6% (quy ước nửa năm). Lãi 6 tháng, sau 6 tháng nữa?",
        b: [["1.018 bình phương ÷ 1.015, trừ 1", "1.018 x² ÷ 1.015 - 1 =", "1.018**2/1.015-1"], ["Nhân 2 ra lãi năm", "× 2 =", "(1.018**2/1.015-1)*2"]], kq: "{2|%2}.", nho: "Chia đôi lãi suất trước, nhân đôi ở cuối.",
      },
    ],
  },
  {
    id: "fixed-10", ten: "Interest Rate Risk and Return", dang: [
      {
        k: "horizon", t: "Lợi nhuận khi giữ một thời gian rồi bán", en: "horizon yield, holding period, reinvested coupons",
        ct: "[(FV coupon + giá bán) ÷ giá mua]^(1/T) − 1",
        de: "Mua 100, coupon 6% hằng năm, 10 năm, YTM 6%. Lãi suất tăng ngay lên 7%, giữ 4 năm rồi bán.",
        b: [["FV các coupon tái đầu tư ở 7%, cất M1", "QUIT CLR_TVM 4 N 7 I/Y 6 +/- PMT CPT FV STO 1", "6*(1.07**4-1)/.07"], ["Giá bán: còn 6 năm, YTM 7%", "QUIT CLR_TVM 6 N 7 I/Y 6 PMT 100 FV CPT PV", "-pvb(6,100,.07,6)"], ["Đổi dấu, cộng coupon", "+/- + RCL 1 =", "pvb(6,100,.07,6)+6*(1.07**4-1)/.07"], ["÷ 100, mũ 1/4, trừ 1", "÷ 100 = y^x 4 1/x - 1 =", "((pvb(6,100,.07,6)+6*(1.07**4-1)/.07)/100)**.25-1"]],
        kq: "{4|%2} một năm, thấp hơn 6% vì thời gian giữ ngắn hơn Macaulay duration.", nho: "Trả nửa năm thì mọi thứ tính theo kỳ, cuối cùng nhân 2.",
      },
      {
        k: "reinv", t: "Tiền có được từ tái đầu tư coupon", en: "reinvestment income, interest on interest",
        de: "Coupon 40 mỗi năm, tái đầu tư 5%, 6 năm.",
        b: [["FV của coupon", "QUIT CLR_TVM 6 N 5 I/Y 40 +/- PMT CPT FV", "40*(1.05**6-1)/.05"], ["Trừ 6 × 40 coupon gốc", "- 240 =", "40*(1.05**6-1)/.05-240"]], kq: "Tổng {1|2}, trong đó lãi trên lãi {2|2}.", nho: "",
      },
      {
        k: "mac", t: "Macaulay duration từ dòng tiền", en: "Macaulay duration, weighted average time", hay: 1,
        ct: "Σ t × PV(CF_t) ÷ Σ PV(CF_t)",
        de: "Coupon 5% hằng năm, 3 năm, YTM 4%.",
        b: [["PV năm 1, cất M1", "5 ÷ 1.04 = STO 1", "5/1.04"], ["PV năm 2, cất M2", "5 ÷ 1.04 x² = STO 2", "5/1.04**2"], ["PV năm 3, cất M3", "105 ÷ ( 1.04 y^x 3 ) = STO 3", "105/1.04**3"], ["Giá = tổng ba PV, cất M4", "+ RCL 1 + RCL 2 = STO 4", "pvb(5,100,.04,3)"], ["1 × M1 + 2 × M2 + 3 × M3", "RCL 1 + ( 2 × RCL 2 ) + ( 3 × RCL 3 ) =", "5/1.04+2*5/1.04**2+3*105/1.04**3"], ["Chia giá", "÷ RCL 4 =", "(5/1.04+2*5/1.04**2+3*105/1.04**3)/pvb(5,100,.04,3)"]],
        kq: "{6|2} năm.", nho: "Dòng tiền nửa năm: kết quả tính bằng KỲ, chia 2 ra năm. Zero-coupon: Macaulay duration bằng đúng số năm còn lại.",
      },
      {
        k: "mac-ct", t: "Macaulay duration bằng công thức gọn", en: "Macaulay duration closed-form",
        ct: "(1 + r)/r − [1 + r + N(c − r)] ÷ [c((1 + r)^N − 1) + r]",
        de: "Coupon 5% hằng năm, 10 năm, YTM 4%.",
        b: [["Mẫu số của vế sau, cất M1", "1.04 y^x 10 - 1 = × 0.05 + 0.04 = STO 1", ".05*(1.04**10-1)+.04"], ["Tử số ÷ M1, cất M2", "0.05 - 0.04 = × 10 + 1.04 = ÷ RCL 1 = STO 2", "1.14/(.05*(1.04**10-1)+.04)"], ["(1 + r)/r − M2", "1.04 ÷ 0.04 - RCL 2 =", "26-1.14/(.05*(1.04**10-1)+.04)"]], kq: "{3|2} năm.", nho: "Dùng khi nhiều kỳ. Ít kỳ thì cách từng dòng tiền ít nhầm hơn.",
      },
      {
        k: "mac-giua", t: "Macaulay duration giữa hai kỳ coupon", en: "Macaulay duration between coupon dates, annualized",
        ct: "(Duration tại kỳ trước − t/T) ÷ số kỳ một năm",
        de: "Tính tại lần trả coupon gần nhất: 9.6 kỳ nửa năm. Đã qua 45 trong 180 ngày.",
        b: [["Trừ phần đã qua", "9.6 - ( 45 ÷ 180 ) =", "9.35"], ["Chia 2 ra năm", "÷ 2 =", "4.675"]], kq: "{2|3} năm.", nho: "Trả coupon xong thì duration nhảy lên lại.",
      },
      {
        k: "gap", t: "Duration gap", en: "duration gap, investment horizon",
        ct: "Macaulay duration − thời gian giữ",
        de: "Modified duration 6.5, YTM 4% (trả hằng năm), định giữ 5 năm.",
        b: [["Macaulay = modified × 1.04", "6.5 × 1.04 =", "6.76"], ["Trừ 5", "- 5 =", "1.76"]], kq: "{2|2} năm, dương: sợ lãi suất tăng.", nho: "Âm thì rủi ro tái đầu tư lớn hơn: sợ lãi suất giảm.",
      },
      {
        k: "carry", t: "Lãi vốn so với carrying value", en: "capital gain or loss, carrying value, constant-yield price trajectory",
        de: "Mua trái phiếu 10 năm coupon 5% ở YTM 6%. Sau 3 năm bán 97.",
        b: [["Carrying value: còn 7 năm, vẫn YTM mua 6%", "QUIT CLR_TVM 7 N 6 I/Y 5 PMT 100 FV CPT PV", "-pvb(5,100,.06,7)"], ["Giá bán trừ số đó", "+ 97 =", "97-pvb(5,100,.06,7)"]], kq: "Lãi vốn {2|2}.", nho: "Không so với giá mua ban đầu: phần trôi về mệnh giá là tiền lãi, không phải lãi vốn.",
      },
    ],
  },
  {
    id: "fixed-11", ten: "Yield-Based Bond Duration Measures and Properties", dang: [
      {
        k: "mod", t: "Modified duration từ Macaulay", en: "modified duration, annualized",
        ct: "ModDur = MacDur ÷ (1 + YTM ÷ m)",
        de: "Macaulay 7.5 năm, YTM 6%, trả nửa năm.",
        b: [["1 + 0.06 ÷ 2, cất M1", "0.06 ÷ 2 + 1 = STO 1", "1.03"], ["7.5 ÷ M1", "7.5 ÷ RCL 1 =", "7.5/1.03"]], kq: "{2|2}.", nho: "Zero-coupon 7.5 năm cũng làm y vậy. Trái phiếu vĩnh viễn: Macaulay = (1 + r) ÷ r.",
      },
      {
        k: "approx", t: "Modified duration xấp xỉ từ ba giá", en: "approximate modified duration", hay: 1,
        ct: "(PV₋ − PV₊) ÷ (2 × Δy × PV₀)",
        de: "Giá 98.5; lợi suất giảm 25 bps giá 100.1, tăng 25 bps giá 96.94.",
        b: [["PV₋ − PV₊", "100.1 - 96.94 =", "3.16"], ["Chia 2, chia 0.0025, chia 98.5", "÷ 2 ÷ 0.0025 ÷ 98.5 =", "3.16/(2*.0025*98.5)"]], kq: "{2|2}.", nho: "25 bps gõ 0.0025. Chia liên tiếp thì không cần ngoặc.",
      },
      {
        k: "approx-tvm", t: "Phải tự tính ba giá trước", en: "approximate modified duration, calculate the prices", hay: 1,
        de: "Coupon 4% hằng năm, 10 năm, YTM 5%, Δy = 10 bps.",
        b: [["Nhập số không đổi, giá ở 5% cất M0", "QUIT CLR_TVM 10 N 4 PMT 100 FV 5 I/Y CPT PV STO 0", "-pvb(4,100,.05,10)"], ["Giá ở 4.9%, cất M1", "4.9 I/Y CPT PV STO 1", "-pvb(4,100,.049,10)"], ["Giá ở 5.1%, cất M2", "5.1 I/Y CPT PV STO 2", "-pvb(4,100,.051,10)"], ["(M1 − M2) ÷ 2 ÷ 0.001 ÷ M0", "RCL 1 - RCL 2 = ÷ 2 ÷ 0.001 ÷ RCL 0 =", "(pvb(4,100,.049,10)-pvb(4,100,.051,10))/(2*.001*pvb(4,100,.05,10))"]], kq: "{4|2}.", nho: "Ba giá đều âm nên dấu tự triệt tiêu. Trả nửa năm thì Δy chia đôi khi sửa I/Y (2.5 thành 2.45 và 2.55), nhưng ở công thức vẫn dùng 0.001. Đang giữa hai kỳ coupon thì cả ba giá đều là FULL price.",
      },
      {
        k: "pct", t: "Giá đổi bao nhiêu % khi lợi suất đổi", en: "estimated percentage price change, duration only",
        ct: "%ΔP ≈ −ModDur × Δy",
        de: "Modified duration 7.2, lợi suất tăng 40 bps.",
        b: [["7.2 × 0.4, đổi dấu", "7.2 × 0.4 = +/-", "-2.88"]], kq: "{1|2}%.", nho: "Gõ Δy bằng phần trăm (0.4) thì ra thẳng phần trăm.",
      },
      {
        k: "money", t: "Money duration và PVBP", en: "money duration, price value of a basis point", hay: 1,
        ct: "MoneyDur = ModDur × full price · PVBP = MoneyDur × 0.0001",
        de: "Modified duration 6.8, vị thế 5 triệu theo full price.",
        b: [["Money duration", "6.8 × 5000000 =", "34000000"], ["PVBP", "× 0.0001 =", "3400"]], kq: "Lợi suất tăng 1 bp, mất khoảng {2|0}.", nho: "Dùng FULL price: giá sạch cộng lãi dồn.",
      },
      {
        k: "pvbp", t: "PVBP từ hai giá ± 1 bp", en: "PVBP, yield ± 1 basis point", hay: 1,
        ct: "(PV₋ − PV₊) ÷ 2",
        de: "Coupon 5% trả nửa năm, 7 năm, YTM 4%, trên 100.",
        b: [["Giá ở 3.99%, cất M1", "QUIT CLR_TVM 14 N 2.5 PMT 100 FV 1.995 I/Y CPT PV STO 1", "-pvb(2.5,100,.01995,14)"], ["Giá ở 4.01%", "2.005 I/Y CPT PV", "-pvb(2.5,100,.02005,14)"], ["Hiệu ÷ 2", "- RCL 1 = ÷ 2 =", "(pvb(2.5,100,.01995,14)-pvb(2.5,100,.02005,14))/2"]], kq: "PVBP = {3|4} trên 100 mệnh giá.", nho: "1 bp của lãi NĂM là nửa bp mỗi kỳ: 3.99 ÷ 2 = 1.995. Đề cho giá chứ không cho YTM thì tìm I/Y trước.",
      },
    ],
  },
  {
    id: "fixed-12", ten: "Yield-Based Bond Convexity and Portfolio Properties", dang: [
      {
        k: "conv", t: "Convexity xấp xỉ từ ba giá", en: "approximate convexity", hay: 1,
        ct: "(PV₋ + PV₊ − 2PV₀) ÷ (Δy² × PV₀)",
        de: "PV₀ 98.5, PV₋ 100.1, PV₊ 96.94, Δy = 25 bps.",
        b: [["PV₋ + PV₊ − 2 × PV₀", "100.1 + 96.94 - ( 2 × 98.5 ) =", ".04"], ["Chia 98.5, chia 0.0025 hai lần", "÷ 98.5 ÷ 0.0025 ÷ 0.0025 =", ".04/98.5/.0025**2"]], kq: "{2|2}.", nho: "Tử số rất nhỏ nên KHÔNG được làm tròn giá. Δy là thay đổi của lãi NĂM, kể cả trái phiếu trả nửa năm. Hai vế PV₋ + PV₊ phải lớn hơn 2 × PV₀, trừ trái phiếu callable.",
      },
      {
        k: "pct", t: "%ΔP với duration và convexity", en: "percentage price change, duration and convexity", hay: 1,
        ct: "−ModDur × Δy + ½ × Convexity × Δy²",
        de: "Modified duration 8.2, convexity 92, lợi suất GIẢM 75 bps.",
        b: [["Phần convexity (luôn cộng), cất M1", "0.0075 x² × 92 ÷ 2 = STO 1", ".5*92*.0075**2"], ["Phần duration: lãi giảm nên dương", "8.2 × 0.0075 =", ".0615"], ["Cộng lại", "+ RCL 1 =", ".0615+.5*92*.0075**2"]], kq: "Giá tăng {3|%2}.", nho: "Lợi suất TĂNG thì thêm [[+|-]] ở bước 2; phần convexity vẫn dương. Trái phiếu trả nửa năm vẫn dùng Δy của lãi NĂM.",
      },
      {
        k: "gia-moi", t: "Giá mới sau khi lợi suất đổi", en: "estimated new price", hay: 1,
        de: "Giá 104, modified duration 6, convexity 50, lợi suất tăng 60 bps.",
        b: [["Phần convexity, cất M1", "0.006 x² × 50 ÷ 2 = STO 1", ".0009"], ["1 − phần duration + M1", "6 × 0.006 = +/- + 1 + RCL 1 =", ".9649"], ["Nhân giá cũ", "× 104 =", "100.3496"]], kq: "{3|2}.", nho: "",
      },
      {
        k: "money", t: "Tính bằng tiền: money duration, money convexity", en: "money convexity, change in position value",
        ct: "−MoneyDur × Δy + ½ × MoneyCon × Δy²",
        de: "Vị thế 20 triệu, modified duration 7, convexity 65, lợi suất tăng 50 bps.",
        b: [["½ × 65 × Δy², cất M1", "0.005 x² × 65 ÷ 2 = STO 1", ".0008125"], ["−7 × Δy + M1", "7 × 0.005 = +/- + RCL 1 =", "-.0341875"], ["Nhân 20 triệu", "× 20 =", "-.68375"]], kq: "Lỗ {3|a3} triệu.", nho: "Money convexity = convexity × full price.",
      },
      {
        k: "port", t: "Duration, convexity của danh mục", en: "portfolio duration, market value weights", hay: 1,
        ct: "Σ tỷ trọng giá thị trường × duration",
        de: "A: 6 triệu, duration 4.5. B: 10 triệu, duration 8.1.",
        b: [["Giá trị × duration, cộng lại", "6 × 4.5 + ( 10 × 8.1 ) =", "108"], ["Chia tổng giá trị", "÷ 16 =", "6.75"]], kq: "{2|2}.", nho: "Dùng giá THỊ TRƯỜNG, không dùng mệnh giá: 10 triệu mệnh giá ở giá 95 là 9.5 triệu. Convexity danh mục tính y hệt.",
      },
    ],
  },
  {
    id: "fixed-13", ten: "Curve-Based and Empirical Fixed-Income Risk Measures", dang: [
      {
        k: "eff", t: "Effective duration và effective convexity", en: "effective duration, callable bond, benchmark yield curve",
        ct: "(PV₋ − PV₊) ÷ (2 × Δcurve × PV₀)",
        de: "Trái phiếu callable giá 101; đường lợi suất giảm 50 bps giá 102.6, tăng 50 bps giá 98.9.",
        b: [["Effective duration", "102.6 - 98.9 = ÷ 2 ÷ 0.005 ÷ 101 =", "3.7/(.01*101)"], ["Effective convexity", "102.6 + 98.9 - ( 2 × 101 ) = ÷ 101 ÷ 0.005 ÷ 0.005 =", "-.5/101/.005**2"]], kq: "Duration {1|2}, convexity {2|1} (âm vì bị gọi lại).", nho: "",
      },
      {
        k: "pct", t: "%ΔP theo effective duration, convexity", en: "effective duration and effective convexity, price change", hay: 1,
        ct: "−EffDur × Δcurve + ½ × EffCon × Δcurve²",
        de: "Effective duration 5.4, effective convexity −80, đường lợi suất tăng 75 bps.",
        b: [["Phần convexity (âm), cất M1", "0.0075 x² × 80 ÷ 2 = +/- STO 1", "-.00225"], ["Phần duration: tăng nên âm, cộng M1", "5.4 × 0.0075 = +/- + RCL 1 =", "-.04275"]], kq: "{2|%2}.", nho: "Convexity âm thì phần này luôn TRỪ, dù lãi suất lên hay xuống.",
      },
      {
        k: "krd", t: "Key rate duration", en: "key rate duration, non-parallel shift",
        ct: "%ΔP ≈ −Σ KeyRateDur_k × Δr_k",
        de: "Key rate duration: 2 năm 0.4, 5 năm 1.6, 10 năm 3.1. Lãi 2 năm tăng 30 bps, 10 năm giảm 20 bps.",
        b: [["2 năm (gõ 0.3%)", "0.4 × 0.3 = +/-", "-.12"], ["Cộng 10 năm: lãi giảm nên giá tăng", "+ ( 3.1 × 0.2 ) =", ".5"]], kq: "{2|2}%.", nho: "Kỳ hạn không đổi thì bỏ qua. Tổng các key rate duration = effective duration. Của danh mục: tỷ trọng giá trị × key rate duration từng trái phiếu, rồi cộng.",
      },
    ],
  },
  {
    id: "fixed-14", ten: "Credit Risk", dang: [
      {
        k: "el", t: "Tổn thất kỳ vọng", en: "expected loss, probability of default, loss given default, expected exposure",
        ct: "EL = POD × LGD, LGD = dư nợ lúc vỡ nợ (EE) × (1 − tỷ lệ thu hồi)",
        de: "Dư nợ lúc vỡ nợ 10 triệu, xác suất vỡ nợ 2.5%, thu hồi 40%.",
        b: [["LGD theo %", "1 - 0.4 =", ".6"], ["Nhân POD: EL theo %", "× 0.025 =", ".015"], ["Nhân dư nợ (triệu)", "× 10 =", ".15"]], kq: "{2|%2} ({=150|0} bps), tức {3|2} triệu.", nho: "Ngược lại: POD ≈ spread ÷ LGD. Spread lớn hơn EL là được trả công xứng đáng.",
      },
      {
        k: "spread", t: "Spread nới rộng thì giá mất bao nhiêu", en: "spread widening, price impact",
        ct: "−ModDur × Δspread + ½ × Convexity × Δspread²",
        de: "Modified duration 7.5, convexity 70, spread nới 80 bps.",
        b: [["Phần convexity, cất M1", "0.008 x² × 70 ÷ 2 = STO 1", ".00224"], ["Phần duration + M1", "7.5 × 0.008 = +/- + RCL 1 =", "-.05776"]], kq: "{2|%2}.", nho: "",
      },
    ],
  },
  { id: "fixed-15", ten: "Credit Analysis for Government Issuers", dang: [] },
  {
    id: "fixed-16", ten: "Credit Analysis for Corporate Issuers", dang: [
      {
        k: "ratio", t: "Các tỷ số tín dụng", en: "EBIT margin, EBIT to interest expense, debt to EBITDA, FFO to debt, RCF to net debt",
        ct: "FFO = NI từ hoạt động liên tục + khấu hao + thuế hoãn lại + khoản không bằng tiền khác · RCF = FFO (hoặc CFO) − cổ tức",
        de: "Doanh thu 900, EBIT 135, khấu hao 45, lãi vay 30, nợ 540, tiền 60. NI 80, thuế hoãn lại 10, khoản không bằng tiền khác 15, cổ tức 30.",
        b: [["EBIT margin", "135 ÷ 900 =", ".15"], ["EBIT ÷ lãi vay", "135 ÷ 30 =", "4.5"], ["Debt ÷ EBITDA", "540 ÷ ( 135 + 45 ) =", "3"], ["FFO, cất M1", "80 + 45 + 10 + 15 = STO 1", "150"], ["FFO ÷ debt", "÷ 540 =", "150/540"], ["RCF ÷ net debt", "RCL 1 - 30 = ÷ ( 540 - 60 ) =", ".25"]], kq: "{1|%1} · {2|1} lần · {3|1} lần · FFO/debt {5|%1} · RCF/net debt {6|%1}.", nho: "Net debt = nợ − tiền. Bình quân 3 năm: tính từng năm rồi lấy trung bình.",
      },
      { lk: "fsa-3/ratio" },
    ],
  },
  { id: "fixed-17", ten: "Fixed-Income Securitization", dang: [] },
  {
    id: "fixed-18", ten: "Asset-Backed Security (ABS) Instrument and Market Features", dang: [
      {
        k: "tranche", t: "Lỗ rơi vào từng tranche", en: "credit tranching, subordination, loss absorption",
        de: "Tranche: senior 300, mezzanine 60, junior 40. Tài sản lỗ 75.",
        b: [["Junior chịu trước, mất hết 40: còn lại", "75 - 40 =", "35"], ["Mezzanine (60) chịu phần này: còn lại bao nhiêu", "+/- + 60 =", "25"]], kq: "Junior mất 40, mezzanine mất {1|0} (còn {2|0}), senior chưa mất gì.", nho: "",
      },
      {
        k: "oc", t: "Overcollateralization và excess spread", en: "overcollateralization, excess spread, collateral cushion",
        de: "Tài sản đảm bảo 520, trái phiếu 500. Tài sản thu lãi 7%, trái phiếu trả 4.8%. Giả sử 3% tài sản vỡ nợ.",
        b: [["Tỷ lệ tài sản ÷ trái phiếu", "520 ÷ 500 =", "1.04"], ["Phần dư bằng tiền", "520 - 500 =", "20"], ["Phần dư sau khi vỡ nợ 3%", "520 × 0.97 - 500 =", "4.4"], ["Excess spread", "7 - 4.8 =", "2.2"]], kq: "Tỷ lệ {1|2}, dư {2|0}; sau vỡ nợ còn dư {3|1}; excess spread {4|1}%.", nho: "Đề hỏi overcollateralization theo %: phần dư ÷ mệnh giá TRÁI PHIẾU (20 ÷ 500 = 4%).",
      },
    ],
  },
  {
    id: "fixed-19", ten: "Mortgage-Backed Security (MBS) Instrument and Market Features", dang: [
      { lk: "quant-4/vay" },
      {
        k: "ltv", t: "LTV, DTI, DSC", en: "loan-to-value, debt-to-income, debt service coverage",
        de: "Vay 360,000 mua nhà 450,000. Trả 2,400 mỗi tháng, thu nhập trước thuế 96,000 một năm. Toà nhà thương mại, số liệu một năm: tiền thuê 900, chi phí vận hành 340, dự phòng thay thế 60, trả nợ 400.",
        b: [["LTV", "360000 ÷ 450000 =", ".8"], ["DTI: tiền trả ÷ thu nhập THÁNG", "2400 ÷ ( 96000 ÷ 12 ) =", ".3"], ["DSC: NOI ÷ tiền trả nợ", "900 - 340 - 60 = ÷ 400 =", "1.25"]], kq: "LTV {1|%0}, DTI {2|%0}, DSC {3|2} lần.", nho: "NOI = tiền thuê − chi phí vận hành bằng tiền − dự phòng thay thế; không trừ khấu hao hay tiền trả nợ.",
      },
      {
        k: "wac", t: "WAC, WAM và pass-through rate", en: "weighted average coupon, pass-through rate, servicing fee",
        de: "Khoản 1: dư nợ 300, lãi 5%, còn 340 tháng. Khoản 2: dư nợ 200, lãi 6%, còn 290 tháng. Phí 0.6%.",
        b: [["WAC", "300 × 5 + ( 200 × 6 ) = ÷ 500 =", "5.4"], ["Pass-through rate = WAC − phí", "- 0.6 =", "4.8"], ["WAM (tháng)", "300 × 340 + ( 200 × 290 ) = ÷ 500 =", "320"]], kq: "WAC {1|2}%, nhà đầu tư nhận {2|2}%, WAM {3|0} tháng.", nho: "Trọng số là DƯ NỢ hiện tại.",
      },
      {
        k: "seq", t: "Gốc chảy vào từng tranche", en: "sequential-pay CMO, time tranching",
        de: "Tranche A còn 30, kỳ này gốc thu về 42.",
        b: [["A nhận đủ 30, phần còn lại cho B", "42 - 30 =", "12"]], kq: "B nhận {1|0}.", nho: "",
      },
      {
        k: "recourse", t: "Vay có truy đòi: ngân hàng thu thêm bao nhiêu", en: "recourse loan, non-recourse, prepayment penalty points",
        de: "Dư nợ 380,000, bán nhà được 335,000. Khoản khác: dư nợ 8 triệu, phạt trả trước 3 points.",
        b: [["Phần còn thiếu", "380000 - 335000 =", "45000"], ["Phạt: 1 point = 1% dư nợ", "8000000 × 0.03 =", "240000"]], kq: "Recourse thì đòi thêm được {1|0}; tiền phạt {2|0}.", nho: "Non-recourse thì ngân hàng chỉ có căn nhà.",
      },
    ],
  },
];
