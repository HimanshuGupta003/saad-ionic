import { Component, OnInit } from '@angular/core';
import { IonicModule, Platform } from '@ionic/angular';

// --- 1. IMPORT THE PWA ELEMENTS LOADER ---
import { defineCustomElements } from '@ionic/pwa-elements/loader';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [IonicModule],
})
export class AppComponent implements OnInit {
  constructor(private platform: Platform) {}

  ngOnInit() {
    this.initializeTheme();

    // --- 2. CALL THE LOADER HERE ---
    // This will load the PWA camera/geolocation, etc.
    defineCustomElements(window);
  }

  initializeTheme() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    this.setTheme(prefersDark.matches);
    prefersDark.addEventListener('change', (mediaQuery) => {
      this.setTheme(mediaQuery.matches);
    });
  }

  setTheme(isDark: boolean) {
    document.body.classList.toggle('dark', isDark);
  }
}