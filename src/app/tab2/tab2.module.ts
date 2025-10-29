import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Tab2Page } from './tab2.page';

import { Tab2PageRoutingModule } from './tab2-routing.module';

// --- 1. Import our editor page ---
import { EntryEditorPage } from '../pages/entry-editor/entry-editor.page';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    Tab2PageRoutingModule,
    Tab2Page,
    EntryEditorPage, // <-- 2. Add it to the imports
  ],
  declarations: [],
})
export class Tab2PageModule {}