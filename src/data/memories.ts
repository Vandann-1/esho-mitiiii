export interface MemoryCardData {
  id: string;
  src?: string;
  caption: string;
  dateLabel: string;
  note: string;
  rotation: number;
}

// Editable Polaroid placeholders — replace `src` with real photo paths (e.g. "/memories/photo-1.jpg")
// or upload directly in the browser on the Gift page. No invented dates or fake memories.
export const DEFAULT_MEMORIES: MemoryCardData[] = [
  {
    id: "mem-1",
    src: "",
    caption: "Add a favourite moment here",
    dateLabel: "Date placeholder",
    note: "Yahan koi sachhi yaad ya chhota sa note likh sakte ho...",
    rotation: -2,
  },
  {
    id: "mem-2",
    src: "",
    caption: "A photo waiting to be placed",
    dateLabel: "Date placeholder",
    note: "Koi aisi photo jo dekh kar hamesha ek smile aa jaaye.",
    rotation: 1.8,
  },
  {
    id: "mem-3",
    src: "",
    caption: "Reserved for a real smile",
    dateLabel: "Date placeholder",
    note: "Sirf asli palon ke liye ek chhoti si jagah ♡",
    rotation: -1.4,
  },
];
