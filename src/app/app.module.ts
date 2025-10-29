import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';

import { IonicStorageModule } from '@ionic/storage-angular';
import { Drivers } from '@ionic/storage';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component'; // Import the component

@NgModule({
  declarations: [], // <-- FIX: REMOVE AppComponent from here
  imports: [
    BrowserModule,
    IonicModule.forRoot(),
    AppRoutingModule,
    IonicStorageModule.forRoot({
      name: '__diaryDB',
      driverOrder: [Drivers.LocalStorage] 
    }),
    AppComponent // <-- FIX: IMPORT the standalone component here
  ],
  providers: [{ provide: RouteReuseStrategy, useClass: IonicRouteStrategy }],
  // FIX: REMOVE the 'bootstrap' array
})
export class AppModule {}