// Corporate Issuers (7 module). Đề mẫu TỰ VIẾT.
export default [
  {
    id: "corp-1", ten: "Organizational Forms, Corporate Issuer Features, and Ownership", dang: [
      {
        k: "thue2", t: "Thuế hai lần trên lợi nhuận chia cổ tức", en: "double taxation, effective tax rate on distributed profits",
        ct: "t công ty + (1 − t công ty) × t cổ tức",
        de: "Thuế công ty 25%, thuế cổ tức 20%, chia hết lợi nhuận.",
        b: [["Phần còn lại sau thuế công ty × 20%, cộng 25%", "0.75 × 0.2 + 0.25 =", ".4"]], kq: "Tổng thuế {1|%1}.", nho: "Chỉ chia một nửa thì thuế cổ tức chỉ tính trên nửa đó.",
      },
    ],
  },
  {
    id: "corp-2", ten: "Investors and Other Stakeholders", dang: [
      {
        k: "lev", t: "Vay nợ làm ROE tăng, giảm mạnh hơn", en: "equity- versus debt-financed, return on equity",
        de: "Tài sản 200. Cách 1: toàn vốn chủ. Cách 2: vay 120 lãi 8%, vốn chủ 80. Lợi nhuận hoạt động 30; năm xấu chỉ còn 12. Bỏ qua thuế.",
        b: [["Không vay", "30 ÷ 200 =", ".15"], ["Có vay: trừ lãi, chia vốn chủ 80", "30 - ( 120 × 0.08 ) = ÷ 80 =", ".255"], ["Năm xấu, không vay", "12 ÷ 200 =", ".06"], ["Năm xấu, có vay", "12 - ( 120 × 0.08 ) = ÷ 80 =", ".03"]],
        kq: "Năm tốt {1|%1} so với {2|%1}; năm xấu {3|%1} so với {4|%1}.", nho: "Vay có lợi khi lợi nhuận trên tài sản cao hơn lãi vay. Giống như dùng margin.",
      },
    ],
  },
  { id: "corp-3", ten: "Corporate Governance: Conflicts, Mechanisms, Risks, and Benefits", dang: [] },
  {
    id: "corp-4", ten: "Working Capital and Liquidity", dang: [
      { lk: "fsa-11/ccc" }, { lk: "fsa-3/ratio" },
      {
        k: "trade", t: "Chi phí thật của việc bỏ chiết khấu trả sớm", en: "effective annual rate of supplier financing, 2/10 net 30",
        ct: "[1 + d ÷ (1 − d)]^(365 ÷ số ngày được thêm) − 1",
        de: "Điều khoản 2/10 net 40: trả trong 10 ngày được giảm 2%, không thì 40 ngày.",
        b: [["1 ÷ (1 − 2%)", "1 ÷ 0.98 =", "1/.98"], ["Mũ (365 ÷ 30 ngày thêm)", "y^x ( 365 ÷ 30 ) =", "(1/.98)**(365/30)"], ["Trừ 1", "- 1 =", "(1/.98)**(365/30)-1"]],
        kq: "{3|%1} một năm: thường đắt hơn vay ngân hàng.", nho: "Số ngày được thêm = 40 − 10 = 30, không phải 40. Trả vào ngày 35 thì là 25 ngày. Hỏi số TIỀN bỏ lỡ thì chỉ là 2% × hoá đơn.",
      },
      {
        k: "cr", t: "Từ quick ratio ra current ratio", en: "current ratio from quick ratio and inventory",
        de: "Quick ratio 1.2, nợ ngắn hạn 150, tồn kho 60, không có khoản trả trước.",
        b: [["Quick + tồn kho ÷ nợ ngắn hạn", "60 ÷ 150 + 1.2 =", "1.6"]], kq: "Current ratio {1|2}.", nho: "",
      },
    ],
  },
  {
    id: "corp-5", ten: "Capital Investments and Capital Allocation", dang: [
      {
        k: "npv", t: "NPV và IRR, dòng tiền không đều", en: "net present value, internal rate of return", hay: 1,
        de: "Chi 500. Thu 120, 180, 220, 150 cuối năm 1 tới 4. WACC 9%.",
        b: [["Mở CF, xoá số cũ", "CF CLR_WORK"], ["Hôm nay chi 500", "500 +/- ENTER"], ["Năm 1", "↓ 120 ENTER"], ["Năm 2 (bỏ qua ô F)", "↓ ↓ 180 ENTER"], ["Năm 3", "↓ ↓ 220 ENTER"], ["Năm 4", "↓ ↓ 150 ENTER"], ["NPV ở 9%", "NPV 9 ENTER ↓ CPT", "npv(.09,[-500,120,180,220,150])"], ["IRR", "IRR CPT", "irr([-500,120,180,220,150])*100"]],
        kq: "NPV {7|2} > 0 và IRR {8|2}% > 9%: nên làm.",
        nho: "Sửa một số đã nhập: [[CF]], [[↓]] tới đúng ô, gõ số mới, [[ENTER]]. Không phải nhập lại từ đầu.",
      },
      {
        k: "nhom", t: "Dòng tiền lặp lại nhiều năm", en: "equal annual cash flows, grouped cash flows", hay: 1,
        de: "Chi 1,000. Thu 240 mỗi năm trong 7 năm, năm thứ 8 tốn 150 để dọn dẹp. WACC 10%.",
        b: [["Mở CF, xoá số cũ", "CF CLR_WORK"], ["Hôm nay −1,000", "1000 +/- ENTER"], ["240 mỗi năm…", "↓ 240 ENTER"], ["…trong 7 năm", "↓ 7 ENTER"], ["Năm 8: −150", "↓ 150 +/- ENTER"], ["NPV ở 10%", "NPV 10 ENTER ↓ CPT", "npv(.1,[-1000,240,240,240,240,240,240,240,-150])"]],
        kq: "NPV = {6|2}, dương: nên làm.",
        nho: "Số lần lặp nhập ở ô F. Bán thanh lý cuối dự án thì cộng vào dòng tiền năm cuối, đừng tạo thêm một năm.",
      },
      {
        k: "tre", t: "Có năm không thu gì, hoặc thu trễ", en: "delayed cash flows, zero cash flow",
        de: "Chi 800. Năm 1 và 2 không có gì. Năm 3 tới 6 thu 320 mỗi năm. WACC 8%.",
        b: [["Mở CF, xoá số cũ", "CF CLR_WORK"], ["Hôm nay −800", "800 +/- ENTER"], ["0 trong 2 năm", "↓ 0 ENTER ↓ 2 ENTER"], ["320 trong 4 năm", "↓ 320 ENTER ↓ 4 ENTER"], ["NPV", "NPV 8 ENTER ↓ CPT", "npv(.08,[-800,0,0,320,320,320,320])"], ["IRR", "IRR CPT", "irr([-800,0,0,320,320,320,320])*100"]],
        kq: "NPV {5|2}, IRR {6|2}%.", nho: "Bỏ qua năm bằng 0 là mọi khoản sau bị kéo sớm lên, kết quả sai mà máy không báo.",
      },
      {
        k: "tvm", t: "NPV khi mọi năm thu như nhau: dùng TVM", en: "NPV of a level cash flow stream",
        de: "Chi 400, thu 150 mỗi năm trong 4 năm, lợi nhuận yêu cầu 12%.",
        b: [["Xoá TVM", "QUIT CLR_TVM"], ["Nhập 4 kỳ, 12%, 150", "4 N 12 I/Y 150 PMT"], ["PV của tiền thu", "CPT PV", "-150*(1-1.12**-4)/.12"], ["Đổi dấu, trừ vốn bỏ ra", "+/- - 400 =", "150*(1-1.12**-4)/.12-400"]],
        kq: "NPV = {4|2}.", nho: "Muốn IRR: nhập thêm 400 [[+|-]] [[PV]] rồi [[CPT]][[I/Y]].",
      },
      {
        k: "roic", t: "ROIC", en: "return on invested capital",
        ct: "EBIT × (1 − t) ÷ vốn đầu tư bình quân",
        de: "EBIT 90, thuế 25%, vốn đầu tư đầu kỳ 560, cuối kỳ 640.",
        b: [["Vốn bình quân, cất M1", "560 + 640 = ÷ 2 = STO 1", "600"], ["EBIT sau thuế ÷ M1", "90 × 0.75 ÷ RCL 1 =", ".1125"]],
        kq: "ROIC = {2|%2}; cao hơn WACC là tạo giá trị.", nho: "Vốn đầu tư = nợ dài hạn + vốn chủ. Cho lợi nhuận hoạt động sau thuế (NOPAT) thì chia luôn.",
      },
      {
        k: "option", t: "Dự án có quyền chọn (real option)", en: "project NPV with real options",
        ct: "NPV = NPV gốc − chi phí quyền + giá trị quyền",
        de: "NPV gốc −8, quyền mở rộng tốn 5, trị giá 21.",
        b: [["−8 − 5 + 21", "21 - 8 - 5 =", "8"]], kq: "NPV {1|0}: có quyền mở rộng thì dự án thành đáng làm.", nho: "",
      },
      {
        k: "xs", t: "NPV theo kịch bản", en: "probability-weighted NPV, scenario analysis, decision tree",
        de: "Chi 500 hôm nay. Một năm sau thu 760 (xác suất 60%) hoặc 380 (40%). Chiết khấu 10%.",
        b: [["Tiền thu kỳ vọng", "0.6 × 760 + ( 0.4 × 380 ) =", "608"], ["Chiết khấu, trừ vốn", "÷ 1.1 - 500 =", "608/1.1-500"]], kq: "NPV {2|2}.", nho: "Có quyền bỏ dự án (abandonment) thì ở nhánh xấu lấy số LỚN hơn giữa làm tiếp và thanh lý, rồi mới nhân xác suất.",
      },
    ],
  },
  {
    id: "corp-6", ten: "Capital Structure", dang: [
      {
        k: "wacc", t: "WACC", en: "weighted-average cost of capital", hay: 1,
        ct: "w_d × r_d × (1 − t) + w_p × r_p + w_e × r_e",
        de: "Nợ 40% lãi 6%, ưu đãi 10% chi phí 7%, vốn chủ 50% chi phí 12%. Thuế 25%.",
        b: [["Từ vế 2 mở ngoặc", "0.4 × 6 × 0.75 + ( 0.1 × 7 ) + ( 0.5 × 12 ) =", "8.5"]],
        kq: "WACC = {1|2}%.", nho: "Chỉ NỢ được nhân (1 − thuế). Cổ phiếu ưu đãi thì không.",
      },
      {
        k: "mv", t: "Tỷ trọng theo giá thị trường hoặc từ D/E", en: "market value weights, debt-to-equity ratio",
        ct: "w_d = D/E ÷ (1 + D/E)",
        de: "D/E = 0.6, lãi vay 5%, thuế 30%, cost of equity 11%.",
        b: [["Tỷ trọng nợ, cất M1", "0.6 ÷ 1.6 = STO 1", ".375"], ["Vế nợ, cất M2", "× 5 × 0.7 = STO 2", "1.3125"], ["Vế vốn chủ, cộng M2", "1 - RCL 1 = × 11 + RCL 2 =", "8.1875"]],
        kq: "WACC = {3|2}%.", nho: "Cho số tiền: nợ theo giá thị trường (mệnh giá × giá %), vốn chủ = số cổ × giá. Không dùng giá trị sổ sách nếu có giá thị trường.",
      },
      {
        k: "re", t: "Cost of equity trước, WACC sau", en: "cost of equity using the CAPM or dividend discount model", hay: 1,
        ct: "r_e = rf + β × MRP, hoặc D₁ ÷ P + g",
        de: "(a) rf 3%, β 1.25, MRP 6%. (b) D₀ 2, g 5%, giá 42.",
        b: [["(a) CAPM", "1.25 × 6 + 3 =", "10.5"], ["(b) D₁ ÷ P + g", "2 × 1.05 ÷ 42 + 0.05 =", ".1"]],
        kq: "(a) {1|2}%; (b) {2|%2}.", nho: "g không cho sẵn thì g = ROE × (1 − tỷ lệ chi trả). Đề nói «market return» thì MRP = market return − rf.",
      },
      {
        k: "rp", t: "Chi phí cổ phiếu ưu đãi và nợ sau thuế", en: "cost of preferred stock, after-tax cost of debt",
        de: "Ưu đãi trả 4.5, giá 60. Nợ có YTM 6.4%, thuế 25%.",
        b: [["Ưu đãi: cổ tức ÷ giá", "4.5 ÷ 60 =", ".075"], ["Nợ: YTM × (1 − t)", "6.4 × 0.75 =", "4.8"]],
        kq: "{1|%2} và {2|2}%.", nho: "Dùng YTM hiện tại, không dùng coupon rate.",
      },
      {
        k: "nguoc", t: "Biết WACC, tìm lại tỷ trọng hoặc chi phí", en: "solve for the weight of debt or cost of debt",
        ct: "w_d = (r_e − WACC) ÷ [r_e − r_d(1 − t)]",
        de: "WACC 8.5%, r_e 11%, r_d 5%, thuế 20%.",
        b: [["Mẫu số: 11 − 4, cất M1", "11 - ( 5 × 0.8 ) = STO 1", "7"], ["(11 − 8.5) ÷ M1", "11 - 8.5 = ÷ RCL 1 =", "2.5/7"]],
        kq: "Nợ chiếm {2|%1}.", nho: "Thuế đổi thì tìm tỷ trọng theo WACC cũ trước, rồi tính WACC mới.",
      },
      {
        k: "mm", t: "Modigliani–Miller: vay nợ làm giá trị và r_e đổi thế nào", en: "MM propositions, value of a levered firm",
        ct: "V_L = V_U + t × D · r_e = r₀ + (r₀ − r_d)(1 − t)(D/E)",
        de: "Công ty không vay: dòng tiền 80 mỗi năm mãi mãi, r₀ 10%. Nay vay 200 lãi 6%, thuế 25%.",
        b: [["V_U = dòng tiền ÷ r₀", "80 ÷ 0.1 =", "800"], ["V_L: cộng lá chắn thuế t × D", "+ ( 0.25 × 200 ) =", "850"], ["E = V_L − D", "- 200 =", "650"], ["D/E × (1 − t) × (10 − 6) + 10", "1/x × 200 × 0.75 × ( 10 - 6 ) + 10 =", "10+4*.75*200/650"]],
        kq: "V_L = {2|0}, r_e = {4|2}%.", nho: "Không có thuế thì bỏ (1 − t), và V_L = V_U. Có chi phí khốn khó tài chính: V_L = V_U + tD − PV chi phí đó.",
      },
    ],
  },
  { id: "corp-7", ten: "Business Models", dang: [] },
];
