import { Component } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular';
// --- MAKE SURE THESE ARE IMPORTED ---
import { CommonModule, DatePipe, SlicePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
// ------------------------------------

import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { DiaryEntry } from '../models/diary-entry.interface';
import { DiaryService } from '../services/diary';
import { EntryEditorPage } from '../pages/entry-editor/entry-editor.page';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [
    IonicModule,
    // --- AND MAKE SURE THEY ARE HERE ---
    CommonModule,
    FormsModule,
    DatePipe,
    SlicePipe,
  ],
})
export class Tab1Page {
  public entries: DiaryEntry[] = [];

  constructor(
    private diaryService: DiaryService,
    private modalCtrl: ModalController,
    // --- 2. INJECT the Sanitizer ---
    private sanitizer: DomSanitizer
  ) {}

  ionViewWillEnter() {
    this.loadEntries();
  }

  loadEntries() {
    this.entries = this.diaryService.getEntries();
  }

  getMoodEmoji(mood: string | undefined): string {
    switch (mood) {
      case 'happy': return '😃';
      case 'good': return '😊';
      case 'neutral': return '😐';
      case 'sad': return '😢';
      default: return '';
    }
  }
  
  // --- 3. ADD THIS FUNCTION ---
  /**
   * Bypasses Angular's security to trust the Capacitor file URI.
   * This is required to display photos from the camera.
   */
  getSafePhotoUrl(url: string | undefined): SafeUrl | undefined {
    if (!url) {
      return undefined;
    }
    // This tells Angular "I trust this URL"
    return this.sanitizer.bypassSecurityTrustUrl(url);
  }
  // ----------------------------

  async openEditor(id: string | null = null) {
    const modal = await this.modalCtrl.create({
      component: EntryEditorPage,
      componentProps: { entryId: id }
    });

    await modal.present();
    const { data, role } = await modal.onWillDismiss();

    if (role === 'confirm') {
      if (data && data.id) {
        await this.diaryService.updateEntry(data.id, data);
      } else if (data) {
        await this.diaryService.addEntry(data);
      }
      this.loadEntries();
    }
  }

  async deleteEntry(id: string) {
    await this.diaryService.deleteEntry(id);
    this.loadEntries();
  }
  
  editEntry(id: string) {
    this.openEditor(id);
  }

  createNewEntry() {
    this.openEditor();
  }
}