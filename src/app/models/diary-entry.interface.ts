export interface DiaryEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  mood?: string;
  location?: {
    lat: number;
    lng: number;
  };
  tags?: string[];

  // --- ADD THIS LINE ---
  photo?: string; // Will store the file URI of the photo
  // -------------------
}