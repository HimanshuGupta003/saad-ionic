import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EntryEditorPageRoutingModule } from './entry-editor-routing.module';

import { EntryEditorPage } from './entry-editor.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EntryEditorPageRoutingModule,
    EntryEditorPage // <-- ADD the standalone component here
  ],
  declarations: [] // <-- REMOVE it from declarations
})
export class EntryEditorPageModule {}