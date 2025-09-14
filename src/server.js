import app from "./app.js";
import { testConnection } from "./db.js";
import { connectRedis } from "./redis.js";
import "./services/email/emailWorker.js";

const port = process.env.PORT || 3001;

(async () => {
  await testConnection();
  await connectRedis();
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
})();
