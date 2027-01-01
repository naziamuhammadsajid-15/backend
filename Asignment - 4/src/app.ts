import express from "express";
import authRoutes from "./routes/auth.routes";

const app = express();

app.use(express.json());

app.use((req, res, next) => {
    console.log("Request:", req.method, req.url);
    next();
});

app.get("/", (req, res) => {
    res.send("User Authentication API is running");
});

app.use("/auth", authRoutes);

export default app;