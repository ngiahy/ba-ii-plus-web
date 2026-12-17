// Equity (12 module). Đề mẫu TỰ VIẾT.
export default [
  {
    id: "equity-1", ten: "Equity Instrument Features", dang: [
      {
        k: "arrears", t: "Cổ tức ưu đãi cộng dồn còn nợ", en: "cumulative preferred dividends in arrears",
        de: "Mệnh giá 50, cổ tức 7%, đã bỏ 3 năm.",
        b: [["Mệnh giá × tỷ lệ × số năm", "50 × 0.07 × 3 =", "10.5"]], kq: "{1|2} mỗi cổ, phải trả trước khi trả cổ phiếu thường.", nho: "",
      },
      {
        k: "thanhly", t: "Cổ đông thường còn gì khi thanh lý", en: "liquidation preference, residual claim",
        de: "Bán tài sản được 400 triệu, nợ 250 triệu, 2 triệu cổ ưu đãi quyền ưu tiên 25 mỗi cổ.",
        b: [["Phần của cổ phiếu ưu đãi", "2 × 25 =", "50"], ["400 − 250 − 50", "+/- + 400 - 250 =", "100"]], kq: "Còn {2|0} triệu.", nho: "Thứ tự: chủ nợ, ưu đãi, rồi mới tới cổ phiếu thường.",
      },
    ],
  },
  {
    id: "equity-2", ten: "Equity Jurisdictions, Classes, and the Voting Process", dang: [
      {
        k: "vote", t: "Quyền biểu quyết khi có hai hạng cổ phiếu", en: "dual-class shares, voting power",
        de: "Hạng A 80 triệu cổ, 1 phiếu. Hạng B 10 triệu cổ, 10 phiếu; người sáng lập giữ 75% hạng B.",
        b: [["Phiếu của người sáng lập, cất M1", "10 × 10 × 0.75 = STO 1", "75"], ["Tổng số phiếu", "10 × 10 + 80 =", "180"], ["M1 ÷ tổng", "1/x × RCL 1 =", "75/180"]], kq: "{3|%1} số phiếu, dù chỉ giữ {=7.5/90|%1} số cổ phiếu.", nho: "",
      },
      {
        k: "adr", t: "Tỷ giá ngầm từ giá ADR", en: "depositary receipt, implied exchange rate",
        de: "Cổ phiếu trong nước 900, ADR giá 12 USD, 2 ADR đại diện 1 cổ.",
        b: [["900 ÷ (12 × 2)", "900 ÷ ( 12 × 2 ) =", "37.5"]], kq: "{1|2} nội tệ cho 1 USD.", nho: "",
      },
    ],
  },
  {
    id: "equity-3", ten: "Equity Issuance and Trading", dang: [
      {
        k: "adv", t: "Float, khối lượng bình quân, vòng quay, số ngày thoát hàng", en: "market float, average daily volume, turnover ratio",
        de: "Lưu hành 60 triệu, bị hạn chế 20 triệu. Bốn phiên 300, 500, 400, 600 nghìn cổ. Bạn giữ 1 triệu cổ, mỗi ngày bán tối đa 20% khối lượng.",
        b: [["ADV (nghìn cổ)", "300 + 500 + 400 + 600 = ÷ 4 = STO 1", "450"], ["Turnover = ADV ÷ float (nghìn cổ)", "÷ ( 60000 - 20000 ) =", ".01125"], ["Số ngày thoát hàng", "1000 ÷ ( 0.2 × RCL 1 ) =", "1000/90"]],
        kq: "ADV {1|0} nghìn, turnover {2|%2} một ngày, cần 12 ngày ({3|1}, làm tròn LÊN).", nho: "Float = lưu hành − cổ phiếu bị hạn chế.",
      },
      {
        k: "spread", t: "Bid–ask spread và giá khớp bình quân", en: "bid–ask spread, mid-market price, market order execution",
        ct: "Spread % = (ask − bid) ÷ ask",
        de: "Bid cao nhất 49.8, ask thấp nhất 50 (600 cổ), ask kế 50.2. Bạn đặt lệnh thị trường mua 1,000 cổ.",
        b: [["Spread theo %", "50 - 49.8 = ÷ 50 =", ".004"], ["Giá giữa (mid)", "50 + 49.8 = ÷ 2 =", "49.9"], ["Giá mua bình quân", "600 × 50 + ( 400 × 50.2 ) = ÷ 1000 =", "50.08"]],
        kq: "Spread {1|%2}, mid {2|2}, bạn mua giá bình quân {3|2}.", nho: "Ở đây chia spread cho giá ASK, không chia cho giá giữa (mid).",
      },
      {
        k: "vwap", t: "VWAP", en: "volume-weighted average price",
        ct: "Σ(giá × khối lượng) ÷ Σ khối lượng",
        de: "Khớp 300 cổ giá 49.5, 500 cổ giá 50, 200 cổ giá 50.4.",
        b: [["Tổng giá trị khớp", "300 × 49.5 + ( 500 × 50 ) + ( 200 × 50.4 ) =", "49930"], ["Chia tổng khối lượng", "÷ 1000 =", "49.93"]], kq: "{2|2}.", nho: "",
      },
      {
        k: "ipo", t: "IPO định giá thấp", en: "IPO underpricing",
        de: "Giá chào bán 24, đóng cửa ngày đầu 27.6.",
        b: [["27.6 ÷ 24, trừ 1", "27.6 ÷ 24 - 1 =", ".15"]], kq: "{1|%1}.", nho: "Chia cho giá CHÀO BÁN.",
      },
      { lk: "quant-3/float" },
    ],
  },
  {
    id: "equity-4", ten: "Sources of Equity Returns", dang: [
      { lk: "quant-1/hpr" },
      {
        k: "drip", t: "Lợi nhuận khi cổ tức được mua lại cổ phiếu", en: "dividend reinvestment, total return", hay: 1,
        ct: "Giá cuối × (1 + D₁/P₁)(1 + D₂/P₂) ÷ giá đầu − 1",
        de: "Mua 50. Cổ tức 1 mua lại ở giá 52, rồi cổ tức 1.1 mua lại ở giá 55. Giá cuối 58.",
        b: [["Một cổ thành bao nhiêu cổ sau lần 1", "1 ÷ 52 + 1 =", "1+1/52"], ["Nhân lần 2, cất số cổ vào M1", "× ( 1.1 ÷ 55 + 1 ) = STO 1", "(1+1/52)*1.02"], ["Giá trị cuối ÷ giá mua, trừ 1", "× 58 ÷ 50 - 1 =", "(1+1/52)*1.02*58/50-1"]],
        kq: "Giờ có {2|4} cổ, lợi nhuận {3|%2}.", nho: "Mua lại ở GIÁ NGÀY TRẢ cổ tức, không phải giá cuối kỳ. Lần 2 nhận cổ tức trên cả số cổ mới.",
      },
      {
        k: "split", t: "Giá sau chia tách, sau cổ tức cổ phiếu", en: "stock split, stock dividend, ex-dividend price",
        de: "Giá 84. (a) Tách 3-for-1. (b) Cổ tức cổ phiếu 5%. (c) Cổ tức tiền mặt 1.2.",
        b: [["(a) Chia 3", "84 ÷ 3 =", "28"], ["(b) Chia 1.05", "84 ÷ 1.05 =", "80"], ["(c) Ngày giao dịch không hưởng quyền: trừ cổ tức", "84 - 1.2 =", "82.8"]], kq: "{1|2} · {2|2} · {3|2}.", nho: "",
      },
      {
        k: "split-ret", t: "Lợi nhuận khi giữa kỳ có chia tách", en: "total return adjusted for a stock split",
        de: "Mua 120. Trong năm chia tách 3-for-1, sau đó trả cổ tức 1 mỗi cổ mới. Cuối năm giá 44.",
        b: [["Đưa giá mua về cổ mới, cất M1", "120 ÷ 3 = STO 1", "40"], ["(44 + 1) ÷ giá mua mới, trừ 1", "44 + 1 = ÷ RCL 1 - 1 =", ".125"]], kq: "{2|%1}.", nho: "Cổ tức trả SAU chia tách đã tính cho cổ mới, không chia 3 nữa.",
      },
      {
        k: "buyback", t: "Mua lại cổ phiếu hay trả cổ tức", en: "share repurchase versus cash dividend, shares outstanding after repurchase",
        de: "Công ty có 20 triệu cổ, giá 30, dùng 60 triệu tiền mặt.",
        b: [["Mua lại được bao nhiêu cổ (triệu)", "60 ÷ 30 =", "2"], ["Còn lại", "+/- + 20 =", "18"], ["Nếu chia cổ tức: lợi suất", "60 ÷ 20 ÷ 30 =", ".1"]], kq: "Mua {1|0} triệu cổ, còn {2|0} triệu; hoặc cổ tức 3 mỗi cổ, {3|%1}.", nho: "",
      },
      {
        k: "exdate", t: "Tách phần riêng của công ty trong ngày ex-date", en: "ex-dividend date, company-specific return",
        ct: "Riêng công ty = giá mới − giá cũ + cổ tức − phần thị trường",
        de: "Đóng cửa hôm trước 40, hôm nay 39.6, cổ tức 0.8, thị trường tăng 0.5%.",
        b: [["Thay đổi giá sau khi bù cổ tức", "39.6 - 40 + 0.8 =", ".4"], ["Trừ phần thị trường: 40 × 0.5%", "- ( 40 × 0.005 ) =", ".2"], ["Ra %", "÷ 40 =", ".005"]], kq: "Phần riêng {2|2}, tức {3|%2}.", nho: "",
      },
      {
        k: "gia-nay", t: "Giá hôm nay từ cổ tức và giá bán sau n năm", en: "expected dividend and price, required return",
        de: "Cổ tức 2 mỗi năm trong 4 năm, giá bán cuối năm 4 là 60, lợi nhuận yêu cầu 10%.",
        b: [["Xoá TVM", "QUIT CLR_TVM"], ["4 năm, 10%", "4 N 10 I/Y"], ["Cổ tức là PMT, giá bán là FV", "2 PMT 60 FV"], ["Tính giá", "CPT PV", "-pvb(2,60,.1,4)"]], kq: "{4|a2}.", nho: "Cổ tức không đều thì dùng CF, cộng giá bán vào năm cuối.",
      },
    ],
  },
  {
    id: "equity-5", ten: "Introduction to Equity Valuation", dang: [
      {
        k: "pb", t: "Vốn hoá và P/B", en: "market capitalization, price-to-book ratio",
        de: "Giá 30, 40 triệu cổ. Vốn chủ 680 triệu, trong đó minority interest 80 triệu.",
        b: [["Vốn hoá", "30 × 40 =", "1200"], ["Chia vốn chủ của cổ đông thường", "÷ ( 680 - 80 ) =", "2"]], kq: "Vốn hoá {1|0} triệu, P/B {2|2} lần.", nho: "Trừ minority interest ra khỏi vốn chủ; có cổ phiếu ưu đãi thì cũng trừ, vì P/B tính cho cổ đông thường.",
      },
      {
        k: "upside", t: "Giá trị kỳ vọng theo kịch bản và mức rẻ, đắt", en: "intrinsic value versus market price, probability-weighted value",
        de: "Giá trị nội tại 60 (30%), 48 (50%), 35 (20%). Giá thị trường 44.",
        b: [["Giá trị kỳ vọng", "0.3 × 60 + ( 0.5 × 48 ) + ( 0.2 × 35 ) =", "49"], ["So với giá, trừ 1", "÷ 44 - 1 =", "49/44-1"]], kq: "Giá trị {1|2}, cao hơn giá {2|%1}: đang rẻ.", nho: "",
      },
      { lk: "equity-7/ev" }, { lk: "fsa-5/fcfe" },
    ],
  },
  {
    id: "equity-6", ten: "Discounted Cash Flow (DCF) and Growth Models", dang: [
      {
        k: "ggm", t: "Cổ tức tăng trưởng đều (Gordon)", en: "constant growth dividend discount model", hay: 1,
        ct: "V₀ = D₀ × (1 + g) ÷ (r − g)",
        de: "Cổ tức VỪA trả 2, tăng 5% mỗi năm, r = 9%.",
        b: [["D₁ = D₀ × (1 + g)", "2 × 1.05 =", "2.1"], ["Chia (r − g)", "÷ ( 0.09 - 0.05 ) =", "52.5"]],
        kq: "{2|2}.",
        nho: "«Just paid, last dividend» là D₀: nhân 1.05. «Next year, expected» là D₁: chia luôn. Cho EPS thì D = EPS × tỷ lệ chi trả.",
      },
      {
        k: "sgr", t: "Tăng trưởng bền vững", en: "sustainable growth rate, retention ratio", hay: 1,
        ct: "g = (1 − tỷ lệ chi trả) × ROE",
        de: "ROE 14%, chi trả 35%.",
        b: [["(1 − 0.35) × 14", "1 - 0.35 = × 14 =", "9.1"]], kq: "g = {1|2}%.", nho: "Cho «retention rate» thì nhân thẳng, không lấy 1 trừ. ROE ở đây tính trên vốn chủ ĐẦU kỳ nếu đề cho.",
      },
      {
        k: "ggm-roe", t: "Gordon với g phải tự tính", en: "payout ratio, ROE, expected EPS", hay: 1,
        de: "EPS năm tới 5, chi trả 40%, ROE 10%, r = 11%.",
        b: [["g = 0.6 × 10%, cất M1", "0.6 × 0.1 = STO 1", ".06"], ["r − g, cất M2", "0.11 - RCL 1 = STO 2", ".05"], ["D₁ ÷ (r − g)", "5 × 0.4 ÷ RCL 2 =", "40"]], kq: "{3|2}.", nho: "",
      },
      {
        k: "pref", t: "Cổ phiếu ưu đãi vĩnh viễn", en: "perpetual preferred stock, par value and dividend rate", hay: 1,
        ct: "V = mệnh giá × tỷ lệ cổ tức ÷ r",
        de: "Mệnh giá 100, cổ tức 6.5%, lợi nhuận yêu cầu 8%.",
        b: [["6.5 ÷ 0.08", "100 × 0.065 ÷ 0.08 =", "81.25"]], kq: "{1|2}. Tìm ngược lợi suất: cổ tức ÷ giá.", nho: "Lợi suất cho bằng «trái phiếu + 50 bps» thì cộng 0.5% vào r trước.",
      },
      {
        k: "pref-n", t: "Cổ phiếu ưu đãi có ngày đáo hạn", en: "preferred stock with a maturity date, non-callable",
        de: "Mệnh giá 100, cổ tức 6 mỗi năm, còn 8 năm, r = 7%.",
        b: [["Xoá TVM", "QUIT CLR_TVM"], ["Nhập như trái phiếu", "8 N 7 I/Y 6 PMT 100 FV"], ["Tính giá", "CPT PV", "-pvb(6,100,.07,8)"]], kq: "{3|a2}.", nho: "",
      },
      {
        k: "two", t: "Tăng nhanh vài năm rồi tăng đều", en: "two-stage, multistage dividend discount model", hay: 1,
        ct: "PV các cổ tức + PV giá trị cuối; giá trị cuối năm n = D(n+1) ÷ (r − g dài hạn)",
        de: "D₀ = 2. Tăng 15% trong 3 năm, sau đó 4% mãi mãi. r = 10%.",
        b: [
          ["D₁, cất M1", "2 × 1.15 = STO 1", "2.3"], ["D₂, cất M2", "× 1.15 = STO 2", "2.645"], ["D₃, cất M3", "× 1.15 = STO 3", "3.04175"],
          ["Giá trị cuối năm 3 = D₄ ÷ (r − g)", "× 1.04 ÷ ( 0.1 - 0.04 ) =", "3.04175*1.04/.06"], ["Cộng D₃ vào, cất M4", "+ RCL 3 = STO 4", "3.04175*1.04/.06+3.04175"],
          ["Mở CF: CFo = 0", "CF CLR_WORK"], ["Năm 1 và 2", "↓ RCL 1 ENTER ↓ ↓ RCL 2 ENTER"], ["Năm 3 gồm cả giá trị cuối", "↓ ↓ RCL 4 ENTER"],
          ["NPV ở 10%", "NPV 10 ENTER ↓ CPT", "npv(.1,[0,2.3,2.645,3.04175*1.04/.06+3.04175])"],
        ],
        kq: "Giá trị hôm nay {9|2}.",
        nho: "Giá trị cuối tính từ D₄ nhưng nằm ở NĂM 3: chiết khấu 3 năm. Chiết khấu 4 năm là lỗi hay gặp.",
      },
      {
        k: "tre", t: "Cổ tức đầu tiên trả trễ", en: "first dividend paid in year n, no dividends until", hay: 1,
        de: "Chưa trả cổ tức. Cổ tức đầu tiên 3 ở cuối năm 5, sau đó tăng 4%. r = 10%.",
        b: [["Giá trị tại năm 4 = D₅ ÷ (r − g)", "3 ÷ ( 0.1 - 0.04 ) =", "50"], ["Đưa về hôm nay: chia 1.1 mũ 4", "÷ ( 1.1 y^x 4 ) =", "50/1.1**4"]],
        kq: "{2|2}.", nho: "Công thức Gordon cho giá trị MỘT NĂM TRƯỚC cổ tức đầu tiên. Cổ tức đầu ở năm 5 thì chiết khấu 4 năm.",
      },
      {
        k: "pn", t: "Giá cổ phiếu trong tương lai", en: "expected price in n years, terminal value", hay: 1,
        ct: "P_n = D₀ × (1 + g)^(n+1) ÷ (r − g)",
        de: "D₀ = 2, g = 5%, r = 9%. Giá cuối năm 3?",
        b: [["D₄ = 2 × 1.05⁴ (mũ trước, nhân sau)", "1.05 y^x 4 × 2 =", "2*1.05**4"], ["Chia (r − g)", "÷ ( 0.09 - 0.05 ) =", "2*1.05**4/.04"]], kq: "{2|2}. Cách khác: giá hôm nay × 1.05³.", nho: "Giá cuối năm 3 dùng cổ tức năm 4.",
      },
      {
        k: "mot", t: "Giữ một năm rồi bán", en: "one-period dividend discount model",
        ct: "(D₁ + P₁) ÷ (1 + r)",
        de: "Cổ tức năm tới 1.5, giá bán dự kiến 48, rf 3%, β 1.2, MRP 5%.",
        b: [["r theo CAPM, đổi thành 1 + r, cất M1", "1.2 × 0.05 + 0.03 + 1 = STO 1", "1.09"], ["(1.5 + 48) ÷ M1", "1.5 + 48 = ÷ RCL 1 =", "49.5/1.09"]], kq: "{2|2}.", nho: "",
      },
      { lk: "quant-4/ngam" }, { lk: "corp-6/wacc" }, { lk: "fsa-5/fcff-cfo" },
      {
        k: "fcff", t: "Định giá bằng FCFF rồi trừ nợ", en: "free cash flow to the firm, WACC, value of equity",
        ct: "Vốn chủ = FCFF₁ ÷ (WACC − g) − nợ",
        de: "FCFF năm tới 60, WACC 8%, g 3%, nợ 350, 50 triệu cổ.",
        b: [["Giá trị công ty", "60 ÷ ( 0.08 - 0.03 ) =", "1200"], ["Trừ nợ", "- 350 =", "850"], ["Chia số cổ", "÷ 50 =", "17"]], kq: "Vốn chủ {2|0}, mỗi cổ {3|2}.", nho: "FCFF chiết khấu bằng WACC; FCFE và cổ tức chiết khấu bằng cost of equity (khi đó không trừ nợ).",
      },
      {
        k: "fcfe", t: "FCFE từ các khoản mục", en: "FCFE, net income, depreciation, capital expenditures, net borrowing",
        ct: "NI + khấu hao − tăng vốn lưu động − capex + vay ròng",
        de: "NI 150, khấu hao 45, vốn lưu động tăng 12, capex 70, vay ròng 20.",
        b: [["Cộng trừ lần lượt", "150 + 45 - 12 - 70 + 20 =", "133"]], kq: "{1|0}.", nho: "FCFF từ EBITDA: EBITDA × (1 − t) + khấu hao × t − tăng vốn lưu động − capex.",
      },
      {
        k: "ri", t: "Residual income mỗi cổ", en: "residual income, economic profit, book value per share",
        ct: "RI = EPS − r_e × BVPS đầu kỳ",
        de: "EPS 5, giá trị sổ sách đầu kỳ 30 mỗi cổ, cost of equity 10%.",
        b: [["5 − 30 × 10%", "5 - ( 30 × 0.1 ) =", "2"]], kq: "{1|2}: lời nhiều hơn mức cổ đông đòi hỏi.", nho: "Dùng giá trị sổ sách ĐẦU kỳ. Ra số âm là có lãi kế toán mà vẫn làm mất giá trị.",
      },
    ],
  },
  {
    id: "equity-7", ten: "Relative Value Equity Valuation Approaches", dang: [
      {
        k: "pe", t: "P/E hợp lý", en: "justified forward P/E, justified trailing P/E", hay: 1,
        ct: "Forward = payout ÷ (r − g) · Trailing = payout × (1 + g) ÷ (r − g)",
        de: "Chi trả 45%, g 5%, r 9%.",
        b: [["Forward (leading)", "0.45 ÷ ( 0.09 - 0.05 ) =", "11.25"], ["Trailing: nhân (1 + g)", "× 1.05 =", "11.8125"]],
        kq: "Forward {1|2} lần, trailing {2|2} lần. Nhân EPS tương ứng là ra giá hợp lý.",
        nho: "Forward đi với EPS NĂM TỚI, trailing đi với EPS năm vừa rồi. Cho «retention» thì payout = 1 − retention.",
      },
      {
        k: "pvgo", t: "Phần giá đến từ kỳ vọng tăng trưởng", en: "present value of growth opportunities (PVGO)",
        ct: "PVGO ÷ P = 1 − (EPS₁ ÷ P) ÷ r",
        de: "Giá 80, EPS năm tới 4.8, r 10%.",
        b: [["Giá trị nếu không tăng trưởng: EPS₁ ÷ r", "4.8 ÷ 0.1 =", "48"], ["Tỷ lệ so với giá", "÷ 80 =", ".6"], ["1 trừ đi", "+/- + 1 =", ".4"]], kq: "{3|%0} giá là tiền trả cho tăng trưởng.", nho: "Cho P/E dự phóng thì EPS₁ ÷ P = 1 ÷ (P/E).",
      },
      {
        k: "pbj", t: "P/B hợp lý và dividend yield hợp lý", en: "justified price-to-book, justified dividend yield",
        ct: "P/B = (ROE − g) ÷ (r − g) · Yield (cổ tức vừa trả) = (r − g) ÷ (1 + g)",
        de: "ROE 14%, g 4%, r 9%.",
        b: [["P/B hợp lý", "0.14 - 0.04 = ÷ ( 0.09 - 0.04 ) =", "2"], ["Dividend yield hợp lý", "0.09 - 0.04 = ÷ 1.04 =", ".05/1.04"]], kq: "P/B {1|2} lần, yield {2|%2}.", nho: "P/B thật thấp hơn P/B hợp lý là đang rẻ. Yield thật CAO hơn yield hợp lý mới là rẻ.",
      },
      {
        k: "ev", t: "EV, EV/EBITDA và giá cổ phiếu suy ra", en: "enterprise value, EV/EBITDA multiple", hay: 1,
        ct: "EV = vốn hoá + nợ + ưu đãi − tiền",
        de: "Bội số ngành 8 lần, EBITDA 150, nợ 400, ưu đãi 50, tiền 90, 25 triệu cổ.",
        b: [["EV = bội số × EBITDA", "8 × 150 =", "1200"], ["Vốn chủ: trừ nợ, trừ ưu đãi, CỘNG tiền", "- 400 - 50 + 90 =", "840"], ["Chia số cổ", "÷ 25 =", "33.6"]],
        kq: "Giá suy ra {3|2}.", nho: "Đi từ vốn hoá ra EV thì dấu ngược lại: cộng nợ, cộng ưu đãi, trừ tiền. EBITDA = EBIT + khấu hao.",
      },
      {
        k: "ev-fcff", t: "EV/EBITDA hợp lý từ FCFF", en: "justified EV/EBITDA",
        ct: "[FCFF₁ ÷ (WACC − g)] ÷ EBITDA",
        de: "Dự báo NĂM TỚI: EBITDA 200, khấu hao 50, thuế 30%, capex 60, vốn lưu động tăng 10. WACC 9%, g 4%.",
        b: [["EBIT sau thuế", "200 - 50 = × 0.7 =", "105"], ["FCFF: + khấu hao − capex − vốn lưu động", "+ 50 - 60 - 10 =", "85"], ["EV", "÷ ( 0.09 - 0.04 ) =", "1700"], ["Chia EBITDA", "÷ 200 =", "8.5"]], kq: "{4|1} lần.", nho: "",
      },
      {
        k: "norm", t: "EPS chuẩn hoá", en: "normalized EPS, average ROE × BVPS",
        de: "ROE bình quân 5 năm 12%, giá trị sổ sách mỗi cổ 25, giá 48.",
        b: [["EPS chuẩn hoá", "0.12 × 25 =", "3"], ["P/E chuẩn hoá", "1/x × 48 =", "16"]], kq: "EPS {1|2}, P/E {2|1} lần.", nho: "Cách kia: lấy trung bình EPS các năm.",
      },
      {
        k: "khac", t: "P/S, P/B, PEG, dividend yield", en: "price-to-sales, PEG ratio, dividend yield",
        de: "Giá 36, EPS 2.4, doanh thu mỗi cổ 30, cổ tức 0.9, tăng trưởng 10%.",
        b: [["P/E", "36 ÷ 2.4 =", "15"], ["PEG = P/E ÷ tăng trưởng (gõ 10)", "÷ 10 =", "1.5"], ["P/S", "36 ÷ 30 =", "1.2"], ["Dividend yield", "0.9 ÷ 36 =", ".025"]], kq: "PEG {2|2}; P/S {3|2}; yield {4|%1}.", nho: "P/S hợp lý = biên ròng × P/E hợp lý.",
      },
      {
        k: "mix", t: "Bội số gộp theo tỷ trọng doanh thu", en: "weighted peer multiple, sum of segments",
        de: "70% doanh thu ở ngành P/E 18, phần còn lại ở ngành P/E 28.",
        b: [["Bình quân gia quyền", "0.7 × 18 + ( 0.3 × 28 ) =", "21"]], kq: "{1|1} lần.", nho: "",
      },
      {
        k: "tv", t: "Đưa giá trị cuối theo P/E về hôm nay", en: "terminal value based on a P/E multiple",
        de: "EPS năm 5 dự báo 6, P/E 14, r 11%.",
        b: [["Giá năm 5", "6 × 14 =", "84"], ["Chia 1.11 mũ 5", "÷ ( 1.11 y^x 5 ) =", "84/1.11**5"]], kq: "{2|2}.", nho: "",
      },
    ],
  },
  {
    id: "equity-8", ten: "Financial Statement Forecasting in Equity Valuation", dang: [
      {
        k: "tv-pe", t: "Giá trị hôm nay từ doanh thu tương lai", en: "terminal value, net margin, P/E, required return", hay: 1,
        de: "Doanh thu năm 4 dự kiến 300, biên ròng 10%, P/E lúc đó 15, lợi nhuận yêu cầu 25%.",
        b: [["Lợi nhuận × P/E", "300 × 0.1 × 15 =", "450"], ["Chiết khấu 4 năm", "÷ ( 1.25 y^x 4 ) =", "450/1.25**4"]], kq: "{2|2}.", nho: "",
      },
      {
        k: "roi", t: "Bội số ROI và lợi suất năm", en: "return on investment multiple, annual required return",
        ct: "Lợi suất năm = bội số^(1/n) − 1",
        de: "Nhà đầu tư muốn gấp 8 lần sau 5 năm.",
        b: [["8 mũ 1/5, trừ 1", "8 y^x 5 1/x - 1 =", "8**.2-1"]], kq: "{1|%1} một năm.", nho: "Cách TVM: 1 [[+|-]] [[PV]], 8 [[FV]], 5 [[N]], [[CPT]][[I/Y]].",
      },
      {
        k: "post", t: "Post-money, pre-money, tỷ lệ sở hữu", en: "post-money valuation, pre-money valuation, fractional ownership", hay: 1,
        ct: "Post = giá trị cuối ÷ bội số ROI · Pre = post − vốn góp · Sở hữu = vốn góp ÷ post",
        de: "Doanh thu dự kiến 100, P/S 4, ROI 10 lần, góp mới 8.",
        b: [["Post-money", "100 × 4 ÷ 10 = STO 1", "40"], ["Pre-money", "- 8 =", "32"], ["Tỷ lệ sở hữu", "8 ÷ RCL 1 =", ".2"]], kq: "Post {1|0}, pre {2|0}, nhà đầu tư mới giữ {3|%1}.", nho: "Chia tỷ lệ theo POST-money.",
      },
      {
        k: "distress", t: "Có khả năng phá sản", en: "probability of distress, going-concern value, distress sale value", hay: 1,
        ct: "Giá trị hoạt động tiếp × (1 − p) + giá trị bán tháo (hiện tại) × p",
        de: "Hoạt động tiếp trị giá 500 hôm nay. Khốn khó (xác suất 25%) thì bán tháo được 360 sau vài năm; nhà đầu tư đòi ROI 2 lần.",
        b: [["Giá trị bán tháo đưa về hôm nay: ÷ ROI", "360 ÷ 2 =", "180"], ["Nhân xác suất, cất M1", "× 0.25 = STO 1", "45"], ["Cộng phần hoạt động tiếp", "0.75 × 500 + RCL 1 =", "420"]],
        kq: "{3|0}.", nho: "Lỗi hay gặp: quên đưa giá trị bán tháo về hiện tại. Nhiều kịch bản cũng bình quân theo xác suất như vậy.",
      },
      {
        k: "fcff-sgr", t: "FCFF, tăng trưởng và giá trị công ty", en: "FCFF from NOPAT, sustainable growth, firm value",
        ct: "FCFF = NOPAT − đầu tư thêm · g = (1 − FCFF ÷ NOPAT) × (NOPAT ÷ vốn đầu kỳ)",
        de: "NĂM TỚI: NOPAT 80, vốn lưu động tăng 12, tài sản dài hạn ròng tăng 20, vốn đầu kỳ 640. WACC 9%, nợ 300.",
        b: [["FCFF, cất M1", "80 - 12 - 20 = STO 1", "48"], ["Tỷ lệ tái đầu tư", "÷ 80 = +/- + 1 =", ".4"], ["× NOPAT ÷ vốn: g, cất M2", "× 80 ÷ 640 = STO 2", ".05"], ["WACC − g, cất M3", "0.09 - RCL 2 = STO 3", ".04"], ["FCFF ÷ (WACC − g) − nợ", "RCL 1 ÷ RCL 3 - 300 =", "900"]], kq: "g = {3|%1}; vốn chủ {5|0}.", nho: "Số liệu là của năm CUỐI dự báo (tính terminal value) thì FCFF × (1 + g) trước khi chia, rồi chiết khấu về hôm nay.",
      },
      {
        k: "sales", t: "Dự báo doanh thu, giá vốn, nhu cầu vốn", en: "market growth, market share, gross margin, financing needs", hay: 1,
        de: "Thị trường 2,000 tăng 5%; thị phần từ 8% lên 9%; biên gộp 40%.",
        b: [["Doanh thu mới", "2000 × 1.05 × 0.09 =", "189"], ["Giá vốn", "× 0.6 =", "113.4"], ["Tăng trưởng doanh thu", "189 ÷ ( 2000 × 0.08 ) - 1 =", "189/160-1"]], kq: "Doanh thu {1|0}, giá vốn {2|1}, tăng {3|%1}.", nho: "Thị phần tăng từ 8% lên 9% là tăng 1 ĐIỂM %, nhưng doanh thu tăng hơn 12% chỉ riêng vì thị phần.",
      },
      {
        k: "need", t: "Nhu cầu vốn thêm", en: "external financing needs, spontaneous liabilities",
        ct: "Tăng tài sản − tăng nợ tự phát sinh − lợi nhuận giữ lại",
        de: "Tài sản cần tăng 90, phải trả người bán tăng 25, lợi nhuận 60, trả cổ tức 20.",
        b: [["90 − 25 − (60 − 20)", "90 - 25 - 60 + 20 =", "25"]], kq: "Phải huy động thêm {1|0}.", nho: "Ra số âm là thừa tiền.",
      },
    ],
  },
  {
    id: "equity-9", ten: "Industry and Competitive Analysis", dang: [
      {
        k: "size", t: "Quy mô ngành và thị phần", en: "market size, market share",
        de: "Doanh thu hãng 45, thị phần 15%. Đối thủ bán 60.",
        b: [["Quy mô ngành = doanh thu ÷ thị phần", "45 ÷ 0.15 = STO 1", "300"], ["Thị phần đối thủ", "60 ÷ RCL 1 =", ".2"]], kq: "Ngành {1|0}; đối thủ {2|%1}.", nho: "",
      },
      { lk: "econ-1/hhi" }, { lk: "corp-5/roic" },
    ],
  },
  {
    id: "equity-10", ten: "Company Analysis: Past, Present, and Future", dang: [
      {
        k: "op", t: "Lợi nhuận hoạt động và đòn bẩy hoạt động", en: "operating profit, fixed and variable costs, operating leverage",
        ct: "Q × (P − VC) − FC",
        de: "Bán 10,000 cái, giá 25, biến đổi 15, cố định 60,000. Lượng bán tăng 10% thì sao?",
        b: [["Lợi nhuận hiện nay, cất M1", "25 - 15 = × 10000 - 60000 = STO 1", "40000"], ["Lượng 11,000", "25 - 15 = × 11000 - 60000 =", "50000"], ["Tăng bao nhiêu %", "÷ RCL 1 - 1 =", ".25"]], kq: "Từ {1|0} lên {2|0}: bán thêm 10%, lợi nhuận tăng {3|%0}.", nho: "Chi phí cố định càng lớn thì mức khuếch đại càng mạnh, cả lúc doanh số giảm.",
      },
      {
        k: "dfl", t: "Đòn bẩy tài chính (DFL)", en: "degree of financial leverage",
        ct: "%ΔNI ÷ %ΔOI = OI ÷ (OI − lãi vay)",
        de: "Operating income từ 80 lên 92, net income từ 40 lên 49.",
        b: [["%ΔOI, cất M1", "92 ÷ 80 - 1 = STO 1", ".15"], ["%ΔNI ÷ M1", "49 ÷ 40 - 1 = ÷ RCL 1 =", "1.5"]], kq: "DFL = {2|2}.", nho: "Cho OI và lãi vay thì dùng OI ÷ (OI − lãi vay).",
      },
      { lk: "corp-5/roic" }, { lk: "fsa-11/ccc" }, { lk: "equity-6/fcfe" },
    ],
  },
  {
    id: "equity-11", ten: "Equity Analyst Research Reports", dang: [
      {
        k: "target", t: "Lợi nhuận kỳ vọng từ giá mục tiêu", en: "price target, expected one-year appreciation",
        ct: "(Giá mục tiêu − giá) ÷ giá",
        de: "Giá 64, giá mục tiêu 76, cổ tức dự kiến 1.6.",
        b: [["Tăng giá kỳ vọng", "76 ÷ 64 - 1 =", "76/64-1"], ["Cộng cổ tức, nếu đề hỏi total return", "76 + 1.6 = ÷ 64 - 1 =", "77.6/64-1"]], kq: "Tăng giá {1|%2}; cả cổ tức {2|%2}.", nho: "Báo cáo phân tích thường chỉ tính phần tăng GIÁ.",
      },
    ],
  },
  {
    id: "equity-12", ten: "The Capital Asset Pricing Model, Market Model, and Other Factor-Based Equity Models", dang: [
      {
        k: "beta", t: "Beta của công ty chưa niêm yết: bỏ đòn bẩy, lắp đòn bẩy", en: "unlevered beta, relevered beta, comparable company",
        ct: "βu = βL ÷ [1 + (1 − t)D/E] rồi nhân [1 + (1 − t′)D′/E′]",
        de: "Công ty so sánh β 1.4, D/E 50%, thuế 30%. Công ty mình D/E 80%, thuế 25%.",
        b: [["Mẫu số của công ty so sánh, cất M1", "0.7 × 0.5 + 1 = STO 1", "1.35"], ["Hệ số của công ty mình, cất M2", "0.75 × 0.8 + 1 = STO 2", "1.6"], ["β ÷ M1 × M2", "1.4 ÷ RCL 1 × RCL 2 =", "1.4/1.35*1.6"]], kq: "β = {3|2}.", nho: "",
      },
      {
        k: "adj", t: "Adjusted beta rồi CAPM", en: "adjusted beta, raw beta, mean reversion toward 1.0",
        ct: "w × β thô + (1 − w) × 1",
        de: "β thô 1.45, trọng số ⅔ cho β thô và ⅓ cho 1, rf 3%, MRP 5.5%.",
        b: [["Adjusted beta", "1.45 × 2 + 1 = ÷ 3 =", "1.3"], ["CAPM", "× 5.5 + 3 =", "10.15"]], kq: "β {1|2}, r = {2|2}%.", nho: "Đề không cho trọng số thì dùng ⅔ và ⅓. Trọng số khác, ví dụ 0.6: 0.6 × 1.45 + 0.4.",
      },
      {
        k: "crp", t: "Phần bù rủi ro quốc gia", en: "country risk premium, sovereign spread",
        ct: "CRP = spread × σ cổ phiếu ÷ σ trái phiếu · r = rf + β(MRP + CRP)",
        de: "Spread 2.4%, σ cổ phiếu 30%, σ trái phiếu 20%, rf 4%, β 1.2, MRP 5%.",
        b: [["CRP", "2.4 × 30 ÷ 20 =", "3.6"], ["Cộng MRP, nhân β, cộng rf", "+ 5 = × 1.2 + 4 =", "14.32"]], kq: "CRP {1|2}%, r = {2|2}%.", nho: "CRP nằm TRONG ngoặc nhân với β.",
      },
      {
        k: "mrp", t: "Phần bù rủi ro thị trường nhìn về trước", en: "forward-looking equity risk premium",
        ct: "D₁ ÷ P₀ + g − rf",
        de: "Dividend yield dự phóng (D₁ ÷ P₀) của thị trường 2.2%, tăng trưởng 5.5%, rf 3%.",
        b: [["2.2 + 5.5 − 3", "2.2 + 5.5 - 3 =", "4.7"]], kq: "{1|1}%.", nho: "Cho cổ tức VỪA trả thì nhân (1 + g) trước khi chia giá.",
      },
      {
        k: "apt", t: "Mô hình nhiều nhân tố (APT)", en: "arbitrage pricing theory, multifactor model",
        de: "rf 3%. Nhân tố 1: β 1.1, phần bù 4%. Nhân tố 2: β 0.6, phần bù 2.5%.",
        b: [["Cộng từng β × phần bù", "1.1 × 4 + ( 0.6 × 2.5 ) + 3 =", "8.9"]], kq: "{1|2}%.", nho: "β âm thì bấm trừ ngoặc đó.",
      },
      { lk: "port-2/capm" },
    ],
  },
];
