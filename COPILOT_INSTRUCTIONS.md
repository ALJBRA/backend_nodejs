# Instruções de Código para este projeto

Este projeto deve usar **ES Modules (ESM)**, seguindo as regras abaixo:

- Sempre usar `import/export` em vez de `require/module.exports`.
- Usar `"type": "module"` no `package.json`.
- Adicionar a extensão `.js` em imports relativos (ex: `import x from "./file.js";`).
- Substituir `__dirname` e `__filename` por:
  ```js
  import { dirname } from "path";
  import { fileURLToPath } from "url";
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = dirname(__filename);
  ```
