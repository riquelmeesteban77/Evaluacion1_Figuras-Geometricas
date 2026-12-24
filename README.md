# Figuras Geométricas — Ionic & Angular

Aplicación móvil/web desarrollada con **Ionic 9** y **Angular 22** (componentes *standalone*) para calcular el perímetro de figuras geométricas básicas (**Círculo** y **Triángulo escaleno**), incluyendo validaciones de entrada y visualización de diagramas.

## 📸 Vista previa

| Selección de figura | Cálculo de Triángulo | Cálculo de Círculo |
| :---: | :---: | :---: |
| *(Reemplazar con captura)* | *(Reemplazar con captura)* | *(Reemplazar con captura)* |

## ✨ Funcionalidades

- Selección dinámica de figura geométrica mediante `ion-select`.
- Cálculo de perímetro para:
  - **Círculo:** $P = 2 \pi r$
  - **Triángulo escaleno:** $P = a + b + c$
- Validación de campos vacíos o valores inválidos con mensajes de error (`ion-text`).
- Interfaz adaptable en escritorio y móvil utilizando `ion-card` e `ion-img`.

## 🗂️ Estructura del proyecto

```text
src/
├── app/
│   ├── components/
│   │   ├── circulo/       # Componente standalone para Círculo
│   │   └── triangulo/     # Componente standalone para Triángulo escaleno
│   ├── home/              # Página principal y selector de figura
│   └── modelo/            # Clases y lógica de cálculo geométrico
└── assets/
    └── img/               # Diagramas de las figuras geométricas
