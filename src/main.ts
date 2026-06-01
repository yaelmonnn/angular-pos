import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

//Aqui es donde se establece la configuración general de la compilación de angular
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
