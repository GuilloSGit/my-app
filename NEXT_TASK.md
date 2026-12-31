# NEXT_TASK — Prompt para la próxima sesión

> Lo sobrescribe `/cierre` (paso 6) al final de cada sesión. Para retomar,
> pegar el bloque de abajo como primer mensaje. Última actualización:
> 2026-12-31.

```
Continuamos con congre-zoom (Congregación Media Agua; repo `my-app`, carpeta ~/Projects/my-app). Estado al 31/12: reuniones del 31/12 y 02/01 creadas a mano (reencolando jobs fallidos), zoom_outbox todo en `done`. zoom-session-check diario (00:20Z), drift-check semanal (lunes 00:30Z), reconcile/apply cada 10hs.

COMPLETADO (2026-12-31):
- Jobs 124/125 (`create`) estaban `failed` desde el 28-29/11 (sesión vencida) y nadie se enteró; reencolados y aplicados. Sin cambios de código.

PRÓXIMAS PRIORIDADES:
1. Que un job `failed` se note (propuesto al usuario, pendiente de su OK): correo y corrida en rojo en `apply.ts`, reutilizando el mail y el exit 1 de `check-session.ts`. Evaluar además reencolar solos los `create` futuros fallidos cuando la sesión vuelve (verificando antes con listMeetingIds() que no exista la reunión).
2. Ver cuánto dura la sesión: `gh run list --workflow=zoom-session-check.yml`. Si vence, anotar último OK y primer fallo.

CONTEXTO TÉCNICO:
- Reencolar: PATCH `zoom_outbox` (status=pending, attempts=0, available_at=ahora) con SUPABASE_SERVICE_ROLE_KEY de `.env`, y `gh workflow run zoom-apply-browser.yml`.
- No leer enteros los docs grandes: ZOOM_AUTOMATION.md tiene tabla índice; PROGRESS.md solo las últimas 10 entradas, el resto en `docs/historial/`. Gotchas de la UI de Zoom: ARCHITECTURE.md.
- Sesión local: `zoom-automation/.session/`; no usar la del CI en local. Cuenta jworg.zoom.us, UI en inglés.
- Next 16: lint = `eslint .`. Playwright requiere `npx playwright install chromium`.
- Acciones irreversibles contra Zoom real y deploys: pedir confirmación.
- Verificar antes de pushear: lint, build, test:run, tsc (+ zoom-automation), Playwright.
- Sin líneas Co-Authored-By ni atribución a Claude en commits/PRs.
```
