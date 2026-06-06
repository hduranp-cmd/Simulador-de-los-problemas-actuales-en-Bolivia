# 📊 Simulador Multi-Escenario de Crisis Económica
### Desarrollo de Soluciones Web en Contexto de Crisis — Programación Web I

Este proyecto consiste en una plataforma web interactiva y educativa diseñada para evaluar, cuantificar y visibilizar los impactos financieros y logísticos derivados de situaciones de crisis socioeconómica en el entorno nacional. A través de tres módulos interactivos basados en modelos matemáticos exactos, el sistema procesa datos en tiempo real mediante la manipulación dinámica del DOM (Document Object Model).

La interfaz gráfica cuenta con un enfoque visual **Modo Oscuro Dramático/Cinematográfico**, diseñado específicamente para integrarse de forma orgánica con las representaciones artísticas de la realidad nacional en cuanto al desabastecimiento, la inflación alimentaria y los bloqueos de rutas viales.

---

## 🛠️ Estructura del Proyecto (Organización de Archivos)

El proyecto sigue una organización modular y limpia para cumplir con las buenas prácticas de desarrollo web, separando de forma estricta las responsabilidades de estructura (HTML5), presentación estética (CSS3) y comportamiento lógico (JavaScript):

```text
proyecto-web-crisis/
│
├── index.html               # Estructura de la plataforma y formularios semánticos
├── README.md                # Documentación técnica del sistema (Este archivo)
│
├── css/
│   └── estilos.css          # Estilos de presentación en Modo Oscuro y Media Queries
│
├── js/
│   └── script.js            # Captura de datos, lógica matemática y control del DOM
│
└── img/
    ├── carburante.jpg       # Arte conceptual - Crisis de abastecimiento de carburantes
    ├── alimentos.jpg        # Arte conceptual - Inflación de la canasta familiar
    └── transporte.jpg       # Arte conceptual - Incremento logístico por desvíos viales


🚀 Escenarios Implementados y Modelos Matemáticos
1. ⛽ Abastecimiento de Carburantes
Descripción: Monitorea la autonomía de las reservas de combustible calculando el consumo neto diario y determinando cuántas jornadas restan antes de alcanzar un nivel crítico de desabastecimiento.

Fórmula:  Consumo Neto Diario = Consumo Diario - Reabastecimiento Diario

Días para Nivel Crítico = (Reserva Inicial - Nivel Crítico) / Consumo Neto Diario

2. 🍎 Precios de Alimentos (Canasta Familiar)
Descripción: Evalúa el impacto directo en el bolsillo del hogar calculando la tasa porcentual de inflación de un insumo básico y determinando el sobrecosto acumulativo mensual familiar.

Fórmula:  Porcentaje de Aumento = ((Precio Actual - Precio Anterior) / Precio Anterior) × 100

Gasto Mensual Extra = (Precio Actual - Precio Anterior) × Cantidad Mensual Consumida

3. 🚌 Gasto en Transporte y Movilidad
Descripción: Calcula las pérdidas financieras semanales y mensuales que asumen los conductores o usuarios debido al aumento de kilometraje forzado por desvíos, tramos alternos o bloqueos.

Fórmula:  Gasto Extra Semanal = (Distancia Desvío - Distancia Normal) × Costo por Km × Viajes Semanales

Gasto Extra Mensual = Gasto Extra Semanal × 4
