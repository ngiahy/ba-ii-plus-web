// Gộp nội dung 10 môn theo thứ tự đề cương CFA Level I 2027. Ethics không có bài tính.
import { caiDat, thaoTac, loi } from "./00-chung.mjs";
import quant from "./01-quant.mjs";
import econ from "./02-econ.mjs";
import fsa from "./03-fsa.mjs";
import corp from "./04-corp.mjs";
import equity from "./05-equity.mjs";
import fi from "./06-fi.mjs";
import { deriv, alts, pm } from "./07-deriv-alts-pm.mjs";

export const chung = [caiDat, thaoTac];
export { loi };
export const mons = [
  { id: "quant", ten: "Quant", modules: quant },
  { id: "econ", ten: "Econ", modules: econ },
  { id: "fsa", ten: "FSA", modules: fsa },
  { id: "corp", ten: "Corp Issuers", modules: corp },
  { id: "equity", ten: "Equity", modules: equity },
  { id: "fixed", ten: "Fixed Income", modules: fi },
  { id: "deriv", ten: "Derivatives", modules: deriv },
  { id: "alts", ten: "Alt Invest", modules: alts },
  { id: "port", ten: "Portfolio", modules: pm },
];
