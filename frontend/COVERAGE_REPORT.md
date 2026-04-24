# Coverage Report — frontend
Fecha: 2026-04-24  |  Stack: TypeScript/React/Vite  |  Directorio: frontend/

## Resumen
| Métrica | Valor |
|---------|-------|
| Estado | 🟡 PARCIAL |
| Cobertura total | N/A |
| Tests ejecutados | 12 |
| Tests pasados | 8 |
| Tests fallidos | 4 |

## Cobertura por archivo
| Archivo | Cobertura |
|---------|-----------|
| src/hooks/useUsers.ts | 100% |
| src/hooks/useItems.ts | 100% |
| src/hooks/useDocumentos.ts | PARCIAL |
| src/hooks/useFichas.ts | PARCIAL |

## Tests fallidos / errores
- `useDocumentos.uploadDocumento uploads and adds to list` — El mock no actualiza el estado correctamente (act() warning)
- `useFichas.createFicha creates and adds to list` — El mock no actualiza el estado correctamente (act() warning)
- `useFichas.addItem adds requirement to ficha` — undefined no es iterable
- `useFichas.fetchRequerimientos loads requerimientos for ficha` — estado requerimientos no se actualiza correctamente

## Output completo
```
 RUN  v4.1.5 /workspace/81e425b6-5e4c-49e0-89cd-b75cbbcae4b5/frontend
      Coverage enabled with v8

 ❯ tests/hooks/useFichas.test.ts (4 tests | 3 failed) 101ms
      × createFicha creates and adds to list 28ms
      × addItem adds requirement to ficha 5ms
      × fetchRequerimientos loads requerimientos for ficha 4ms

 ❯ tests/hooks/useDocumentos.test.ts (3 tests | 1 failed) 84ms
      × uploadDocumento uploads and adds to list 52ms

 Test Files  2 failed | 2 passed (4)
      Tests  4 failed | 8 passed (12)
   Start at  14:51:40
   Duration  10.21s
```