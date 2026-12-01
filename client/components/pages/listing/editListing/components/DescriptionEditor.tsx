import { useRef, useState, useEffect } from "react";
import {
  OrderedList,
  Redo3,
  TextBold,
  TextItalic,
  Undo3,
  UnorderedList,
} from "reicon-react";

const OptionsTextArea = [
  { index: 0, icon: <TextBold size={15} />, name: "bold" },
  { index: 1, icon: <TextItalic size={15} />, name: "italic" },
  { index: 2, icon: <OrderedList size={15} />, name: "ordered" },
  { index: 3, icon: <UnorderedList size={15} />, name: "unordered" },
  { index: 4, icon: <Redo3 size={15} />, name: "redo" },
  { index: 5, icon: <Undo3 size={15} />, name: "undo" },
];

type Props = {
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
};

type ActiveState = {
  bold: boolean;
  italic: boolean;
  ordered: boolean;
  unordered: boolean;
};

export default function DescriptionEditor({
  value,
  onChange,
  maxLength = 500,
}: Props) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const historyRef = useRef<string[]>([value]);
  const historyIndexRef = useRef(0);
  const isHistoryActionRef = useRef(false);

  // Da li je lista "aktivna" (nastavlja se na Enter)
  const listModeRef = useRef<"ordered" | "unordered" | null>(null);

  const [active, setActive] = useState<ActiveState>({
    bold: false,
    italic: false,
    ordered: false,
    unordered: false,
  });

  const commit = (newText: string) => {
    if (newText === value) return;
    if (!isHistoryActionRef.current) {
      const history = historyRef.current.slice(0, historyIndexRef.current + 1);
      history.push(newText);
      historyRef.current = history;
      historyIndexRef.current = history.length - 1;
    }
    isHistoryActionRef.current = false;
    onChange(newText);
  };

  const undo = () => {
    if (historyIndexRef.current <= 0) return;
    historyIndexRef.current -= 1;
    isHistoryActionRef.current = true;
    onChange(historyRef.current[historyIndexRef.current]);
  };

  const redo = () => {
    if (historyIndexRef.current >= historyRef.current.length - 1) return;
    historyIndexRef.current += 1;
    isHistoryActionRef.current = true;
    onChange(historyRef.current[historyIndexRef.current]);
  };

  const setCursor = (ta: HTMLTextAreaElement, pos: number) => {
    ta.focus();
    ta.setSelectionRange(pos, pos);
  };

  // --- Detekcija aktivnog formata oko kursora ---
  const detectActive = () => {
    const ta = textareaRef.current;
    if (!ta) return;

    const pos = ta.selectionStart;
    const before = value.slice(0, pos);
    const after = value.slice(pos);

    // Bold: neparan broj ** pre kursora i ** posle
    const boldBefore = (before.match(/\*\*/g) || []).length % 2 === 1;
    const boldAfter = /\*\*/.test(after);
    const isBold = boldBefore && boldAfter;

    // Italic: neparan broj * (ali ne **) pre kursora i * posle
    const italicBefore =
      (before.replace(/\*\*/g, "").match(/\*/g) || []).length % 2 === 1;
    const italicAfter = /(^|[^*])\*([^*]|$)/.test(after);
    const isItalic = italicBefore && italicAfter;

    // Lista: pogledaj trenutni red
    const lineStart = value.lastIndexOf("\n", pos - 1) + 1;
    const line = value.slice(
      lineStart,
      value.indexOf("\n", pos) === -1 ? value.length : value.indexOf("\n", pos),
    );

    const isOrdered = /^\d+\.\s/.test(line);
    const isUnordered = /^•\s/.test(line);

    setActive({
      bold: isBold,
      italic: isItalic,
      ordered: isOrdered,
      unordered: isUnordered,
    });

    // Sinhronizuj listMode sa stvarnim stanjem reda
    if (isOrdered) listModeRef.current = "ordered";
    else if (isUnordered) listModeRef.current = "unordered";
  };

  useEffect(() => {
    detectActive();
  }, [value]);

  // --- Toggle bold/italic ---
  const toggleWrap = (marker: string) => {
    const ta = textareaRef.current;
    if (!ta) return;

    const start = ta.selectionStart;
    const end = ta.selectionEnd;

    let selStart = start;
    let selEnd = end;
    if (start === end) {
      const wordStart = value.lastIndexOf(" ", start - 1) + 1;
      const wordEndIdx = value.indexOf(" ", end);
      selStart = wordStart;
      selEnd = wordEndIdx === -1 ? value.length : wordEndIdx;
    }

    const selected = value.slice(selStart, selEnd);
    const m = marker.length;

    if (
      selected.length >= m * 2 &&
      selected.startsWith(marker) &&
      selected.endsWith(marker)
    ) {
      const inner = selected.slice(m, selected.length - m);
      commit(value.slice(0, selStart) + inner + value.slice(selEnd));
      requestAnimationFrame(() => setCursor(ta, selStart));
      return;
    }

    const before = value.slice(Math.max(0, selStart - m), selStart);
    const after = value.slice(selEnd, selEnd + m);
    if (before === marker && after === marker) {
      commit(value.slice(0, selStart - m) + selected + value.slice(selEnd + m));
      requestAnimationFrame(() => setCursor(ta, selStart - m));
      return;
    }

    const newText =
      value.slice(0, selStart) +
      marker +
      selected +
      marker +
      value.slice(selEnd);
    if (newText.length > maxLength) return;

    commit(newText);
    requestAnimationFrame(() => setCursor(ta, selEnd + m));
  };

  // --- Toggle liste (i pali/gasi auto-nastavljanje) ---
  const togglePrefix = (type: "ordered" | "unordered") => {
    const ta = textareaRef.current;
    if (!ta) return;

    const start = ta.selectionStart;
    const end = ta.selectionEnd;

    const lineStart = value.lastIndexOf("\n", start - 1) + 1;
    const lineEndIdx = value.indexOf("\n", end);
    const lineEnd = lineEndIdx === -1 ? value.length : lineEndIdx;

    const block = value.slice(lineStart, lineEnd);
    const lines = block.split("\n");

    const stripRegex = type === "ordered" ? /^\d+\.\s/ : /^•\s/;
    const allHavePrefix = lines.every((line) => stripRegex.test(line));

    if (allHavePrefix) {
      // Skini listu i isključi auto-nastavljanje
      const transformed = lines
        .map((line) => line.replace(stripRegex, ""))
        .join("\n");
      const newText =
        value.slice(0, lineStart) + transformed + value.slice(lineEnd);
      if (newText.length > maxLength) return;
      commit(newText);
      listModeRef.current = null;
      requestAnimationFrame(() =>
        setCursor(ta, lineStart + transformed.length),
      );
    } else {
      // Dodaj listu i uključi auto-nastavljanje
      const prefix = (i: number) => (type === "ordered" ? `${i + 1}. ` : `• `);
      const transformed = lines
        .map((line, i) => `${prefix(i)}${line.replace(/^(\d+\.\s*|•\s*)/, "")}`)
        .join("\n");
      const newText =
        value.slice(0, lineStart) + transformed + value.slice(lineEnd);
      if (newText.length > maxLength) return;
      commit(newText);
      listModeRef.current = type;
      requestAnimationFrame(() =>
        setCursor(ta, lineStart + transformed.length),
      );
    }
  };

  // --- Enter: auto-nastavljanje liste ---
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== "Enter") return;
    const mode = listModeRef.current;
    if (!mode) return;

    e.preventDefault();
    const ta = textareaRef.current!;
    const pos = ta.selectionStart;

    const lineStart = value.lastIndexOf("\n", pos - 1) + 1;
    const currentLine = value.slice(lineStart, pos);

    let insertText = "";

    if (mode === "ordered") {
      const match = currentLine.match(/^(\d+)\.\s/);
      // Ako je prazan red sa "1. " → prekini listu
      if (!currentLine.replace(/^\d+\.\s/, "").trim()) {
        const newText = value.slice(0, lineStart) + value.slice(pos);
        commit(newText);
        listModeRef.current = null;
        requestAnimationFrame(() => setCursor(ta, lineStart));
        return;
      }
      const next = match ? parseInt(match[1], 10) + 1 : 1;
      insertText = `\n${next}. `;
    } else {
      if (!currentLine.replace(/^•\s/, "").trim()) {
        const newText = value.slice(0, lineStart) + value.slice(pos);
        commit(newText);
        listModeRef.current = null;
        requestAnimationFrame(() => setCursor(ta, lineStart));
        return;
      }
      insertText = `\n• `;
    }

    const newText = value.slice(0, pos) + insertText + value.slice(pos);
    if (newText.length > maxLength) return;
    commit(newText);
    requestAnimationFrame(() => setCursor(ta, pos + insertText.length));
  };

  const handleClick = (index: number) => {
    switch (index) {
      case 0:
        return toggleWrap("**");
      case 1:
        return toggleWrap("*");
      case 2:
        return togglePrefix("ordered");
      case 3:
        return togglePrefix("unordered");
      case 4:
        return redo();
      case 5:
        return undo();
    }
  };

  const isActiveBtn = (name: string) => {
    if (name === "bold") return active.bold;
    if (name === "italic") return active.italic;
    if (name === "ordered") return active.ordered;
    if (name === "unordered") return active.unordered;
    return false;
  };

  return (
    <div className="flex flex-col items-start gap-2 w-full bg-surface3 p-3 rounded-lg">
      <span className="text-sm">Description</span>

      <div className="relative w-full">
        <textarea
          ref={textareaRef}
          rows={15}
          value={value}
          maxLength={maxLength}
          onChange={(e) => {
            commit(e.target.value);
            requestAnimationFrame(detectActive);
          }}
          onKeyUp={detectActive}
          onClick={detectActive}
          onKeyDown={handleKeyDown}
          className="text-sm w-full rounded-sm border border-border-color1 p-5 outline-0 resize-none"
        />

        <div className="rounded-sm w-max flex items-center gap-2 px-5 py-2 bg-surface">
          {OptionsTextArea.map((item) => (
            <div
              key={item.index}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => handleClick(item.index)}
              className={`transition-all duration-200 ease-in-out cursor-pointer p-2 rounded-lg ${
                isActiveBtn(item.name)
                  ? "bg-border-color1"
                  : "hover:bg-border-color1"
              }`}
            >
              {item.icon}
            </div>
          ))}
        </div>

        <div className="text-xs text-right mt-1 opacity-70">
          {value.length} / {maxLength}
        </div>
      </div>
    </div>
  );
}
