/** civgen v2 names (site word lists, seed-only — never coordinates). FROZEN with v2. */
import { pick, stream } from "./prng";

const ZH_A = ["玄", "澄", "霁", "曜", "砾", "沧", "岚", "烛", "汐", "穹", "棘", "珀", "缄", "渊", "熵", "晷", "鸣", "霜", "璇", "墟", "辉", "寂", "琉", "铬", "蚀", "萤", "黛", "蔚", "朔", "昙"];
const ZH_B = ["弦", "穹", "镜", "环", "织", "炬", "汀", "幕", "冠", "簇", "塔", "垣", "阙", "轨", "脉", "壤", "漪", "翼", "瓣", "砂", "笼", "梭", "锚", "庐", "螺", "冕", "棱", "域", "芒", "潮"];
const ZH_C = ["庭", "城", "府", "台", "宫", "院", "乡", "境", "邦", "廷", "苑", "所", "堡", "国", "群"];
const LA_ON = ["v", "th", "k", "s", "r", "m", "n", "z", "qu", "l", "dr", "sh", "x", "ae", "o", "ul", "y", "ch"];
const LA_NU = ["a", "e", "i", "o", "u", "ae", "ei", "or", "un", "yr", "ia", "oa"];
const LA_CO = ["", "", "n", "r", "th", "s", "l", "x", "m", "k"];

export type CivName = { zh: string; latin: string };

export function nameFor(seed: number): CivName {
  const r = stream(seed, "name");
  const a = pick(ZH_A, r);
  let b = pick(ZH_B, r);
  if (a === b) b = ZH_B[(ZH_B.indexOf(b) + 7) % ZH_B.length]!;
  const c = pick(ZH_C, r);
  const syl = () => pick(LA_ON, r) + pick(LA_NU, r) + pick(LA_CO, r);
  const n = 2 + Math.floor(r() * 2);
  let w = "";
  for (let i = 0; i < n; i++) w += syl();
  const latin = w.charAt(0).toUpperCase() + w.slice(1);
  return { zh: a + b + c, latin };
}
