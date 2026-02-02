# Evaluación Técnica – Mobile Engineer (React Native / Expo)

## Objetivo

El objetivo de esta evaluación es comprender el enfoque de la persona candidata al momento de diseñar, estructurar y desarrollar una aplicación mobile real, así como su capacidad para resolver problemas habituales de producto, arquitectura y performance.

No se espera una solución perfecta ni completamente finalizada, sino una implementación **funcional, clara y bien fundamentada**, con foco en buenas prácticas de desarrollo.

---

## Contexto

Se provee una aplicación base desarrollada con **Expo + React Native**, que incluye:

- Store global de **Redux** ya configurado
- Arquitectura básica de acceso a API
- Pantalla de **Login parcialmente implementada**
- Pantalla de **Chat base implementada**
- Ejemplo funcional de **socket listener para mensajes de texto**
- Un **problema de performance introducido de manera intencional** (performance leak)

A partir de esto, se deberá completar y extender la aplicación.

---

## Uso de la API

Hemos desarrollado una API de mensajería básica para que puedas probar la aplicación. Podés acceder a ella a través del siguiente link:

👉 https://github.com/toremsoftware/messaging-api-for-eval

Dentro del archivo README.md vas a encontrar las instrucciones para levantarla de forma local. Ten en cuenta que esta API tiene como único objetivo facilitar el desarrollo de la aplicación; no es necesario ni esperado que realices cambios sobre ella, ya que no forma parte de la evaluación.

---

## Alcance del desafío

### 1. Autenticación y Splash Screen

- Completar la implementación del **Login**, utilizando **React Query** para la comunicación con la API
- Al autenticarse correctamente:
  - Persistir el token en el dispositivo (mecanismo de almacenamiento a elección)
- Al iniciar la aplicación:
  - Si existe un token válido almacenado, se deberá ingresar directamente a la aplicación
  - En caso contrario, se deberá mostrar la pantalla de Login
- **Splash Screen** (parcialmente implementada): Lo mencionado anteriormente se deberá ejecutar mientras se muestra la splash screen.

---

### 2. Navegación

- Agregar en el Header del chat un botón de Logout e implementar el **ruteo de pantallas** entre:
  - Login
  - Chats
- Se puede utilizar:
  - Una librería de navegación
  - O una solución nativa/custom

La elección queda a criterio de la persona candidata.

---

### 3. Mensajería

#### Envío de mensajes

- Implementar envío de **mensajes de imagen** (layout en Message/Layout/Image.tsx):
  - Utilizando **expo-camera**
  - Agregar un botón de adjuntar a la izquierda del input y al presionarlo se deberá abrir un **Action Sheet** con las siguientes opciones:
    - Cámara (habilitada)
    - Fototeca (deshabilitada)
    - Archivo (deshabilitada)
    - Audio (deshabilitada)

> Las opciones deshabilitadas deben ser visibles, pero no funcionales.

#### Recepción de mensajes

- Implementar la **recepción de mensajes vía socket**: Si todo lo anterior se realizó correctamente, esto debería funcionar automáticamente con el socket listener de nuevo mensaje ya implementado.

---

### 4. Listado de mensajes

- Implementar **paginación de mensajes**
- Utilizar **virtualización** para el renderizado del listado
- Tener en cuenta consideraciones de performance y escalabilidad del chat

---

### 5. Performance

- La aplicación contiene **un problema de performance introducido de manera intencional**
- Se espera que:
  - El problema sea identificado
  - Se explique brevemente su causa
  - Se proponga y/o implemente una solución (total o parcial)

---

## Adicionales (no excluyentes)

Los siguientes puntos no son obligatorios, pero serán considerados un plus:

- Propuestas de mejora de **arquitectura** y/o **performance** general de la aplicación
- Integración de **NativeWind**:
  - Instalación
  - Uso en al menos algunas pantallas o componentes
- Implementación de un sistema de **notificaciones o feedback visual** para errores en la comunicación con la API

---

## Criterios de evaluación

- Claridad y calidad del código
- Organización del proyecto
- Manejo de estado y side effects
- Uso adecuado de hooks
- Manejo de errores
- Decisiones técnicas y fundamentos
- Identificación y resolución de problemas de performance

---

## Entrega

- Repositorio con el código final
- README actualizado (puede ser este mismo) que incluya:
  - Decisiones técnicas relevantes
  - Posibles mejoras con más tiempo disponible
  - Problemas detectados (por ejemplo, el performance leak)

Para entregar la evaluación, deberás comprimir la solución en un archivo `.zip` (no `.rar`) y subirla en el siguiente formulario: https://forms.gle/g3j5m5C8ZEV42yxU8.

---

## Notas finales

No existe una única forma correcta de resolver el desafío. Se valoran especialmente las soluciones simples, claras y bien razonadas, por sobre implementaciones innecesariamente complejas.

Desde el equipo de Torem te deseamos mucha suerte! 🍀

---

## Resolución del Desafío

### Decisiones Técnicas Relevantes

*   **Gestión de Estado y Data Fetching**: Se migró de una implementación manual con Redux a **React Query (TanStack Query)**. Esto simplificó drásticamente el manejo de caché, estados de carga/error y la paginación (infinite scroll) en el chat, eliminando la necesidad de gestionar manualmente el estado global para datos efímeros del servidor.
*   **Seguridad y Persistencia (SecureStore)**: Se implementó la persistencia del token de sesión utilizando `expo-secure-store` en lugar de mantenerlo en el store de Redux o Async Storage. Esto garantiza que las credenciales sensibles estén encriptadas en el dispositivo y desacopladas del estado global de la UI, mejorando la seguridad y previniendo accesos no intencionados.
*   **Estilos con NativeWind**: Se adoptó **NativeWind (Tailwind CSS)** para estandarizar los estilos, mejorar la velocidad de desarrollo y facilitar el mantenimiento, reemplazando las hojas de estilo tradicionales de React Native.
*   **Optimizaciones de Rendimiento (Memoización)**: Se utilizaron técnicas de memoización (`React.memo`, `useMemo`, `useCallback`) para prevenir re-renderizados innecesarios en componentes complejos y evitar cálculos costosos en cada render, asegurando la fluidez de la aplicación.

### Problemas Detectados y Soluciones


*   **Mala Configuración de React Query**: Se detectó que el `QueryClient` se instanciaba *dentro* del componente raíz. Esto provocaba que el cliente (y su caché) se reinicializaran en cada renderizado, rompiendo la persistencia de datos y causando re-fetchs innecesarios. Además, la configuración por defecto `enabled: false` impedía el funcionamiento declarativo de la librería. **Solución**: Se movió la instancia fuera del ciclo de vida de los componentes (singleton) y se habilitaron las queries por defecto (`enabled: true` implícito). **Pros**: Esto permite aprovechar el caching automático, la deduplicación de requests y simplifica el código al no requerir disparar los fetchs manualmente.
*   **Procesamiento Costoso en UI Thread**: La implementación anterior transformaba el estado global completo (`Object.values(events)`), lo ordenaba (`Array.sort`) y creaba nuevas instancias de `Date` en *cada renderizado* del componente de lista. Esto bloqueaba el thread de UI a medida que crecía el historial de chat. **Solución**: La migración a **React Query** eliminó este cuello de botella, ya que los datos se recuperan paginados y estructurados desde la API. Se eliminó el ordenamiento costoso en el cliente para el historial completo, delegando el ordenamiento al backend y memoizando las transformaciones necesarias para la visualización.
*   **Abuso de Selectores Redux (Factory Selectors)**: Componentes como `Message` y `Regular` utilizaban selectores dinámicos (`getChatEventPropertyById`) que retornaban una *nueva referencia de función* en cada renderizado. Esto impedía que `react-redux` memoizara los valores correctamente, forzando re-renders costosos en cada mensaje de la lista ante cualquier cambio en el store, incluso si los datos del mensaje no cambiaban. **Solución**: La eliminación de Redux a favor de pasar datos por props (proveyéndolos desde el `Query` en el padre) eliminó esta complejidad y sobrecarga de procesamiento, asegurando que solo los componentes que realmente cambian se re-rendericen.

### Posibles Mejoras 

*   **Testing**: Implementar tests unitarios (Jest) y de integración (Detox) para asegurar la estabilidad flujos como Login y Chat.
*   **Manejo de Errores UX**: Mejorar el feedback visual ante errores de red.
*   **Migración a FlashList**: Reemplazar `FlatList` por `Shopify FlashList` para mejorar drásticamente el performance de renderizado en listas largas.
*   **Simplificación de API**: Refactorizar la capa de API para eliminar la complejidad de los repositorios genéricos y la herencia excesiva, adoptando un enfoque más funcional y simple.

