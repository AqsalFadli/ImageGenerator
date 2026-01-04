
export interface ImageState {
  original: string | null;
  edited: string | null;
  mimeType: string | null;
}

export interface HistoryItem {
  id: string;
  prompt: string;
  resultUrl: string;
  timestamp: number;
}
