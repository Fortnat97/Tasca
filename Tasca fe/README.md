# Tasca 👛 - Gestione Finanze Personali

Un'applicazione mobile-first per la gestione completa delle finanze personali, creata con Angular 17+ e Ionic 7+.

## Caratteristiche Principali

- 📊 Dashboard con visione d'insieme delle finanze
- 💰 Gestione entrate e uscite
- 📋 Storico completo delle transazioni
- 📈 Grafici e statistiche analitiche
- 💳 Gestione di più conti
- 📱 Design responsive e minimalista
- 🌓 Supporto Dark Mode
- 🎨 Interfaccia moderna con palette colori curata

## Stack Tecnico

- **Framework**: Angular 17+ (Standalone Components)
- **UI Framework**: Ionic 7+
- **Mobile**: Capacitor
- **Styling**: SCSS
- **Routing**: Angular Router
- **Icons**: Ionicons

## Installazione

### Prerequisiti

- Node.js 18+
- npm o yarn
- Ionic CLI

```bash
npm install -g @ionic/cli
```

### Setup

1. Clona o scarica il progetto
2. Installa le dipendenze:

```bash
npm install
```

3. Avvia il server di sviluppo:

```bash
ionic serve
```

L'app sarà disponibile all'indirizzo `http://localhost:8100`

## Struttura del Progetto

```
src/
├── app/
│   ├── app.component.ts          # Root component
│   ├── app.routes.ts              # Routing configuration
│   ├── tabs/                      # Tab layout
│   ├── home/                      # Home dashboard
│   ├── transactions/              # Transaction list
│   ├── add-transaction/           # Add transaction form
│   ├── charts/                    # Analytics & charts
│   └── settings/                  # Settings page
├── theme/
│   └── variables.scss             # Color palette and styles
├── global.scss                    # Global styles
└── index.html                     # Entry point
```

## Navigazione

L'app utilizza una tab bar inferiore con 5 sezioni principali:

1. **🏠 Home** - Dashboard con saldo totale, ultimi movimenti e budget
2. **📋 Transazioni** - Elenco raggruppato per data con filtri categoria
3. **➕ Aggiungi** - FAB centrale per nuove transazioni
4. **📊 Grafici** - Statistiche e andamenti mensili
5. **⚙️ Impostazioni** - Profilo, conti, categorie e preferenze

## Palette Colori

- **Primario**: #6C63FF (Viola)
- **Successo/Entrate**: #00C896 (Verde Menta)
- **Pericolo/Uscite**: #FF6B6B (Rosso Corallo)
- **Accenti Categoria**: Colori differenziati per ogni categoria

## Data Mock

L'applicazione utilizza dati mock statici hardcodati nei component TypeScript:

- 15+ transazioni di esempio
- Saldi e budget predefiniti
- Dati storici per grafici e statistiche
- Categorie e conti di esempio

Non sono integrate chiamate HTTP o sistemi di storage. Tutti i dati sono statici per scopi dimostrativi.

## Funzionalità Implementate

✅ Layout responsive (375px - 768px+)
✅ Dark Mode tramite CSS variables Ionic
✅ Animazioni e transizioni fluide
✅ Swipe gesture su transazioni
✅ Grafici SVG per statistiche
✅ Form fluido per l'aggiunta transazioni
✅ Search e filtri visivi
✅ Interfaccia completamente in italiano
✅ Supporto Capacitor per iOS/Android

## Nota Importante

Questa è un'applicazione **solo UX/UI** con dati mock. Non sono presenti:

- ❌ Services HTTP o API calls
- ❌ State management (NgRx, Akita, etc.)
- ❌ Local storage o database
- ❌ Logiche di business
- ❌ Autenticazione

L'app è progettata per dimostrare il design e l'interfaccia utente. Per un'app di produzione, aggiungere i servizi e la logica di backend necessari.

## Compatibilità Browser

- Chrome/Chromium (85+)
- Safari (15+)
- Firefox (78+)
- Edge (85+)

## Mobile (con Capacitor)

```bash
# Aggiungere piattaforme
ionic cap add ios
ionic cap add android

# Sincronizzare i file
ionic cap sync

# Aprire in IDE native
ionic cap open ios
ionic cap open android
```

## Licenza

Questo progetto è disponibile per uso personale e di apprendimento.

---

**Tasca 👛** - Gestisci le tue finanze con stile! 💰
