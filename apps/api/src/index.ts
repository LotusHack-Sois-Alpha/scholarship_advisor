import dotenv from "dotenv";
import path from "path";
dotenv.config({ path: path.resolve(__dirname, "../../../.env") });
import app from "./app";

const PORT = process.env.API_PORT ? parseInt(process.env.API_PORT, 10) : 4000;

app.listen(PORT, () => {
  console.log(`🚀  Hunter API ready at http://localhost:${PORT}`);
});
