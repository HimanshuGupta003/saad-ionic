import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ModalController } from '@ionic/angular';
import { DiaryEntry } from '../../models/diary-entry.interface';
import { DiaryService } from '../../services/diary';
import { Geolocation, Position } from '@capacitor/geolocation';

// Import the Camera plugin
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Component({
  selector: 'app-entry-editor',
  templateUrl: './entry-editor.page.html',
  styleUrls: ['./entry-editor.page.scss'],
  standalone: true,
  imports: [
    IonicModule, 
    CommonModule, 
    FormsModule
  ]
})
export class EntryEditorPage implements OnInit {
  
  @Input() entryId: string | null = null;
  public pageTitle: string = 'New Entry';
  
  // Form data variables
  private entry: DiaryEntry | undefined;
  public entryDate: string = new Date().toISOString();
  public entryTitle: string = '';
  public entryContent: string = '';
  public entryMood: string = 'neutral';
  private entryLocation: { lat: number, lng: number } | null = null;
  public locationStatus: string = 'Getting location...';
  public entryTagsString: string = '';
  public entryPhoto: string | undefined = undefined;

  constructor(
    private modalCtrl: ModalController,
    private diaryService: DiaryService
  ) { }

  ngOnInit() {
    if (this.entryId) {
      this.pageTitle = 'Edit Entry';
      this.entry = this.diaryService.getEntryById(this.entryId);
      if (this.entry) {
        // Pre-fill the form
        this.entryDate = this.entry.date;
        this.entryTitle = this.entry.title;
        this.entryContent = this.entry.content;
        this.entryMood = this.entry.mood || 'neutral';
        
        if (this.entry.tags) {
          this.entryTagsString = this.entry.tags.join(', ');
        }
        
        this.entryPhoto = this.entry.photo;

        if (this.entry.location) {
          this.entryLocation = this.entry.location;
          this.locationStatus = 'Location saved.';
        } else {
          this.getCurrentLocation();
        }
      }
    } else {
      this.getCurrentLocation();
    }
  }

  async getCurrentLocation() {
    try {
      const coordinates: Position = await Geolocation.getCurrentPosition();
      this.entryLocation = {
        lat: coordinates.coords.latitude,
        lng: coordinates.coords.longitude
      };
      this.locationStatus = 'Location captured!';
    } catch (e) {
      console.error('Error getting location', e);
      this.locationStatus = 'Could not get location.';
      this.entryLocation = null;
    }
  }
  
  async addPhoto() {
    // --- THIS IS THE FIX ---
    // We have REMOVED the 'await Camera.requestPermissions();' line
    // which was causing the crash.
    // -----------------------
    
    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.Uri,
      source: CameraSource.Prompt,
      width: 600
    });

    this.entryPhoto = image.webPath;
  }
  
  removePhoto() {
    this.entryPhoto = undefined;
  }

  dismissModal() {
    this.modalCtrl.dismiss(null, 'cancel');
  }

  saveEntry() {
    const tagsArray = this.entryTagsString
      .split(',') 
      .map(tag => tag.trim()) 
      .filter(tag => tag.length > 0); 

    const entryData = {
      id: this.entry ? this.entry.id : null, 
      date: this.entryDate,
      title: this.entryTitle,
      content: this.entryContent,
      mood: this.entryMood,
      location: this.entryLocation,
      tags: tagsArray,
      photo: this.entryPhoto
    };
    
    this.modalCtrl.dismiss(entryData, 'confirm');
  }
}