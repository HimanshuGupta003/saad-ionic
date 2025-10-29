import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { DiaryEntry } from '../models/diary-entry.interface';

const STORAGE_KEY = 'diaryEntries';

@Injectable({
  providedIn: 'root'
})
export class DiaryService {
  private _storage: Storage | null = null;
  private _entries: DiaryEntry[] = [];

  constructor(private storage: Storage) {
    this.init();
  }

  async init() {
    const storage = await this.storage.create();
    this._storage = storage;
    await this.loadEntries();
  }

  private async loadEntries() {
    if (!this._storage) {
      await this.init();
    }
    const data = await this._storage?.get(STORAGE_KEY);
    this._entries = data || [];
  }

  private async saveEntriesToStorage() {
    return this._storage?.set(STORAGE_KEY, this._entries);
  }

  getEntries(): DiaryEntry[] {
    return this._entries.sort((a, b) =>
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  getEntryById(id: string): DiaryEntry | undefined {
    const entry = this._entries.find(entry => entry.id === id);
    return entry ? {...entry} : undefined;
  }

  /**
   * Creates a new diary entry and saves it.
   */
  // --- 1. UPDATE addEntry signature ---
  async addEntry(data: { 
    title: string; 
    date: string; 
    content: string; 
    mood: string; 
    location: { lat: number; lng: number } | null;
    tags: string[];
    photo: string | undefined; // <-- ADDED
  }): Promise<void> {
    const newEntry: DiaryEntry = {
      id: new Date().getTime().toString(),
      title: data.title,
      date: data.date,
      content: data.content,
      mood: data.mood,
      location: data.location || undefined,
      tags: data.tags,
      photo: data.photo // <-- ADDED
    };
    
    this._entries.unshift(newEntry);
    return this.saveEntriesToStorage();
  }

  /**
   * Updates an existing diary entry.
   */
  async updateEntry(id: string, data: DiaryEntry): Promise<void> {
    // This function already accepts the full DiaryEntry object,
    // so no changes are needed. It will automatically save
    // the new 'photo' field.
    const index = this._entries.findIndex(entry => entry.id === id);
    
    if (index > -1) {
      this._entries[index] = data;
      return this.saveEntriesToStorage();
    }
  }

  async deleteEntry(id: string): Promise<void> {
    this._entries = this._entries.filter(entry => entry.id !== id);
    return this.saveEntriesToStorage();
  }
}