import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import authRoutes from "./routes/authRoutes.js";
import errorMiddleware from "./middlewares/errorMiddleware.js";

import swaggerUi from "swagger-ui-express";
import { setupSwagger } from "../docs/swagger.js";

const app = express();

// Middlewares de configuração
app.use(cors({ origin: process.env.CORS_ORIGIN }));
app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));

// Rotas de autenticação
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});
app.use("/auth", authRoutes);

// Rota para exibir a documentação no navegador
setupSwagger(app);

// Middleware de tratamento de erros
app.use(errorMiddleware);

export default app;
