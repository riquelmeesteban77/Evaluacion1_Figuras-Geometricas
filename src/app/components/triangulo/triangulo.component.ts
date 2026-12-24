import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonText } from '@ionic/angular';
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
import { TrianguloEscaleno } from '../../modelo/TrianguloEscaleno';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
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
export class TrianguloComponent {
  ladoA: number | null = null;
  ladoB: number | null = null;
  ladoC: number | null = null;
  perimetro: number | null = null;
  mostrarResultado: boolean = false;
  mensajeError: string = '';

  calcular(): void {
    this.mensajeError = '';
    this.mostrarResultado = false;

    if (
      this.ladoA !== null &&
      this.ladoB !== null &&
      this.ladoC !== null &&
      this.ladoA > 0 &&
      this.ladoB > 0 &&
      this.ladoC > 0
    ) {
      const figura = new TrianguloEscaleno(this.ladoA, this.ladoB, this.ladoC);
      this.perimetro = figura.calcularPerimetro();
      this.mostrarResultado = true;
    } else {
      this.perimetro = null;
      this.mensajeError = 'Ingresa los tres lados con valores mayores que 0.';
    }
  }
}