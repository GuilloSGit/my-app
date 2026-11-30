# NEXT_TASK — Prompt para la próxima sesión

> Lo sobrescribe `/cierre` (paso 6) al final de cada sesión. Para retomar,
> pegar el bloque de abajo como primer mensaje. Última actualización:
> 2026-11-30.

```
Continuamos con congre-zoom (Congregación Media Agua; repo `my-app`, carpeta ~/Projects/my-app). Estado al 30/11: sesión de Zoom recapturada y verificada (8/8 reuniones, drift-check 0 divergencias). zoom-session-check diario (00:20Z) y en rojo si la sesión está vencida; zoom-drift-check semanal (lunes 00:30Z); reconcile/apply cada 10hs.

COMPLETADO (2026-11-30):
- Sesión vencida (último OK 23/11 22:11Z, primer fallo visto 26/11 08:36Z); recapturada y subida por el usuario.
- 7c1f5e5: check-session termina con exit 1 si ok=false (tras guardar y mandar mail) y vuelve a diario. Camino de falla sin probar contra una sesión vencida real.

PRÓXIMAS PRIORIDADES:
1. Ver que el cron diario corra (GitHub lo atrasa varias horas) y cuánto dura la sesión: `gh run list --workflow=zoom-session-check.yml`. Si vuelve a vencer, anotar fecha del último OK y del primer fallo.
2. Reunión del 24/10 (ya pasada): en la base figura `synced` como sábado normal; si la visita del superintendente la afectó, ya no importa.

CONTEXTO TÉCNICO:
- No leer enteros los docs grandes: ZOOM_AUTOMATION.md tiene tabla índice (sección → línea); PROGRESS.md solo las últimas 10 entradas, el resto en `docs/historial/`. Cadena de crons: ZOOM_AUTOMATION.md → "Cadena de crons". Gotcha de la UI de Zoom: ARCHITECTURE.md → Gotchas conocidos.
- Sesión local: `zoom-automation/.session/zoom-storage-state.json` (capturada 30/11); no usar la del CI en local. Cuenta jworg.zoom.us, UI en inglés.
- Next 16: lint = `eslint .`. Playwright requiere `npx playwright install chromium`.
- Antes de reintentar un `create` fallido: listMeetingIds()/check-session. Acciones irreversibles contra Zoom real y deploys: pedir confirmación.
- Verificar antes de pushear: lint, build, test:run, tsc (+ zoom-automation), Playwright.
- Sin líneas Co-Authored-By ni atribución a Claude en commits/PRs.
```
