import { Queue } from "bullmq";
import { client } from "../../redis.js";

// Criando a fila de envio de e-mails usando a conexão já existente
const emailQueue = new Queue("emailQueue", { connection: client });

export default emailQueue;
