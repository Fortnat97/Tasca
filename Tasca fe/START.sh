#!/bin/bash

# TASCA 👛 - QUICK START SCRIPT
# Avvia immediatamente l'app Ionic

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  🎉 TASCA 👛 - Gestione Finanze Personali"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📍 Percorso progetto: $(pwd)"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installando dipendenze..."
    npm install
    echo ""
fi

# Check if npm@latest
echo "✅ Dipendenze pronte"
echo ""

# Display commands
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  COMANDI DISPONIBILI:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "  🚀 Per avviare l'app:"
echo "     $ ionic serve"
echo ""
echo "  📱 Per aggiungere iOS:"
echo "     $ ionic cap add ios"
echo ""
echo "  📱 Per aggiungere Android:"
echo "     $ ionic cap add android"
echo ""
echo "  🔄 Per sincronizzare con Capacitor:"
echo "     $ ionic cap sync"
echo ""
echo "  🍎 Per aprire in Xcode (iOS):"
echo "     $ ionic cap open ios"
echo ""
echo "  🤖 Per aprire in Android Studio:"
echo "     $ ionic cap open android"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📖 Documentazione:"
echo "   • README.md - Guida principale"
echo "   • PROJECT_SUMMARY.md - Riassunto progetto"
echo "   • CHECKLIST.md - Verifiche completamento"
echo "   • STRUCTURE.md - Struttura file"
echo "   • STATISTICS.md - Statistiche codice"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "💡 Pronti a partire? Esegui:"
echo "   $ ionic serve"
echo ""
echo "✨ Poi apri http://localhost:8100 nel browser"
echo ""
