// vitest.config.js
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node", // Ambiente Node.js
    globals: true, // Permite usar globals como `describe`, `it`, `expect`
    timeout: 10000, // Timeout padrão para cada teste
    include: ["tests/**/*.test.js"], // Padrão de arquivos de teste
    coverage: {
      reporter: ["text", "html", "json"], // Tipos de relatórios de cobertura
    },
  },
});
