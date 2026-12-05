import express, { type Express, type Request, type Response } from "express";

const app: Express = express();

const PORT = Number(process.env.PORT ?? 3000);

app.get("/health", (req: Request, res: Response) => {
  res.json({ ok: true });
});

app.listen(PORT, () => console.log(`Server is listening on port ${PORT}`));
