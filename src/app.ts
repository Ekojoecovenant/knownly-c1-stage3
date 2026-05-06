import express, { Application } from 'express';
import adminRoutes from "./routes/admin.route";

const app: Application = express();

app.use(express.json());

app.use("/api/admin", adminRoutes);

export default app;