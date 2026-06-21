# 📦 GestiPro - Sistema de Gestión de Inventario

### 🎓 Universidad Nacional de Villarrica del Espíritu Santo (UNVES)
**Facultad Politécnica** **Cátedra:** Programación Web Avanzado  
**Docente:** Prof. Angel Inchausti  
**Desarrollado por:** Evelin Alcaraz  
**Año:** 2026  

---

## 🚀 Descripción del Proyecto
**GestiPro** es una aplicación web SPA (*Single Page Application*) diseñada para la administración y control dinámico de inventarios de productos. El sistema ofrece una interfaz interactiva adaptada con soporte nativo para **Modo Oscuro**, validaciones en tiempo real y una arquitectura orientada a componentes eficientes.

Este proyecto fue desarrollado como entrega práctica correspondiente a la **Segunda Evaluación Parcial**, demostrando capacidades avanzadas en el desarrollo frontend, optimización de renderizado en el cliente y empaquetado de módulos modernos.

---

## 🛠️ Tecnologías Utilizadas

* **Core Framework:** [Vue.js 3](https://vuejs.org/) (Options API para gestión estructurada de estado).
* **Build Tool & Dev Server:** [Vite](https://vitejs.dev/) (Configurado mediante módulos nativos `.mjs` para análisis asíncrono de dependencias).
* **Estilos y UI:** [Tailwind CSS](https://tailwindcss.com/) (Diseño adaptativo, transiciones fluidas y selectores dinámicos para modo oscuro).
* **Gestión de Estado:** Estado Reactivo Local en Memoria Volátil (RAM).

---

## 📊 Características Principales & Indicadores Satisfechos

1.  **CRUD Completo en el Cliente (ABM):** Flujo síncrono de operaciones para Alta, Baja y Modificación de registros de inventario sin recarga de página, utilizando reactividad del Virtual DOM.
2.  **Búsqueda Avanzada y Propiedades Computadas (`computed`):** Filtrado multidimensional en tiempo real (por coincidencia de texto, umbral de precio máximo mediante controles deslizantes y disponibilidad de existencias) optimizado mediante almacenamiento en caché nativo de Vue.
3.  **Diseño Identitario Personalizado:** Implementación de una paleta cromática de alta fidelidad basada en contrastes profundos (Tono base Uva `#624763`) y bordes dinámicos vinculados a los identificadores únicos de las categorías de productos.
4.  **Feedback Asíncrono (UX):** Despacho de notificaciones temporales (*toasts*) para la confirmación de operaciones mediante temporizadores no bloqueantes.
5.  **Interfaz Adaptativa:** Soporte completo de modo claro/oscuro inyectado dinámicamente mediante directivas de enlace de clases (`:class`).

---

## ⚙️ Instrucciones de Ejecución Local

Para levantar el entorno de desarrollo de forma local, asegúrese de contar con [Node.js](https://nodejs.org/) instalado y ejecute los siguientes comandos en la terminal desde el directorio del proyecto:

1. Entrar a la carpeta de la aplicación:
   ```bash
   cd sistema-unves