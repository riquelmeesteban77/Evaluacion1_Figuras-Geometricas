import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {IonText} from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonItem,
  IonInput,
  IonButton,
  IonImg,
} from '@ionic/angular';
import { Circulo } from '../../modelo/Circulo';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonItem,
    IonInput,
    IonButton,
    IonImg,
    IonText,
  ],
})
export class CirculoComponent {
  radio: number | null = null;
  perimetro: number | null = null;
  mostrarResultado: boolean = false;
  mensajeError: string = '';

  calcular(): void {
    this.mensajeError = '';
    this.mostrarResultado = false;

    if (this.radio === null || this.radio <= 0) {
    this.perimetro = null;
    this.mensajeError = 'Ingresa un radio mayor que 0.';
    return;
  }

  const figura = new Circulo(this.radio);
  this.perimetro = figura.calcularPerimetro();
  this.mostrarResultado = true;

  }
}