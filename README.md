# 🎮 HeroQuest Kids (HabitMonsters)

> **App de Hábitos Diarios y Gamificación Estilo RPG / Duolingo**
> Diseñada para motivar a los niños a través de misiones del mundo real, avatares interactivos, rachas, escudos de vida y recompensas reales configuradas por los padres.

---

## 🌟 Concepto y Filosofía de Gamificación

En lugar de ser un registro de conducta tradicional (que suele ser tedioso o punitivo), **HeroQuest Kids** transforma la rutina diaria en un videojuego tipo Rogue-lite / RPG:

1. **Aciertos Positivos (+XP y +Monedas de Oro 🪙):**
   - Cumplir tareas, mantener el orden o ser amable otorga experiencia para subir de nivel y monedas de oro acumulables.
2. **Deslices o Fallas (Mecánica de Escudo / Vidas ❤️):**
   - **Nunca se restan puntos de experiencia** para evitar la desmotivación.
   - En su lugar, cada niño inicia el día con **3 Corazones de Escudo (❤️❤️❤️)**.
   - Si ocurre una falta de respeto o un berrinche, pierde 1 ❤️.
   - **Bono de "Día Perfecto":** Terminar el día con sus 3 corazones intactos desbloquea un bono nocturno de **+50 XP** y **+15 🪙**.
3. **Rachas y Multiplicadores de Fuego (Estilo Duolingo 🔥):**
   - Días consecutivos activos multiplican la recompensa (1.2x, 1.5x o 2.0x).
4. **Tienda de Recompensas Reales:**
   - Las monedas de oro se canjean por privilegios reales acordados en casa (helados, 30 min extra de videojuegos, elegir película de la noche, paseos de fin de semana).
5. **Raid Colaborativo Familiar (Boss Battle 👾):**
   - El *Gólem del Desorden* tiene una barra de vida compartida. Cada tarea realizada por cualquier hermano le resta vida hasta desbloquear un premio para toda la familia.

---

## 🏗️ Arquitectura de Datos Relacional (4 Capas)

Para mantener total consistencia contable y trazabilidad histórica, el sistema opera en 4 capas estrictas:

```
┌────────────────────────────────────────────────────────┐
│  CAPA 1: Núcleo de Cuentas y Niños (Héroes)           │
│  - Perfiles, Nivel, XP, Monedas, Escudo Diario (3 ❤️) │
└──────────────────────────┬─────────────────────────────┘
                           │
┌──────────────────────────▼─────────────────────────────┐
│  CAPA 2: Catálogo y Reglas de Hábitos                  │
│  - Categorías (Escuela, Hogar, Zen, Salud)            │
│  - Aciertos (+XP/+🪙) vs Deslices (-1 ❤️)              │
└──────────────────────────┬─────────────────────────────┘
                           │
┌──────────────────────────▼─────────────────────────────┐
│  CAPA 3: Registro Transaccional (Libro Mayor / Ledger) │
│  - Historial inmutable de deltas: XP, Monedas y Vidas │
│  - Timestamp, Notas y Auditoría contable               │
└──────────────────────────┬─────────────────────────────┘
                           │
┌──────────────────────────▼─────────────────────────────┐
│  CAPA 4: Economía de Recompensas e Insignias           │
│  - Tienda de premios reales, canjes y aprobación       │
│  - Badges (Señor de los Platos, Sabio, Maestro Zen)   │
└────────────────────────────────────────────────────────┘
```

---

## 🚀 Cómo Ejecutar la Aplicación

La carpeta está ubicada al mismo nivel que `crm-seguros`:
```bash
cd /Users/davidtoris/Documents/kids-track
```

### 1. Iniciar en modo desarrollo
```bash
npm run dev
```
> La aplicación estará disponible en: **http://localhost:3005** (o en el puerto asignado).

### 2. Construir para producción
```bash
npm run build
npm start
```

---

## 🛡️ Vistas Principales

### 1. Vista Niños (Modo Aventura)
- **Avatar Dinámico:** Muestra el héroe (Caballero Dorado, Dragona Zen, Superhéroe Cósmico) con expresiones y efectos según su estado de escudo diario.
- **Selector de Héroes:** Cambia al instante entre hermanos (Leo, Mia, Santi).
- **Barra de Progreso XP:** Nivel actual, porcentaje y puntos restantes para el próximo nivel.
- **Misiones de Hoy:** Filtros por categorías (Escuela, Hogar, Zen, Rutinas) y botón *"¡Misión Cumplida!"* con confeti y sonido.
- **Raid Familiar:** Batalla contra el Gólem del Desorden con barra de vida sincronizada.
- **Tienda y Trofeos:** Modales interactivos para solicitar canjes y ver insignias desbloqueadas.

### 2. Vista Padres (Modo Comandante)
- **Acceso Protegido por PIN:** Por defecto `1234` (o botón de *Demo Pass*).
- **One-Tap Logger:** Calificación rápida de aciertos (+XP / +🪙) o deslices (-1 ❤️) con un solo toque por hijo.
- **Libro Mayor y Timeline:** Filtros por niño, tipo de acción y búsqueda de notas para auditoría completa.
- **Gestor de Reglas:** Crea o elimina hábitos y asigna recompensas y costos de escudo.
- **Aprobación de Canjes:** Revisa las solicitudes de los niños para marcarlas como *"Aprobado y Entregado"* o *"Rechazar y Devolver Monedas"*.
- **Configuración Familiar:** Respaldo y restauración del estado de demostración de fábrica.

---

## 🔊 Audio y Efectos Visuales
- **Web Audio API:** Sintetizador sin dependencias externas que emite tonos limpios estilo RPG de 8-bit (recolección de monedas, fanfarria de subida de nivel, alerta de escudo).
- **Canvas Confetti:** Explosiones de confeti multicolor, estrellas y monedas de oro.
