# Task Manager — Proyecto Fase 2 (Plan de Estudio Frontend)

## Introducción

Este proyecto consiste en el desarrollo de una aplicación web de gestión de tareas utilizando **React** y **Vite**. Su propósito es aplicar conceptos fundamentales de desarrollo frontend, incluyendo componentes, estado, formularios, enrutamiento básico y persistencia de datos en el navegador.

## Objetivo del proyecto

Diseñar y construir una herramienta sencilla que permita al usuario organizar tareas diarias, mantenerlas actualizadas y consultarlas de forma clara mediante distintas vistas.

## Descripción del proyecto

La aplicación permite gestionar tareas de manera práctica. El usuario puede crear nuevas tareas, asignar prioridad, categoría y fecha de vencimiento, así como completarlas, editarlas o eliminarlas. Además, incluye filtros para visualizar tareas según su estado y un módulo para revisar las tareas próximas a vencer.

## Tecnologías utilizadas

- React
- Vite
- React Router DOM
- LocalStorage para persistencia

## Alcance del proyecto

El proyecto abarca la implementación de una interfaz funcional para gestionar tareas, con énfasis en la experiencia del usuario, la organización visual de la información y la persistencia de datos en el navegador.

## Metodología

Se siguió un enfoque incremental, comenzando con la creación de la interfaz básica y progresivamente incorporando funcionalidades como filtros, rutas, fechas de vencimiento y acciones de limpieza de tareas.

## Resultados obtenidos

Se desarrolló una aplicación que permite crear, editar, completar, eliminar y filtrar tareas. Además, incorpora navegación entre vistas, persistencia local y una sección para visualizar tareas próximas a vencer.

## Estructura

```
task-manager/
├── index.html
├── package.json
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   └── components/
│       ├── TaskForm.jsx
│       ├── TaskList.jsx
│       ├── TaskItem.jsx
│       └── FilterBar.jsx
└── README.md
```

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`.

## Manual de usuario

### ¿Qué puedes hacer con esta app?

Esta aplicación te permite organizar tus tareas de forma sencilla desde el navegador. Puedes:

- Crear tareas con título, prioridad, categoría y fecha de vencimiento.
- Marcar tareas como completadas o pendientes.
- Editar una tarea directamente desde su tarjeta.
- Eliminar tareas individuales.
- Limpiar todas las tareas completadas.
- Marcar todas las tareas como completadas desde la vista principal.
- Filtrar tareas por estado, categoría, prioridad y fecha.
- Revisar tareas vencidas y próximas a vencer.
- Navegar entre diferentes secciones: tareas, completadas, próximas, acerca de y configuración.

### Cómo usarla

1. Abre la app en el navegador.
2. Escribe una nueva tarea en el formulario principal.
3. Selecciona su prioridad, categoría y fecha de vencimiento si lo deseas.
4. Haz clic en “Agregar”.
5. Usa los botones de cada tarea para completarla, editarla o eliminarla.
6. Navega por las distintas vistas para ver tareas pendientes, completadas o próximas a vencer.

### Cómo validar que está funcionando

1. Instala dependencias:
   ```bash
   npm install
   ```
2. Inicia la aplicación:
   ```bash
   npm run dev
   ```
3. Abre la URL indicada por Vite, normalmente `http://localhost:5173`.
4. Prueba estos casos básicos:
   - Crear una tarea nueva.
   - Completar una tarea.
   - Editar el título o la categoría de una tarea.
   - Eliminar una tarea.
   - Usar los filtros de la vista principal.
   - Entrar a la vista de completadas y usar “Limpiar completadas”.
   - Entrar a la vista de próximas y usar “Limpiar vencidas”.
   - Recargar la página y verificar que las tareas siguen disponibles.
5. Verifica que el proyecto compile correctamente:
   ```bash
   npm run build
   ```

### Señales de que todo funciona bien

- La app carga sin errores.
- Puedes crear, modificar y eliminar tareas.
- Los filtros cambian la lista correctamente.
- Los cambios se conservan al refrescar la página.
- La build de producción termina con éxito.

## Conclusión

El proyecto cumple con el propósito de mostrar una gestión básica de tareas en una aplicación React funcional, con navegación entre vistas y persistencia de datos. Además, permite validar conceptos clave de desarrollo frontend como el manejo de estado, formularios y reutilización de componentes.

## Resumen para exposición

Este proyecto consiste en una aplicación web de gestión de tareas desarrollada con React y Vite. Permite crear, organizar, completar y eliminar tareas de forma sencilla, además de filtrar información por estado, prioridad y fecha. La app incluye navegación entre diferentes vistas y guarda los datos en el navegador para que no se pierdan al recargar la página. Gracias a esto, se pudieron aplicar conceptos fundamentales de frontend como componentes, estado, formularios y persistencia.

## Siguientes pasos (según el plan de estudio)

- Semana 5: conectar `react-router-dom` para tener vistas (ej. `/tareas`, `/tareas/:id`)
- Semana 6: reemplazar `localStorage` por una API real (ej. con `fetch` a un backend o `json-server`)
- Semana 9: extraer `TaskItem` como un Web Component nativo (Custom Element + Shadow DOM)
