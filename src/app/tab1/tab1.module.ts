import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Tab1Page } from './tab1.page';

import { Tab1PageRoutingModule } from './tab1-routing.module';

// --- 1. Import our editor page ---
import { EntryEditorPage } from '../pages/entry-editor/entry-editor.page';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    Tab1PageRoutingModule,
    Tab1Page,
    EntryEditorPage, // <-- 2. Add it to the imports
  ],
  declarations: [],
})
export class Tab1PageModule {}