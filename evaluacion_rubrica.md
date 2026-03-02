# Evaluación Formativa: Proyecto OverDriveX vs Rúbrica Académica

Este documento detalla el nivel de cumplimiento del proyecto actual frente a los baremos de evaluación, incluyendo las soluciones propuestas y su dificultad **del 1 al 10** para las carencias identificadas.

---

## 📱 1. Aplicación Móvil (`OverDriveXAndroid`)
**Puntuación Estimada:** `Alta (80% - 90%)`, pero con desviaciones estructurales específicas.

| Criterio | Estado / Puntos | Observaciones de Evaluación | Solución Técnica a Implementar | Dificultad |
| :--- | :---: | :--- | :--- | :---: |
| **Arquitectura MVVM** | ✅ **Excelente**<br>`30/30` | Implementación estricta de `ViewModel`, `StateFlow`, uso de `viewModelScope` y separación clara por *features*. | *No requiere cambios.* | - |
| **Capa de Datos (Red)** | ⚠️ **Desviación**<br>`10/10*` | La app consume la API perfectamente mediante llamadas asíncronas, pero usando **Ktor**. La rúbrica exige **Retrofit**. | **Migrar API a Retrofit:**<br>Borrar `KtorClient`. Añadir `Retrofit2` y `Gson/Moshi` a Gradle. Crear interfaces de Retrofit (ej. `@GET("/friends")`). Refactorizar Repositories. | **6 / 10** |
| **Uso de Corrutinas** | ✅ **Excelente**<br>`10/10` | Operaciones pesadas fuera del Main Thread (UI rápida). | *No requiere cambios.* | - |
| **Persistencia Local** | ❌ **Falta**<br>`0/10` | **Crítico:** No hay base de datos local (Room) ni DataStore implementado para caché offline. | **Implementar Caché Local:**<br>Añadir dependencias de `Room`. Crear una `@Entity` y un `Dao` para guardar Matches o Amigos. Que el Repository lea de `Room` si falla la red. | **5 / 10** |
| **UI con Compose** | ✅ **Excelente**<br>`25/25` | Uso de `LazyColumn`, diseño modular, Modifiers correctos y navegación fluida (NavHost + BottomBar). | *No requiere cambios.* | - |
| **Calidad Kotlin** | ✅ **Excelente**<br>`15/15` | Código idiomático, seguro contra nulos y limpio. | *No requiere cambios.* | - |

---

## 💻 2. Aplicación de Escritorio (`OverDriveXWpf`)
**Puntuación Estimada:** `Media (50% - 60%)`. Arquitectura muy sólida, pero faltan módulos requeridos.

| Módulo / Criterio | Estado | Observaciones de Evaluación | Solución Técnica a Implementar | Dificultad |
| :--- | :---: | :--- | :--- | :---: |
| **Login y Registro** | ⚠️ **Parcial** | **Cumple:** Arquitectura SPA (`ContentControl`).<br>**Falta:** Criptografía local, bloqueo tras intentos fallidos y SMTP. | **Bloqueo por fallos:**<br>En `LoginViewModel`, añadir contador `failedAttempts`. Si llega a 3, desactivar el botón 10 segundos con `Task.Delay`. | **2 / 10** |
| **Dashboard Principal** | ⚠️ **Parcial** | **Cumple:** Menú de navegación y modelo MVVM.<br>**Falta:** Audio de fondo y un control UserControl para Mute. | **Fondo Sonoro Multimedia:**<br>Añadir `<MediaElement>` oculto en bucle en `MainWindow.xaml` con `.mp3`. Añadir un `<ToggleButton>` para enlazar la propiedad `IsMuted`. | **3 / 10** |
| **Módulo Configuración** | ❌ **Falta** | Se requiere pantalla completa de Ajustes (ComboBox/Sliders) y **persistencia en archivo** (`.json`/`.xml`). | **Ajustes y Archivos I/O:**<br>Crear `SettingsView.xaml` y ViewModel con Slider (Volumen) y ComboBox (Resolución). Crear `SettingsManager` que guarde/lea un archivo `.json` en `AppData`. | **6 / 10** |
| **Acerca de / Créditos** | ❌ **Falta** | Falta ventana informativa que debe integrar animaciones WPF (`ColorAnimation`, `DoubleAnimation`). | **Vista animada de Créditos:**<br>Crear `CreditsView.xaml`. En evento Loaded o EventTrigger, usar `<DoubleAnimation>` para revelar texto y logos paulatinamente (`Opacity` de 0 a 1). | **4 / 10** |

---

## ⚙️ 3. API y Backend (`OverDriveXAPI` + `OverDriveXOrm`)
**Atención:** Aquí residen las mayores diferencias entre el proyecto y los requerimientos de la escuela.

### API REST
| Requisito | Estado | Observaciones de Evaluación | Solución Técnica a Implementar | Dificultad |
| :--- | :---: | :--- | :--- | :---: |
| **Framework Flask** | ❌ **Peligro** | La API actual está en **FastAPI**. Si se evalúa **Flask**, no cumple el requisito principal. | **Migración 100% a Flask:**<br>Desinstalar fastapi, instalar flask y `flask-jwt-extended`. Reescribir rutas `@app.route()`, funciones bloqueantes en lugar de asíncronas y sustituir `Motor` por driver síncrono. | **9 / 10** |
| **BBDD MongoDB** | ✅ **Excelente** | Operativo con MongoDB Atlas. | *No requiere cambios (salvo el driver si se pasa a Flask).* | - |
| **Autenticación (JWT)** | ✅ **Excelente** | Tokens Bearer en header funcionando. | *No requiere cambios.* | - |
| **Roles** | ❌ **Falta** | Piden permisos diferenciados (ej. Normal vs Admin). | **Roles Administrativos:**<br>Añadir campo `"role": "admin"` en Mongo. Crear un endpoint que verifique que el payload del JWT dice role=admin antes de actuar. | **3 / 10** |

### Aplicación ORM (5 Tablas)
| Requisito | Estado | Observaciones de Evaluación | Solución Técnica a Implementar | Dificultad |
| :--- | :---: | :--- | :--- | :---: |
| **BBDD Relacional y Tablas** | ❌ **Falta** | Módulo no iniciado. Exige BBDD Relacional (Ej. SQLite) con 5 tablas y 3 relaciones. | **Nuevo Proyecto Flask SQLAlchemy:**<br>Hacer un clon mínimo de OverDriveX con base de datos real SQL (`app.db`), crear entidades (User, Match, etc.) con sus relaciones `1-N`, y llenarlo con datos básicos. | **7 / 10** |
| **Patrón Repositorio** | ❌ **Falta** | Las llamadas al ORM deben ir encapsuladas. | **Clases de Repositorio:**<br>Crear una clase de Python `UserRepository` que haga cosas como `db.session.add(user)`. | **3 / 10** |
| **Diagrama E/R** | ❌ **Falta** | Se debe adjuntar un diagrama visual. | **Diagramado (Architecure):**<br>Modelar en Draw.io o Mermaid. | **1 / 10** |
