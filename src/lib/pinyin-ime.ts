import { ABBR } from "@/lib/pinyin-abbr";
import { LEX } from "@/lib/google-pinyin-lex";

export type PinyinHit = { text: string; used: number };

const LAMBDA = 16;

type Step = { score: number; word: string; prev: number };
type Word = { text: string; freq: number };
type Node = { kids: Record<string, Node>; own: Word[]; top: Word[] };

let root: Node | null = null;

function topOf(row: string): Word {
  const head = row.split("|")[0] ?? "";
  const cut = head.lastIndexOf("\t");
  if (cut < 0) return { text: head, freq: 1 };
  return { text: head.slice(0, cut), freq: Number(head.slice(cut + 1)) || 1 };
}

function wordsOf(row: string): Word[] {
  return row.split("|").map((item) => {
    const cut = item.lastIndexOf("\t");
    if (cut < 0) return { text: item, freq: 1 };
    return { text: item.slice(0, cut), freq: Number(item.slice(cut + 1)) || 1 };
  }).filter((word) => word.text);
}

function mergeTop(a: Word[], b: Word[], k: number): Word[] {
  const out: Word[] = [];
  const seen = new Set<string>();
  let i = 0;
  let j = 0;
  while (out.length < k && (i < a.length || j < b.length)) {
    const left = a[i];
    const right = b[j];
    const pick = !right || (left && left.freq >= right.freq) ? left : right;
    if (pick === left) i += 1;
    else j += 1;
    if (!pick || seen.has(pick.text)) continue;
    seen.add(pick.text);
    out.push(pick);
  }
  return out;
}

function index(): Node {
  if (root) return root;
  const built: Node = { kids: {}, own: [], top: [] };
  for (const key of Object.keys(LEX)) {
    let node = built;
    for (const ch of key) node = node.kids[ch] ??= { kids: {}, own: [], top: [] };
    node.own = wordsOf(LEX[key] ?? "").slice(0, 4);
  }
  const walk = (node: Node): Word[] => {
    let acc = node.own.slice().sort((a, b) => b.freq - a.freq).slice(0, 8);
    for (const kid of Object.values(node.kids)) acc = mergeTop(acc, walk(kid), 8);
    node.top = acc;
    return acc;
  };
  walk(built);
  root = built;
  return built;
}

function predict(buf: string): Word[] {
  let node = index();
  for (const ch of buf) {
    const next = node.kids[ch];
    if (!next) return [];
    node = next;
  }
  return node.top;
}

/** Sentence first, then the most common words this spelling can still become. */
export function decodePinyin(raw: string): { buf: string; sentence: string; used: number; hits: PinyinHit[] } {
  const buf = raw.toLowerCase().replace(/[^a-z]/g, "").slice(0, 32);
  const n = buf.length;
  if (!n) return { buf, sentence: "", used: 0, hits: [] };

  const best: (Step | null)[] = Array(n + 1).fill(null);
  best[0] = { score: 0, word: "", prev: -1 };
  for (let i = 0; i < n; i++) {
    const cur = best[i];
    if (!cur) continue;
    const max = Math.min(n, i + 16);
    for (let j = i + 1; j <= max; j++) {
      const row = LEX[buf.slice(i, j)];
      if (!row) continue;
      const { text, freq } = topOf(row);
      if (!text) continue;
      const score = cur.score + Math.log(freq) - LAMBDA;
      const next = best[j];
      if (!next || score > next.score) best[j] = { score, word: text, prev: i };
    }
  }

  let end = n;
  while (end > 0 && !best[end]) end -= 1;
  const parts: string[] = [];
  let at = end;
  while (at > 0 && best[at] && best[at]!.prev >= 0) {
    parts.push(best[at]!.word);
    at = best[at]!.prev;
  }
  parts.reverse();
  const sentence = parts.join("");

  const hits: PinyinHit[] = [];
  const seen = new Set<string>();
  const push = (text: string, used: number) => {
    if (!text || seen.has(text) || hits.length >= 48) return;
    seen.add(text);
    hits.push({ text, used });
  };
  const exact = wordsOf(LEX[buf] ?? "");
  for (const word of exact) {
    if (word.text.length === 1) push(word.text, n);
  }
  if (sentence && sentence.length > 1) push(sentence, end);
  for (const word of exact) {
    if (word.text.length > 1) push(word.text, n);
  }
  for (const word of predict(buf)) push(word.text, n);
  if (!hits.length) fillAbbr(buf, push);
  return { buf, sentence, used: end, hits };
}

/** 简拼：ffgg 这种声母串，按词库里的首字母出词，不再空着。 */
function fillAbbr(buf: string, push: (text: string, used: number) => void) {
  const n = buf.length;
  const best: (Step | null)[] = Array(n + 1).fill(null);
  best[0] = { score: 0, word: "", prev: -1 };
  for (let i = 0; i < n; i++) {
    const cur = best[i];
    if (!cur) continue;
    const max = Math.min(n, i + 8);
    for (let j = i + 1; j <= max; j++) {
      const row = ABBR[buf.slice(i, j)];
      if (!row) continue;
      const { text, freq } = topOf(row);
      if (!text) continue;
      const score = cur.score + Math.log(freq) + 18 * (text.length - 1);
      const next = best[j];
      if (!next || score > next.score) best[j] = { score, word: text, prev: i };
    }
  }
  const parts: string[] = [];
  let at = n;
  let glued = "";
  if (best[n]) {
    while (at > 0 && best[at] && best[at]!.prev >= 0) {
      parts.push(best[at]!.word);
      at = best[at]!.prev;
    }
    parts.reverse();
    glued = parts.join("");
  }
  for (let j = n; j >= 2; j--) {
    const words = wordsOf(ABBR[buf.slice(0, j)] ?? "");
    if (!words.length) continue;
    for (const word of words) push(word.text, j);
    break;
  }
  if (glued.length > 1) push(glued, n);
  for (const word of wordsOf(ABBR[buf[0] ?? ""] ?? "")) push(word.text, 1);
}
