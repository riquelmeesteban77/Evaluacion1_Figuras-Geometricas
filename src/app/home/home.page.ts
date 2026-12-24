import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TrianguloComponent } from '../components/triangulo/triangulo.component';
import { CirculoComponent } from '../components/circulo/circulo.component';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonSelect,
  IonSelectOption,
} from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    FormsModule,
    CommonModule,
    TrianguloComponent,
    CirculoComponent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonSelect,
    IonSelectOption,
  ],
})
export class HomePage {
  figuraSeleccionada?: 'circulo' | 'triangulo';

  constructor() {}
}
