import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { registerRoutes } from "./routes";

// Load environment variables
dotenv.config();

async function main() {
  const app = express();
  const port = process.env.PORT || 3001;

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Register API routes
  const server = await registerRoutes(app);

  // Start server
  server.listen(port, () => {
    console.log(`🚀 Server running at http://localhost:${port}`);
    console.log(`📊 API endpoints available at http://localhost:${port}/api`);

    // Start Gmail reply watcher
    import('./gmail-reply-watcher').then((mod) => {
      mod.startGmailReplyWatcher(`http://localhost:${port}`);
    }).catch((e) => console.error('❌ Failed to start Gmail watcher:', e));
  });
}

main().catch(console.error);
