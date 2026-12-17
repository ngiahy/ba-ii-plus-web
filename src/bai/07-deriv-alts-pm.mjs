// Derivatives (10), Alternative Investments (7), Portfolio (6 module). Đề mẫu TỰ VIẾT.
export const deriv = [
  {
    id: "deriv-1", ten: "Derivative Instrument and Derivative Market Features", dang: [
      {
        k: "settle", t: "Tiền thanh toán khi forward đáo hạn", en: "forward settlement, payoff to the long or short",
        ct: "Mua: (S − F) × số lượng · Bán: (F − S) × số lượng",
        de: "Bán kỳ hạn 1,000 cổ ở 62, đáo hạn giá 57.5.",
        b: [["Bên bán: (62 − 57.5) × 1,000", "62 - 57.5 = × 1000 =", "4500"]], kq: "Bên bán lời {1|0}, bên mua lỗ đúng bằng vậy.", nho: "",
      },
    ],
  },
  {
    id: "deriv-2", ten: "Forward Commitment and Contingent Claim Features and Instruments", dang: [
      {
        k: "call", t: "Call lúc đáo hạn: giá trị và lời lỗ", en: "value at expiration, profit, long call, short call", hay: 1,
        ct: "Giá trị = max(0, S − X) · Lời = giá trị − phí",
        de: "X = 50, phí 3, lúc đáo hạn S = 58.",
        b: [["Giá trị lúc đáo hạn", "58 - 50 =", "8"], ["Người mua lời", "- 3 =", "5"], ["Người bán: đổi dấu", "+/-", "-5"]], kq: "Mua call lời {2|0}, bán call {3|0}. Hoà vốn ở X + phí = 53.", nho: "S dưới X thì giá trị là 0 (đừng gõ số âm): người mua mất đúng phí 3.",
      },
      {
        k: "put", t: "Put lúc đáo hạn: giá trị và lời lỗ", en: "long put, short put, payoff versus profit", hay: 1,
        ct: "Giá trị = max(0, X − S) · Lời = giá trị − phí",
        de: "X = 50, phí 2.5, lúc đáo hạn S = 44.",
        b: [["Giá trị lúc đáo hạn", "50 - 44 =", "6"], ["Người mua lời", "- 2.5 =", "3.5"], ["Người bán", "+/-", "-3.5"]], kq: "Mua put lời {2|2}, bán put {3|2}. Hoà vốn ở X − phí = 47.5.", nho: "Đề hỏi «payoff / value» thì chưa trừ phí; hỏi «profit» thì trừ.",
      },
      {
        k: "margin", t: "Futures: lời lỗ ngày và margin call", en: "daily settlement, maintenance margin, margin call",
        de: "Mua 2 hợp đồng, mỗi hợp đồng 100 đơn vị, giá 75 xuống 71. Ký quỹ đầu 1,500, duy trì 1,200 mỗi hợp đồng.",
        b: [["Lỗ trong ngày", "71 - 75 = × 100 × 2 =", "-800"], ["Số dư: 2 × 1,500 trừ lỗ", "+ 3000 =", "2200"], ["Dưới 2,400 nên nộp lên lại mức ĐẦU", "+/- + 3000 =", "800"]], kq: "Nộp thêm {3|0}.", nho: "Nộp về mức initial margin, không phải chỉ lên mức maintenance.",
      },
    ],
  },
  {
    id: "deriv-3", ten: "Derivative Benefits, Risks, and Issuer and Investor Uses", dang: [
      {
        k: "roe", t: "Lợi nhuận trên tiền ký quỹ", en: "leverage, return on initial margin",
        de: "Futures giá 2,000, 50 đơn vị, ký quỹ 8,000. Giá lên 2,050.",
        b: [["Lời bằng tiền", "2050 - 2000 = × 50 =", "2500"], ["Chia ký quỹ", "÷ 8000 =", ".3125"], ["So với mua thẳng", "50 ÷ 2000 =", ".025"]], kq: "{2|%2} so với {3|%1} nếu mua thẳng.", nho: "",
      },
    ],
  },
  {
    id: "deriv-4", ten: "Arbitrage, Replication, and the Cost of Carry in Pricing Derivatives", dang: [
      {
        k: "f0", t: "Giá kỳ hạn khi không có cổ tức, chi phí", en: "forward price, no-arbitrage, implied risk-free rate",
        ct: "F₀ = S₀ × (1 + r)^T · r = (F₀ ÷ S₀)^(1/T) − 1",
        de: "S₀ = 80, r = 5%, T = 9 tháng. Rồi hỏi ngược: kỳ hạn 1.5 năm giá 87, lãi suất ngầm định?",
        b: [["1.05 mũ 0.75, nhân 80", "1.05 y^x 0.75 × 80 =", "80*1.05**.75"], ["Ngược lại: 87 ÷ 80, mũ 1/1.5, trừ 1", "87 ÷ 80 = y^x 1.5 1/x - 1 =", "(87/80)**(1/1.5)-1"]], kq: "F₀ = {1|2}; lãi suất ngầm định {2|%2}.", nho: "Ghép liên tục: S₀ × e^(rT). Luỹ thừa trước, nhân sau.",
      },
      {
        k: "carry", t: "Có cổ tức hoặc chi phí lưu kho", en: "present value of income and costs, cost of carry",
        ct: "F₀ = [S₀ − PV(thu nhập) + PV(chi phí)] × (1 + r)^T",
        de: "S₀ = 80, cổ tức 1.5 sau 6 tháng, r = 5%, kỳ hạn 1 năm.",
        b: [["PV cổ tức", "1.5 ÷ ( 1.05 y^x 0.5 ) =", "1.5/1.05**.5"], ["80 trừ số đó", "+/- + 80 =", "80-1.5/1.05**.5"], ["Nhân 1.05", "× 1.05 =", "(80-1.5/1.05**.5)*1.05"]], kq: "{3|2}.", nho: "Chi phí lưu kho thì cộng PV thay vì trừ. Suy ngược S₀: F₀ ÷ (1 + r)^T + PV thu nhập − PV chi phí.",
      },
      {
        k: "cc", t: "Carry theo tỷ lệ, ghép liên tục", en: "continuous compounding, dividend yield, convenience yield",
        ct: "F₀ = S₀ × e^[(r + c − i)T]",
        de: "Chỉ số 4,000, r 4%, dividend yield 1.5%, T = 3 tháng.",
        b: [["(r − i) × T", "0.04 - 0.015 = × 0.25 =", ".00625"], ["e mũ, nhân 4,000", "e^x × 4000 =", "4000*Math.exp(.00625)"]], kq: "{2|2}.", nho: "Hàng hoá: cộng chi phí lưu kho c, trừ convenience yield.",
      },
      {
        k: "fx", t: "Tỷ giá kỳ hạn, ghép liên tục", en: "foreign exchange forward, interest rate differential",
        ct: "F(f/d) = S(f/d) × e^[(r_f − r_d)T]",
        de: "USD/EUR 1.1000, r USD 4.5%, r EUR 2.5%, 6 tháng.",
        b: [["Chênh lệch lãi × T", "0.045 - 0.025 = × 0.5 =", ".01"], ["e mũ, nhân spot", "e^x × 1.1 =", "1.1*Math.exp(.01)"]], kq: "{2|4}.", nho: "Lãi của đồng viết TRÊN trừ lãi của đồng viết DƯỚI.",
      },
      {
        k: "arb", t: "Lời arbitrage khi giá kỳ hạn lệch", en: "arbitrage profit, cash-and-carry",
        de: "S₀ = 80, r = 5%, 1 năm, thị trường báo giá kỳ hạn 86.",
        b: [["Giá đúng", "80 × 1.05 =", "84"], ["86 trừ giá đúng", "+/- + 86 =", "2"]], kq: "Lời {2|2} lúc đáo hạn: vay tiền mua tài sản, bán kỳ hạn.", nho: "",
      },
    ],
  },
  {
    id: "deriv-5", ten: "Pricing and Valuation of Forward Contracts and for an Underlying with Varying Maturities", dang: [
      {
        k: "vt", t: "Giá trị hợp đồng kỳ hạn giữa chừng", en: "mark-to-market value of a forward during its life",
        ct: "Vₜ (bên mua) = Sₜ − F₀ ÷ (1 + r)^(T − t)",
        de: "F₀ = 84, r = 5%, còn 4 tháng, giá nay 88.",
        b: [["PV của giá kỳ hạn", "84 ÷ ( 1.05 y^x ( 4 ÷ 12 ) ) =", "84/1.05**(1/3)"], ["Giá nay trừ đi", "+/- + 88 =", "88-84/1.05**(1/3)"]], kq: "Bên mua lời {2|2}; bên bán đổi dấu.", nho: "Dùng thời gian CÒN LẠI, không phải kỳ hạn ban đầu. Còn cổ tức sắp trả thì trừ PV của nó khỏi Sₜ.",
      },
      { lk: "fixed-9/ifr" },
      {
        k: "fra", t: "Forward rate theo tháng và thanh toán FRA", en: "forward rate agreement, implied forward rate 3m3m, net payment",
        ct: "Thanh toán = (MRR − lãi FRA) × notional × kỳ ÷ (1 + MRR × kỳ)",
        de: "MRR 3 tháng 4%, 6 tháng 4.4% (lãi đơn, mỗi quý 90/360). Đến ngày thanh toán MRR 3 tháng là 5.25%, notional 10 triệu.",
        b: [["Hệ số 6 tháng", "0.044 × 180 ÷ 360 + 1 =", "1.022"], ["Chia hệ số 3 tháng, trừ 1, × 4: lãi FRA, cất M1", "÷ 1.01 - 1 = × 4 = STO 1", "(1.022/1.01-1)*4"], ["Chênh lệch × notional × 1/4", "0.0525 - RCL 1 = × 10000000 ÷ 4 = STO 2", "(.0525-(1.022/1.01-1)*4)*2500000"], ["Chiết khấu 3 tháng ở 5.25%, cất M3", "0.0525 ÷ 4 + 1 = STO 3", "1.013125"], ["Số tiền bên mua nhận", "RCL 2 ÷ RCL 3 =", "(.0525-(1.022/1.01-1)*4)*2500000/1.013125"]], kq: "Lãi FRA {2|%2}; bên mua (trả cố định) nhận {5|0}.", nho: "MRR thấp hơn lãi FRA thì bên mua phải trả. Trả ở ĐẦU kỳ nên mới phải chiết khấu.",
      },
      {
        k: "fxv", t: "Giá trị hợp đồng kỳ hạn ngoại tệ giữa chừng", en: "mark-to-market value of an FX forward",
        ct: "Vₜ = Sₜ − F₀ × e^[−(r_f − r_d)(T − t)]",
        de: "Mua kỳ hạn EUR ở 1.1200 USD. Còn 3 tháng, spot 1.1350, r USD 4.5%, r EUR 2.5% (liên tục).",
        b: [["−(chênh lệch lãi × thời gian còn lại)", "0.045 - 0.025 = × 0.25 = +/-", "-.005"], ["e mũ, nhân F₀", "e^x × 1.12 =", "1.12*Math.exp(-.005)"], ["Spot trừ đi", "+/- + 1.135 =", "1.135-1.12*Math.exp(-.005)"]], kq: "Bên mua lời {3|4} USD mỗi EUR.", nho: "r_f là lãi của đồng viết TRÊN (USD trong USD/EUR).",
      },
      {
        k: "boot", t: "Tìm spot rate từ giá trái phiếu (bootstrapping)", en: "bootstrapping zero rates, discount factor",
        de: "Trái phiếu 1 năm coupon 2% giá 99. Trái phiếu 2 năm coupon 3% giá 98.5 (trả hằng năm).",
        b: [["z₁ = 102 ÷ 99 − 1; cất 1 + z₁ vào M1", "102 ÷ 99 = STO 1 - 1 =", "102/99-1"], ["Giá 2 năm trừ PV coupon đầu", "98.5 - ( 3 ÷ RCL 1 ) =", "98.5-3/(102/99)"], ["103 ÷ số đó, căn bậc 2, trừ 1", "1/x × 103 = √x - 1 =", "Math.sqrt(103/(98.5-3*99/102))-1"]], kq: "z₁ = {1|%3}, z₂ = {3|%3}.", nho: "Năm thứ 3 làm tiếp y như vậy: trừ PV hai coupon đầu (chiết khấu bằng z₁, z₂), rồi căn bậc 3. Discount factor = 1 ÷ (1 + z)^n.",
      },
    ],
  },
  {
    id: "deriv-6", ten: "Pricing and Valuation of Futures Contracts", dang: [
      {
        k: "bpv", t: "Interest rate futures: giá, giá trị 1 bp, lời lỗ", en: "short-term interest rate futures, contract basis point value (BPV)",
        ct: "Giá = 100 − MRR kỳ hạn · BPV = notional × 0.01% × kỳ",
        de: "Giá futures 95.6, notional 1 triệu, kỳ 3 tháng. Bán 4 hợp đồng, sau đó giá còn 95.35.",
        b: [["MRR kỳ hạn", "100 - 95.6 =", "4.4"], ["BPV: 1 triệu × 0.0001 × 0.25, cất M1", "1000000 × 0.0001 × 0.25 = STO 1", "25"], ["Giá giảm bao nhiêu bp", "95.6 - 95.35 = × 100 =", "25"], ["Lời của 4 hợp đồng bán", "× RCL 1 × 4 =", "2500"]], kq: "MRR {1|2}%, mỗi bp trị giá {2|0}, bên bán lời {4|0}.", nho: "Lãi suất tăng thì giá futures giảm: người BÁN futures lời.",
      },
      { lk: "deriv-4/f0" }, { lk: "deriv-2/margin" },
    ],
  },
  {
    id: "deriv-7", ten: "Pricing and Valuation of Interest Rate and Other Swaps", dang: [
      {
        k: "settle", t: "Khoản thanh toán mỗi kỳ và giá trị swap", en: "periodic settlement value, swap mark-to-market, fixed-rate payer",
        ct: "(MRR − lãi cố định) × notional × kỳ; giá trị = khoản hôm nay + PV các khoản còn lại",
        de: "Bên trả cố định 3.2%, notional 50 triệu, kỳ 6 tháng. Hôm nay thanh toán theo MRR 4.1%; khoản cuối sau 6 tháng dự kiến theo MRR 4.4%, chiết khấu cũng ở 4.4%.",
        b: [["Khoản hôm nay (triệu), cất M1", "0.041 - 0.032 = × 50 × 0.5 = STO 1", ".225"], ["Khoản cuối", "0.044 - 0.032 = × 50 × 0.5 =", ".3"], ["Đưa về hôm nay, cộng M1", "÷ ( 0.044 ÷ 2 + 1 ) + RCL 1 =", ".3/1.022+.225"]], kq: "Hôm nay nhận {1|3} triệu; giá trị swap {3|3} triệu cho bên trả cố định.", nho: "Bên nhận cố định đổi dấu. Lãi suất tăng thì bên TRẢ cố định lời.",
      },
      {
        k: "par", t: "Par swap rate", en: "par swap rate, spot rates",
        ct: "(1 − DF_N) ÷ Σ DF",
        de: "Spot 1 và 2 năm: 3%, 3.6%.",
        b: [["DF năm 1, cất M1", "1.03 1/x STO 1", "1/1.03"], ["DF năm 2, cất M2, cộng vào M1", "1.036 x² 1/x STO 2 STO + 1", "1/1.036**2"], ["(1 − M2) ÷ M1", "1 - RCL 2 = ÷ RCL 1 =", "(1-1/1.036**2)/(1/1.03+1/1.036**2)"]], kq: "{3|%3}.", nho: "Cùng cách tính với par rate của trái phiếu (Fixed Income module 9).",
      },
      {
        k: "cost", t: "Tổng chi phí vay sau khi dùng swap", en: "net borrowing cost, floating-rate loan plus swap",
        ct: "spread + lãi cố định của swap",
        de: "Vay MRR + 130 bps, swap trả cố định 3.4% nhận MRR.",
        b: [["MRR triệt tiêu: 1.3 + 3.4", "1.3 + 3.4 =", "4.7"]], kq: "{1|2}% cố định.", nho: "",
      },
    ],
  },
  {
    id: "deriv-8", ten: "Pricing and Valuation of Options", dang: [
      {
        k: "time", t: "Exercise value và time value trước đáo hạn", en: "exercise value, time value, lower bound",
        ct: "Exercise value của call = max(0, S − X ÷ (1 + r)^(T − t)) · Time value = giá − exercise value",
        de: "Call giá 6, S = 54, X = 50, r = 4%, còn 6 tháng.",
        b: [["PV của giá thực hiện", "50 ÷ ( 1.04 y^x 0.5 ) =", "50/1.04**.5"], ["S trừ đi: exercise value", "+/- + 54 =", "54-50/1.04**.5"], ["Giá quyền chọn trừ đi: time value", "+/- + 6 =", "6-54+50/1.04**.5"]], kq: "Exercise value {2|2}, time value {3|2}.", nho: "Put thì đổi vế: PV(X) − S. Đây cũng là cận dưới của giá quyền chọn châu Âu; cận trên của call là S, của put là X (châu Âu: PV của X).",
      },
    ],
  },
  {
    id: "deriv-9", ten: "Option Replication Using Put–Call Parity", dang: [
      {
        k: "pcp", t: "Put–call parity", en: "put–call parity, protective put, fiduciary call",
        ct: "S₀ + p₀ = c₀ + X ÷ (1 + r)^T",
        de: "S₀ = 52, c₀ = 5, X = 50, r = 4%, T = 0.5. Tìm put.",
        b: [["PV(X)", "50 ÷ ( 1.04 y^x 0.5 ) =", "50/1.04**.5"], ["Cộng call, trừ giá cổ phiếu", "+ 5 - 52 =", "5+50/1.04**.5-52"]], kq: "p₀ = {2|2}.", nho: "Tìm call: c = p + S − PV(X). Tìm S: S = c + PV(X) − p. Nhớ một câu: cổ phiếu + put = call + trái phiếu.",
      },
      {
        k: "pcfp", t: "Put–call forward parity", en: "put–call forward parity",
        ct: "F₀ ÷ (1 + r)^T + p₀ = c₀ + X ÷ (1 + r)^T",
        de: "F₀ = 53, X = 50, c₀ = 5, r = 4%, T = 1. Tìm put.",
        b: [["PV của (X − F)", "50 - 53 = ÷ 1.04 =", "-3/1.04"], ["Cộng call", "+ 5 =", "5-3/1.04"]], kq: "p₀ = {2|2}.", nho: "Tìm F: F = (c − p) × (1 + r)^T + X.",
      },
      {
        k: "firm", t: "Giá trị công ty nhìn như quyền chọn", en: "firm value as options, equity as a call",
        ct: "V₀ = c₀ + PV(nợ) − p₀",
        de: "Equity (call) 45, put 3, nợ zero-coupon 80 đáo hạn sau 2 năm, r 4%.",
        b: [["PV nợ phi rủi ro", "80 ÷ 1.04 x² =", "80/1.04**2"], ["Cộng call, trừ put", "+ 45 - 3 =", "42+80/1.04**2"]], kq: "V₀ = {2|2}.", nho: "",
      },
    ],
  },
  {
    id: "deriv-10", ten: "Valuing a Derivative Using a One-Period Binomial Model", dang: [
      {
        k: "rn", t: "Giá quyền chọn bằng xác suất trung tính rủi ro", en: "risk-neutral probability, one-period binomial model",
        ct: "π = (1 + r − R_d) ÷ (R_u − R_d) · c₀ = [π × c_u + (1 − π) × c_d] ÷ (1 + r)",
        de: "S₀ = 50, lên 60 (R_u 1.2) hoặc xuống 45 (R_d 0.9), r = 5%. Call X = 52, put X = 52.",
        b: [["π, cất M1", "1.05 - 0.9 = ÷ ( 1.2 - 0.9 ) = STO 1", ".5"], ["Call: c_u = 8, c_d = 0", "RCL 1 × 8 ÷ 1.05 =", "4/1.05"], ["Put: p_u = 0, p_d = 7", "1 - RCL 1 = × 7 ÷ 1.05 =", "3.5/1.05"]], kq: "π = {1|2}, call {2|2}, put {3|2}.", nho: "Xác suất tăng giá THẬT đề cho là thông tin thừa.",
      },
      {
        k: "h", t: "Hedge ratio", en: "hedge ratio, risk-free portfolio",
        ct: "h = (c_u − c_d) ÷ (S_u − S_d)",
        de: "Giá lên 60 thì call 8, xuống 45 thì call 0.",
        b: [["(8 − 0) ÷ (60 − 45)", "8 ÷ ( 60 - 45 ) =", "8/15"]], kq: "Mỗi call bán ra thì giữ {1|4} cổ.", nho: "Put có hedge ratio âm: mua put thì mua cổ phiếu.",
      },
      { lk: "quant-4/opt" },
    ],
  },
];

export const alts = [
  {
    id: "alts-1", ten: "Alternative Investment Features, Methods, and Structures", dang: [
      {
        k: "hurdle", t: "Phí thưởng: hard hurdle và catch-up", en: "hard hurdle, soft hurdle, catch-up clause, performance fee",
        ct: "Hard: p × (r − r_h) · Catch-up: r_cu + p × (r − r_h − r_cu)",
        de: "Quỹ lời 15%, hurdle 6%, phí thưởng 20%, catch-up 1.5%.",
        b: [["Hard hurdle", "15 - 6 = × 0.2 =", "1.8"], ["Có catch-up", "15 - 6 - 1.5 = × 0.2 + 1.5 =", "3"], ["Soft hurdle: 20% trên TOÀN BỘ", "15 × 0.2 =", "3"]], kq: "{1|2}%, {2|2}%, {3|2}%.", nho: "Catch-up đầy đủ = hurdle × p ÷ (1 − p) = 6 × 0.2 ÷ 0.8 = 1.5: khi đó bằng đúng soft hurdle.",
      },
    ],
  },
  {
    id: "alts-2", ten: "Alternative Investment Performance and Returns", dang: [
      {
        k: "fee", t: "Lợi nhuận ròng, phí tính độc lập trên tài sản cuối kỳ", en: "management fee, incentive fee, calculated independently, year-end AUM",
        ct: "Phí = P₁ × r_m + (P₁ − P₀) × p",
        de: "Quỹ 100 triệu, lời gộp 25%, phí «2 and 20» trên tài sản cuối năm, hai phí tính riêng.",
        b: [["Phí quản lý: 125 × 2%, cất M1", "125 × 0.02 = STO 1", "2.5"], ["Phí thưởng: 25 × 20%", "25 × 0.2 =", "5"], ["Tổng phí", "+ RCL 1 =", "7.5"], ["Lời còn lại của nhà đầu tư", "+/- + 25 =", "17.5"]], kq: "Phí {3|2} triệu, lợi nhuận ròng {4|2}%.", nho: "Phí trên tài sản ĐẦU năm thì bước 1 là 100 × 2%. Đọc kỹ chỗ này trước khi bấm.",
      },
      {
        k: "fee-net", t: "Phí thưởng tính SAU phí quản lý, có hurdle", en: "incentive fee net of management fee, hard hurdle", hay: 1,
        ct: "Phí thưởng = [P₁ − phí quản lý − P₀(1 + r_h)] × p",
        de: "Quỹ 100 triệu, lời gộp 25%, phí 2% cuối năm, hard hurdle 6%, phí thưởng 20% sau phí quản lý.",
        b: [["Phí quản lý, cất M1", "125 × 0.02 = STO 1", "2.5"], ["Phần vượt hurdle: 125 − phí − 106", "125 - RCL 1 - 106 =", "16.5"], ["× 20%: phí thưởng, cất M2", "× 0.2 = STO 2", "3.3"], ["Lời ròng: 25 − M1 − M2", "25 - RCL 1 - RCL 2 =", "19.2"]], kq: "Phí thưởng {3|2}, nhà đầu tư lời {4|2}%.", nho: "Không có hurdle thì thay 106 bằng 100. Soft hurdle: đã vượt 6% thì cũng dùng 100. Bước 2 ra số âm thì phí thưởng bằng 0.",
      },
      {
        k: "hwm", t: "High-water mark", en: "high-water mark, second-year fee", hay: 1,
        ct: "Phí = P × r_m + max[0, (P(1 − r_m) − đỉnh cũ) × p]",
        de: "Đỉnh cũ (sau phí) 117.5. Năm nay quỹ từ 108 lên 128. Phí quản lý 2% cuối năm, phí thưởng 20% tính sau phí quản lý.",
        b: [["Phí quản lý, cất M1", "128 × 0.02 = STO 1", "2.56"], ["Vượt đỉnh (sau phí quản lý) × 20%, cất M2", "128 - RCL 1 - 117.5 = × 0.2 = STO 2", "1.588"], ["Tài sản sau phí", "128 - RCL 1 - RCL 2 =", "123.852"], ["Lợi nhuận của nhà đầu tư", "÷ 108 - 1 =", "123.852/108-1"]], kq: "Phí {=4.148|2} triệu, lợi nhuận ròng {4|%2}.", nho: "Đề nói hai phí tính RIÊNG (independently) thì bỏ «− M1» ở bước 2. Chưa vượt đỉnh cũ thì phí thưởng bằng 0, nhưng phí quản lý vẫn thu.",
      },
      {
        k: "waterfall", t: "Chia tiền theo waterfall: hoàn vốn, preferred return, catch-up, 80/20", en: "distribution waterfall, preferred return, full catch-up, carried interest",
        ct: "Catch-up đầy đủ = preferred return × p ÷ (1 − p)",
        de: "Góp 200, sau 3 năm bán được 300. Preferred return 7% một năm (lãi đơn), catch-up đầy đủ, carried interest 20%.",
        b: [["LP nhận preferred return, cất M1", "200 × 0.07 × 3 = STO 1", "42"], ["GP nhận catch-up, cất M2", "× 0.2 ÷ 0.8 = STO 2", "10.5"], ["Còn lại sau khi hoàn vốn 200", "300 - 200 - RCL 1 - RCL 2 =", "47.5"], ["GP được 20% phần còn lại + catch-up", "× 0.2 + RCL 2 =", "20"]], kq: "GP {4|1}, LP {=280|0}. GP được đúng 20% của tổng lời 100.", nho: "Hard hurdle, không có catch-up: GP chỉ được 20% × (100 − 42) = 11.6. Ghép lãi thì preferred return = 200 × (1.07³ − 1).",
      },
      {
        k: "deal", t: "Carried interest từng thương vụ hay cả quỹ, clawback", en: "deal-by-deal (American) versus whole-of-fund (European) waterfall, clawback",
        de: "Ba thương vụ: lời 30, lời 20, lỗ 15. Carried interest 20%, đã vượt hurdle.",
        b: [["Cả quỹ: 20% lời ròng, cất M1", "30 + 20 - 15 = × 0.2 = STO 1", "7"], ["Từng thương vụ: chỉ tính các vụ lời", "30 + 20 = × 0.2 =", "10"], ["Có clawback: GP trả lại phần thừa", "- RCL 1 =", "3"]], kq: "Cả quỹ {1|1}; từng thương vụ {2|1}; clawback {3|1}.", nho: "Có clawback thì cuối cùng GP vẫn chỉ giữ {1|1}.",
      },
      {
        k: "fof", t: "Quỹ của các quỹ (fund of funds)", en: "fund of funds, two layers of fees",
        de: "Quỹ con lời ròng 11%. Fund of funds thu 1% quản lý và 10% thưởng, tính riêng, trên tài sản đầu năm.",
        b: [["Phí thưởng 10% của 11", "11 × 0.1 =", "1.1"], ["11 trừ hai khoản phí", "+/- + 11 - 1 =", "8.9"]], kq: "{2|2}%.", nho: "",
      },
      {
        k: "moic", t: "MOIC và IRR của quỹ PE", en: "multiple of invested capital, internal rate of return",
        ct: "MOIC = (đã thu + giá trị còn lại) ÷ (vốn góp − phí quản lý và chi phí quỹ)",
        de: "Góp 50 ở năm 0 và 30 cuối năm 1, trong đó 5 là phí quản lý và chi phí quỹ. Nhận 40 cuối năm 3 và 100 cuối năm 5, hết.",
        b: [["MOIC: mẫu số trừ phí", "40 + 100 = ÷ ( 50 + 30 - 5 ) =", "140/75"], ["Mở CF, xoá số cũ", "CF CLR_WORK"], ["Năm 0 và 1 (góp đủ, không trừ phí)", "50 +/- ENTER ↓ 30 +/- ENTER"], ["Năm 2 bằng 0", "↓ ↓ 0 ENTER"], ["Năm 3", "↓ ↓ 40 ENTER"], ["Năm 4 bằng 0, năm 5 nhận 100", "↓ ↓ 0 ENTER ↓ ↓ 100 ENTER"], ["IRR", "IRR CPT", "irr([-50,-30,0,40,0,100])*100"]], kq: "MOIC {1|2} lần, IRR {7|2}%.", nho: "MOIC không tính tới thời gian, IRR thì có. Đề không nói tới phí thì mẫu số là tổng vốn đã góp.",
      },
      {
        k: "lev", t: "Lợi nhuận có đòn bẩy", en: "leveraged return, borrowed funds",
        ct: "r + (Vay ÷ Vốn) × (r − lãi vay)",
        de: "Vốn 40 triệu, vay 60 triệu lãi 5%, tài sản lời 8%.",
        b: [["60 ÷ 40 × (8 − 5) + 8", "60 ÷ 40 × ( 8 - 5 ) + 8 =", "12.5"]], kq: "{1|2}%.", nho: "Tài sản lời ít hơn lãi vay (dưới 5%) thì đòn bẩy làm lỗ thêm.",
      },
      {
        k: "pe-fee", t: "Phí quỹ PE trên vốn cam kết", en: "committed capital, unrealized gains",
        de: "Cam kết 200 triệu, mới góp 120. Phí quản lý 1.5% trên vốn cam kết. Lời đã hiện thực 30, phí thưởng 20%.",
        b: [["Phí quản lý trên CAM KẾT", "200 × 0.015 =", "3"], ["Cộng thưởng trên lời ĐÃ hiện thực", "+ ( 30 × 0.2 ) =", "9"]], kq: "{2|2} triệu.", nho: "Phần lời chưa bán (unrealized) chưa tính thưởng.",
      },
      {
        k: "1or30", t: "Phí kiểu «1 or 30»", en: "either/or fee structure, 1 or 30",
        ct: "max(1% × tài sản, 30% × alpha × tài sản)",
        de: "Tài sản 250 triệu, lời 11%, benchmark 7%.",
        b: [["1% tài sản", "250 × 0.01 =", "2.5"], ["30% của alpha", "0.11 - 0.07 = × 250 × 0.3 =", "3"]], kq: "Lấy số lớn hơn: {2|2} triệu.", nho: "",
      },
    ],
  },
  { id: "alts-3", ten: "Investments in Private Capital: Equity and Debt", dang: [{ lk: "alts-4/ltv" }, { lk: "alts-2/lev" }] },
  {
    id: "alts-4", ten: "Real Estate and Infrastructure", dang: [
      {
        k: "ltv", t: "LTV khi giá tài sản giảm", en: "loan-to-value ratio, covenant, additional collateral",
        de: "Toà nhà giảm còn 80 triệu, nợ vay 62 triệu, ngân hàng chỉ cho LTV tối đa 70%.",
        b: [["LTV hiện nay", "62 ÷ 80 =", ".775"], ["Phải trả bớt để về 70%", "62 - ( 0.7 × 80 ) =", "6"]], kq: "LTV {1|%1}, phải trả bớt {2|1} triệu.", nho: "",
      },
      { lk: "alts-2/lev" },
    ],
  },
  {
    id: "alts-5", ten: "Natural Resources", dang: [
      {
        k: "carry", t: "Giá kỳ hạn hàng hoá", en: "commodity forward, storage cost, convenience yield",
        ct: "F₀ = S₀ × e^[(r + c − i)T]",
        de: "Giá giao ngay 75, r 4%, lưu kho 2%, convenience yield 3.5%, 6 tháng.",
        b: [["(r + c − i) × T", "0.04 + 0.02 - 0.035 = × 0.5 =", ".0125"], ["e mũ, nhân 75", "e^x × 75 =", "75*Math.exp(.0125)"]], kq: "{2|2}: cao hơn giao ngay là contango.", nho: "Convenience yield lớn hơn r + c thì kỳ hạn thấp hơn giao ngay: backwardation.",
      },
    ],
  },
  {
    id: "alts-6", ten: "Hedge Funds", dang: [
      { lk: "alts-2/1or30" },
      { lk: "alts-2/fee" }, { lk: "alts-2/hwm" },
    ],
  },
  { id: "alts-7", ten: "Introduction to Digital Assets", dang: [] },
];

export const pm = [
  {
    id: "port-1", ten: "Portfolio Risk and Return: Part I", dang: [
      { lk: "quant-5/corr" },
      { lk: "quant-8/sd2" },
      { lk: "quant-8/sd-cov" },
      { lk: "quant-5/sd" },
      { lk: "quant-1/req" },
      {
        k: "util", t: "Hàm thoả dụng và certainty equivalent", en: "investor utility, risk aversion coefficient",
        ct: "U = E(r) − ½ × A × σ²",
        de: "Lợi nhuận kỳ vọng 12%, σ 18%, A = 3.",
        b: [["½ × A × σ²", "0.18 x² × 3 ÷ 2 =", ".0486"], ["E(r) trừ đi", "+/- + 0.12 =", ".0714"]], kq: "U = {2|%2}: tương đương một khoản phi rủi ro lãi {2|%2}.", nho: "BẮT BUỘC dùng số thập phân (0.18), không dùng 18. Chọn phương án có U lớn nhất.",
      },
      {
        k: "cov-nguoc", t: "Từ σ danh mục suy ra covariance, correlation", en: "solve for covariance or correlation",
        de: "50% / 50%, σ 20% và 14%, σ danh mục 13%.",
        b: [["w₁σ₁ và w₂σ₂ là 10 và 7", "13 x² - 10 x² - 7 x² =", "20"], ["Chia 2 × 10 × 7: correlation", "÷ 2 ÷ 10 ÷ 7 =", "1/7"], ["Nhân σ₁σ₂: covariance", "× 20 × 14 =", "40"]], kq: "ρ = {2|2}, covariance {3|2} (%²).", nho: "",
      },
      {
        k: "sd3", t: "Độ lệch chuẩn danh mục ba tài sản", en: "three-asset portfolio, correlation matrix",
        ct: "√[Σ(wσ)² + 2Σ ρ × (wσ)ᵢ(wσ)ⱼ]",
        de: "Tỷ trọng 50% / 30% / 20%, σ 20%, 10%, 20%. ρ₁₂ 0.3, ρ₁₃ 0.5, ρ₂₃ 0.1.",
        b: [["w₁σ₁, cất M1", "0.5 × 20 = STO 1", "10"], ["w₂σ₂, cất M2", "0.3 × 10 = STO 2", "3"], ["w₃σ₃, cất M3", "0.2 × 20 = STO 3", "4"], ["Tổng ba bình phương, cất M4", "RCL 1 x² + RCL 2 x² + RCL 3 x² = STO 4", "125"], ["Ba cặp ρ × M × M", "0.3 × RCL 1 × RCL 2 + ( 0.5 × RCL 1 × RCL 3 ) + ( 0.1 × RCL 2 × RCL 3 ) =", "30.2"], ["× 2, cộng M4, căn", "× 2 + RCL 4 = √x", "Math.sqrt(185.4)"]],
        kq: "σ = {6|2}%.", nho: "Cho covariance thay vì ρ thì mỗi cặp là w × w × Cov.",
      },
      {
        k: "moi", t: "Có nên thêm tài sản mới vào danh mục?", en: "adding a new asset, Sharpe ratio condition",
        ct: "Nên thêm khi E(R mới) > rf + (σ mới × ρ ÷ σ_p) × [E(R_p) − rf]",
        de: "Danh mục lời 10%, σ 15%, rf 3%. Tài sản mới σ 25%, ρ với danh mục 0.4, lợi nhuận kỳ vọng 9%.",
        b: [["Mức tối thiểu tài sản mới phải đạt", "25 × 0.4 ÷ 15 × ( 10 - 3 ) + 3 =", "3+25*.4/15*7"]], kq: "Cần hơn {1|2}%; tài sản mới lời 9% nên NÊN thêm.", nho: "Cách khác: Sharpe của tài sản mới phải lớn hơn Sharpe danh mục × ρ.",
      },
      {
        k: "fxsd", t: "Rủi ro của tài sản nước ngoài tính bằng tiền nhà", en: "domestic-currency volatility of a foreign asset",
        ct: "√(σ bản tệ² + σ tỷ giá² + 2ρ × σ bản tệ × σ tỷ giá)",
        de: "Trái phiếu Mỹ σ 5% bằng USD, tỷ giá σ 8%, correlation 0.25.",
        b: [["Tỷ trọng cả hai là 100%", "5 x² + 8 x² + ( 2 × 0.25 × 5 × 8 ) =", "109"], ["Căn", "√x", "Math.sqrt(109)"]], kq: "σ = {2|2}%.", nho: "Lợi nhuận thì nhân hai hệ số (1 + r)(1 + tỷ giá) − 1.",
      },
      { lk: "quant-8/nts" }, { lk: "quant-8/cal" }, { lk: "quant-2/fx-pct" },
    ],
  },
  {
    id: "port-2", ten: "Portfolio Risk and Return: Part II", dang: [
      {
        k: "capm", t: "CAPM", en: "expected return using the CAPM, security market line", hay: 1,
        ct: "E(R) = rf + β × [E(Rm) − rf]",
        de: "rf 3%, β 1.3, lợi nhuận thị trường 9%.",
        b: [["Phần bù thị trường", "9 - 3 =", "6"], ["Nhân β, cộng rf", "× 1.3 + 3 =", "10.8"]], kq: "{2|2}%.", nho: "Phân biệt «market return» (phải trừ rf) với «market risk premium» (đã trừ rồi). Đề cho dòng tiền thì lấy kết quả này làm lãi suất chiết khấu trong bảng CF.",
      },
      {
        k: "capm-nguoc", t: "Suy ngược β, phần bù, lợi nhuận thị trường", en: "solve for beta, market risk premium", hay: 1,
        de: "E(R) 12%, rf 4%, lợi nhuận thị trường 9%.",
        b: [["β = (12 − 4) ÷ (9 − 4)", "12 - 4 = ÷ ( 9 - 4 ) =", "1.6"], ["Ngược: phần bù = (12 − 4) ÷ 1.6", "12 - 4 = ÷ 1.6 =", "5"]], kq: "β = {1|2}; phần bù {2|2}%.", nho: "Tìm lợi nhuận thị trường: phần bù + rf.",
      },
      {
        k: "beta", t: "Tính β", en: "beta, covariance with the market, correlation", hay: 1,
        ct: "β = Cov(i, m) ÷ σₘ² = ρ × σᵢ ÷ σₘ",
        de: "(a) Cov 0.0288, variance thị trường 0.0225. (b) ρ 0.8, σ cổ phiếu 24%, σ thị trường 15%.",
        b: [["(a) Cov ÷ variance", "0.0288 ÷ 0.0225 =", "1.28"], ["(b) ρ × σᵢ ÷ σₘ", "0.8 × 24 ÷ 15 =", "1.28"]], kq: "β = {1|2}.", nho: "Đề cho σₘ thì phải bình phương mới ra variance: 0.15 [[x²]]. Tìm covariance: β × σₘ².",
      },
      {
        k: "perf", t: "Sharpe, Treynor, M², Jensen's alpha", en: "Sharpe ratio, Treynor ratio, M-squared, Jensen's alpha", hay: 1,
        ct: "Sharpe = (Rp − rf)/σp · Treynor = (Rp − rf)/β · M² = Sharpe × σₘ + rf · α = Rp − CAPM",
        de: "Rp 14%, σp 20%, β 1.2, rf 4%, thị trường 10% với σ 15%.",
        b: [["Sharpe", "14 - 4 = ÷ 20 =", ".5"], ["M²: × σₘ + rf", "× 15 + 4 =", "11.5"], ["Treynor", "14 - 4 = ÷ 1.2 =", "10/1.2"], ["CAPM", "10 - 4 = × 1.2 + 4 =", "11.2"], ["Alpha: Rp trừ đi", "+/- + 14 =", "2.8"]], kq: "Sharpe {1|2}, M² {2|2}%, Treynor {3|2}%, α {5|2}%.", nho: "M² so với thị trường (10%): hơn {=1.5|1} điểm. Sharpe và M² dùng σ, Treynor và alpha dùng β.",
      },
      {
        k: "gia", t: "Cổ phiếu rẻ hay đắt so với SML", en: "undervalued, overvalued, security market line",
        de: "Giá 40, dự báo cuối năm 44, cổ tức 1. β 1.1, rf 3%, phần bù thị trường 6%.",
        b: [["Lợi nhuận dự báo, cất M1", "44 + 1 = ÷ 40 - 1 = STO 1", ".125"], ["CAPM đòi hỏi", "1.1 × 0.06 + 0.03 =", ".096"], ["Chênh lệch", "+/- + RCL 1 =", ".029"]], kq: "Dự báo {1|%2} cao hơn CAPM {2|%2}: nằm trên SML, đang RẺ.", nho: "",
      },
      { lk: "quant-8/cal" },
      {
        k: "bp", t: "β của danh mục", en: "portfolio beta, weighted average",
        de: "50% β 1.4, 30% β 0.8, 20% phi rủi ro. rf 3%, phần bù 5%.",
        b: [["β danh mục", "0.5 × 1.4 + ( 0.3 × 0.8 ) =", ".94"], ["CAPM", "× 5 + 3 =", "7.7"]], kq: "β {1|2}, lợi nhuận kỳ vọng {2|2}%.", nho: "Tài sản phi rủi ro có β = 0.",
      },
      {
        k: "var-ht", t: "Rủi ro hệ thống và rủi ro riêng", en: "systematic variance, nonsystematic variance",
        ct: "σᵢ² = β²σₘ² + σₑ²",
        de: "β 1.2, σ thị trường 15%, σ cổ phiếu 25%.",
        b: [["β × σₘ, bình phương, cất M1", "1.2 × 15 = x² STO 1", "324"], ["Tổng variance − M1", "25 x² - RCL 1 =", "301"], ["Phần hệ thống ÷ tổng", "RCL 1 ÷ 25 x² =", "324/625"]], kq: "Hệ thống chiếm {3|%1} tổng variance.", nho: "",
      },
    ],
  },
  {
    id: "port-3", ten: "Portfolio Management: An Overview", dang: [
      {
        k: "div", t: "Diversification ratio và chứng chỉ quỹ mới", en: "diversification ratio, open-end fund, net asset value",
        de: "σ danh mục 15%, σ bình quân một cổ 24%. Góp 500,000 vào quỹ mở NAV 62.5.",
        b: [["Diversification ratio", "15 ÷ 24 =", ".625"], ["Số chứng chỉ mới", "500000 ÷ 62.5 =", "8000"]], kq: "{1|%1}; {2|0} chứng chỉ.", nho: "",
      },
      {
        k: "yale", t: "Quy tắc chi tiêu làm mượt của quỹ hiến tặng", en: "endowment spending rule, smoothing",
        ct: "80% × chi năm trước + 20% × tỷ lệ × tài sản HAI NĂM trước",
        de: "Năm trước chi 40, tỷ lệ 5%, giá trị tài sản hai năm trước 900.",
        b: [["0.8 × 40 + 0.2 × 0.05 × 900", "0.8 × 40 + ( 0.2 × 0.05 × 900 ) =", "41"]], kq: "{1|1}.", nho: "",
      },
    ],
  },
  {
    id: "port-4", ten: "Basics of Portfolio Planning and Construction", dang: [
      {
        k: "goal", t: "Lợi nhuận cần đạt để tới mục tiêu", en: "required return to meet the objective, real and nominal",
        de: "Có 800,000, cần 1,500,000 (theo giá hôm nay) sau 12 năm, lạm phát 2.5%.",
        b: [["Mục tiêu danh nghĩa, cất M1", "1.025 y^x 12 × 1500000 = STO 1", "1500000*1.025**12"], ["Xoá TVM", "QUIT CLR_TVM"], ["12 năm, từ 800,000 tới M1", "12 N 800000 +/- PV RCL 1 FV"], ["Lợi nhuận mỗi năm", "CPT I/Y", "((1500000*1.025**12/800000)**(1/12)-1)*100"]], kq: "Cần {1|0}, tức {4|2}% một năm.", nho: "Có góp thêm hằng năm thì nhập vào PMT (cùng dấu âm với PV).",
      },
      {
        k: "util2", t: "Utility kiểu λσ²", en: "utility, risk aversion lambda",
        ct: "U = E(R) − λ × σ²",
        de: "Lợi nhuận kỳ vọng 10%, σ 15%, λ = 2.",
        b: [["λσ²", "0.15 x² × 2 =", ".045"], ["E(R) trừ đi", "+/- + 0.1 =", ".055"]], kq: "U = {2|%2}.", nho: "Module này KHÔNG có ½. Portfolio Part I thì dùng ½ × A × σ²: nhìn công thức đề cho.",
      },
      { lk: "port-1/sd3" },
    ],
  },
  { id: "port-5", ten: "The Behavioral Biases of Individuals", dang: [] },
  {
    id: "port-6", ten: "Introduction to Risk Management", dang: [
      {
        k: "var", t: "VaR: bao lâu thì lỗ vượt mức một lần", en: "value at risk, expected frequency",
        ct: "1 ÷ xác suất",
        de: "VaR một ngày 5% là 2 triệu.",
        b: [["1 ÷ 5%", "0.05 1/x", "20"]], kq: "Trung bình {1|0} ngày giao dịch có một ngày lỗ TỪ 2 triệu trở lên.", nho: "VaR là mức lỗ TỐI THIỂU trong 5% ngày xấu nhất, không phải lỗ tối đa.",
      },
      { lk: "quant-9/var" }, { lk: "quant-9/hvar" },
    ],
  },
];
