const express = require("express");
const { Piscina } = require("piscina");
const path = require("path");
const cluster = require("cluster");

const numCPUs = 1;
const threadsPerProcess = 2;

if (cluster.isPrimary) {
  console.log(`Primary ${process.pid} is running`);

  // Fork workers
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }

  cluster.on("exit", (worker) => {
    console.log(`Worker ${worker.process.pid} died. Forking a new one...`);
    cluster.fork();
  });
} else {
  const port = 3000;
  const app = express();
  const pool = new Piscina({
    filename: path.resolve(__dirname, "worker.js"),
    maxThreads: threadsPerProcess,
  });

  app.get("/", (req, res) => {
    res.send("Hello World");
  });

  app.get("/blocking/:num", async (req, res) => {
    try {
      const result = await pool.run({ num: req.params.num });
      res.json({ result });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}
