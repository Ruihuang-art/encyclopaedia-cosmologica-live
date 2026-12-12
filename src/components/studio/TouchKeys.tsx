import { useEffect, useState } from "react";
import { decodePinyin } from "@/lib/pinyin-ime";

const ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"] as const;

export function TouchKeys({
  value,
  placeholder,
  cap,
  layout = "zh",
  onChange,
}: {
  value: string;
  placeholder: string;
  cap: number;
  layout?: "zh" | "mail";
  onChange: (next: string) => void;
}) {
  const [buf, setBuf] = useState("");
  const [en, setEn] = useState(layout === "mail");
  const [shift, setShift] = useState(false);
  const [page, setPage] = useState(0);
  const latin = layout === "mail" || en;
  const decoded = latin ? { buf: "", sentence: "", used: 0, hits: [] } : decodePinyin(buf);
  const pageSize = 7;
  const pages = Math.max(1, Math.ceil(decoded.hits.length / pageSize));
  const shown = decoded.hits.slice(page * pageSize, page * pageSize + pageSize);

  useEffect(() => {
    setPage(0);
  }, [buf]);

  const put = (text: string) => {
    onChange((value + text).slice(0, cap));
  };

  const commit = (text: string, used: number) => {
    put(text);
    setBuf((b) => b.slice(used));
  };

  const letter = (k: string) => {
    if (latin) {
      put(shift ? k.toUpperCase() : k);
      setShift(false);
      return;
    }
    setBuf((b) => (b + k).slice(0, 32));
  };

  const back = () => {
    if (!latin && buf) {
      setBuf((b) => b.slice(0, -1));
      return;
    }
    onChange([...value].slice(0, -1).join(""));
  };

  const space = () => {
    if (latin) {
      put(" ");
      return;
    }
    const hit = shown[0];
    if (hit) commit(hit.text, hit.used);
  };

  const punct = (ch: string) => {
    const hit = shown[0];
    if (hit) {
      put(hit.text + ch);
      setBuf((b) => b.slice(hit.used));
      return;
    }
    put(ch);
  };

  const keyCls =
    "h-11 border border-cyan/30 bg-[#060a10] font-mono text-base text-ivory active:bg-cyan/25 touch-manipulation";

  return (
    <div className="mt-2 flex flex-col gap-1" onContextMenu={(e) => e.preventDefault()}>
      <div className="min-h-10 border border-cyan/40 px-3 py-1.5">
        <p className="font-sans text-lg leading-relaxed text-ivory">
          {value || <span className="text-faint">{placeholder}</span>}
          <span className="ml-0.5 inline-block h-5 w-px translate-y-0.5 bg-cyan" />
        </p>
      </div>
      {!latin && buf ? (
        <div className="flex h-12 w-full min-w-0 items-center gap-2 border border-cyan/50 bg-[#08131c] px-2">
          <span className="shrink-0 font-mono text-sm uppercase text-cyan">{buf}</span>
          <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto">
            {shown.map((hit, i) => (
              <button
                key={`${page}-${hit.used}-${hit.text}`}
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  commit(hit.text, hit.used);
                }}
                className={`h-10 shrink-0 border px-2 font-sans text-lg active:bg-cyan/25 ${
                  i === 0
                    ? "border-cyan bg-cyan/15 text-ivory"
                    : "border-cyan/35 bg-[#060a10] text-ivory"
                }`}
              >
                <span className="mr-1 font-mono text-xs text-cyan">{page * pageSize + i + 1}</span>
                {hit.text}
              </button>
            ))}
          </div>
          <button
            type="button"
            disabled={page === 0}
            onPointerDown={(e) => {
              e.preventDefault();
              setPage((p) => Math.max(0, p - 1));
            }}
            className="h-10 w-9 shrink-0 border border-cyan/40 font-mono text-lg text-ivory disabled:opacity-30"
          >
            ‹
          </button>
          <button
            type="button"
            disabled={page + 1 >= pages}
            onPointerDown={(e) => {
              e.preventDefault();
              setPage((p) => p + 1);
            }}
            className="h-10 w-9 shrink-0 border border-cyan/40 font-mono text-lg text-ivory disabled:opacity-30"
          >
            ›
          </button>
        </div>
      ) : null}
      {ROWS.map((row) => (
        <div key={row} className="grid grid-flow-col gap-1" style={{ gridAutoColumns: "1fr" }}>
          {row.split("").map((k) => (
            <button
              key={k}
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                letter(k);
              }}
              className={keyCls}
            >
              {latin && shift ? k.toUpperCase() : k}
            </button>
          ))}
        </div>
      ))}
      {layout === "mail" ? (
        <div className="grid grid-cols-7 gap-1">
          {"1234567890@._-".split("").map((k) => (
            <button
              key={k}
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                put(k);
              }}
              className={keyCls}
            >
              {k}
            </button>
          ))}
        </div>
      ) : null}
      <div
        className={`grid h-11 gap-1 ${layout === "mail" ? "grid-cols-[1fr_4.5rem]" : "grid-cols-6"}`}
      >
        {layout === "zh" ? (
          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              setEn((v) => !v);
              setBuf("");
              setShift(false);
            }}
            className="border border-cyan/40 font-display text-2xs tracking-[0.12em] text-cyan"
          >
            {en ? "中" : "英"}
          </button>
        ) : null}
        {layout === "zh" && en ? (
          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              setShift((v) => !v);
            }}
            className={`border font-display text-2xs tracking-[0.12em] ${shift ? "border-cyan text-cyan-hot" : "border-cyan/40 text-muted"}`}
          >
            大写
          </button>
        ) : null}
        {layout === "zh" && !en ? (
          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              punct("，");
            }}
            className={keyCls}
          >
            ，
          </button>
        ) : null}
        {layout === "zh" && !en ? (
          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              punct("。");
            }}
            className={keyCls}
          >
            。
          </button>
        ) : null}
        <button
          type="button"
          onPointerDown={(e) => {
            e.preventDefault();
            space();
          }}
          className="border border-cyan/30 font-display text-2xs tracking-[0.16em] text-muted"
        >
          空格
        </button>
        {layout === "zh" && !en ? (
          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              punct("？");
            }}
            className={keyCls}
          >
            ？
          </button>
        ) : null}
        <button
          type="button"
          onPointerDown={(e) => {
            e.preventDefault();
            back();
          }}
          className="border border-cyan/40 font-display text-2xs tracking-[0.12em] text-ivory"
        >
          删除
        </button>
      </div>
    </div>
  );
}
