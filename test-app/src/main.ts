import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

//start the application using AppComponent and 
// the config file appConfig

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
