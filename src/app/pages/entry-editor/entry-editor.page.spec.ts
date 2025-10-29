import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EntryEditorPage } from './entry-editor.page';

describe('EntryEditorPage', () => {
  let component: EntryEditorPage;
  let fixture: ComponentFixture<EntryEditorPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(EntryEditorPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
