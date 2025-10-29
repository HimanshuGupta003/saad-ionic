import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EntryEditorPage } from './entry-editor.page';

const routes: Routes = [
  {
    path: '',
    component: EntryEditorPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EntryEditorPageRoutingModule {}
