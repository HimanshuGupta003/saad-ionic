import { Component, OnDestroy } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import * as L from 'leaflet';
import { DiaryService } from '../services/diary';
import { DiaryEntry } from '../models/diary-entry.interface';
import { EntryEditorPage } from '../pages/entry-editor/entry-editor.page';

// --- THIS IS THE FIX ---
// We are manually telling Leaflet where to find its images
// because its default paths are broken in an Ionic app.
// Make sure these paths match your 'angular.json' output.
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'assets/images/marker-icon-2x.png',
  iconUrl: 'assets/images/marker-icon.png',
  shadowUrl: 'assets/images/marker-shadow.png',
});
// ----------------------------------------------------

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class Tab2Page implements OnDestroy {
  private map: L.Map | undefined;
  private markers: L.Marker[] = [];

  constructor(
    private diaryService: DiaryService,
    private modalCtrl: ModalController
  ) {}

  ionViewDidEnter() {
    if (!this.map) {
      this.initMap();
    }
    this.loadEntryPins();
  }

  ngOnDestroy() {
    if (this.map) {
      this.map.remove();
    }
  }

  private initMap(): void {
    this.map = L.map('map').setView([51.505, -0.09], 5);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution:
        '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(this.map);
    
    // This redraws the map correctly now that CSS is fixed
    setTimeout(() => this.map?.invalidateSize(), 0);
  }

  private loadEntryPins(): void {
    if (!this.map) {
      return;
    } 

    this.markers.forEach((marker) => marker.removeFrom(this.map!));
    this.markers = [];

    const entries = this.diaryService.getEntries();
    const entriesWithLocation = entries.filter((entry) => entry.location);

    entriesWithLocation.forEach((entry) => {
      const loc = entry.location!;
      const marker = L.marker([loc.lat, loc.lng]).addTo(this.map!);

      const popupContent = `
        <b>${entry.title}</b>
        <br>
        ${new Date(entry.date).toLocaleDateString()}
        <br>
        <button id="edit-btn-${entry.id}">View/Edit</button>
      `;
      
      marker.bindPopup(popupContent);

      marker.on('popupopen', () => {
        const btn = document.getElementById(`edit-btn-${entry.id}`);
        if (btn) {
          btn.addEventListener('click', () => {
            this.openEntryEditor(entry.id);
          });
        }
      });

      this.markers.push(marker);
    });

    if (entriesWithLocation.length > 0) {
      const group = L.featureGroup(this.markers);
      this.map.fitBounds(group.getBounds().pad(0.5));
    }
  }

  async openEntryEditor(id: string) {
    this.map?.closePopup();
    
    const modal = await this.modalCtrl.create({
      component: EntryEditorPage,
      componentProps: {
        entryId: id,
      },
    });

    await modal.present();
    
    const { role } = await modal.onWillDismiss();
    if (role === 'confirm') {
      this.loadEntryPins();
    }
  }
}