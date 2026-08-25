import { Routes } from '@angular/router';
import {HopitalFormComponent} from './components/hopitaux/hopital-form/hopital-form';
import { HopitalListeComponent } from './components/hopitaux/hopital-liste/hopital-liste';
import {PatientFormComponent} from './components/patients/patient-form/patient-form';
import {PatientsListComponent} from './components/patients/patient-liste/patient-liste';
import {RendezVousFormComponent} from './components/rendez-vous/rendez-vous-form/rendez-vous-form';
import {RendezVousListeComponent} from './components/rendez-vous/rendez-vous-liste/rendez-vous-liste';
import { DashboardComponent } from './components/dashboard/dashboard';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'hopitaux', component: HopitalListeComponent },
  { path: 'hopitaux/nouveau', component: HopitalFormComponent },
  { path: 'patients', component: PatientsListComponent },
  { path: 'patients/nouveau', component: PatientFormComponent },
  { path: 'rendez-vous', component: RendezVousListeComponent },
  { path: 'rendez-vous/nouveau', component: RendezVousFormComponent }
];
