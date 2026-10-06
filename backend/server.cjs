const fs = require("fs");
const path = require("path");

const logFile = path.join(__dirname, "startup-error.log");

function log(message) {
  fs.appendFileSync(logFile, `${new Date().toISOString()} ${message}\n`);
}

process.on("uncaughtException", (error) => {
  log(error && error.stack ? error.stack : String(error));
});

process.on("unhandledRejection", (error) => {
  log(error && error.stack ? error.stack : String(error));
});

(async () => {
  try {
    log(`starting PORT=${process.env.PORT || ""} NODE_ENV=${process.env.NODE_ENV || ""}`);
    try {
      const { runMigrations } = require("./migrate.cjs");
      await runMigrations();
      log("migrations finished");
    } catch (error) {
      log(`migrations skipped: ${error && error.message ? error.message : error}`);
    }
    const { createApp } = await import("./dist/app.js");
    log(
      `db host=${process.env.DB_HOST || ""} user=${process.env.DB_USER || ""} name=${process.env.DB_NAME || ""} ssl=${process.env.DB_SSL || ""}`,
    );
    try {
      const { seedContent } = require("./seed-content.cjs");
      const summary = await seedContent();
      log(`content seed: ${summary}`);
    } catch (error) {
      log(`content seed failed: ${error && error.message ? error.message : error}`);
    }
    const app = createApp();
    let port = process.env.PORT || 4000;
    if (typeof PhusionPassenger !== "undefined") {
      PhusionPassenger.configure({ autoInstall: false });
      port = "passenger";
    }
    app.listen(port, () => {
      log(`listening on ${port}`);
    });
  } catch (error) {
    log(error && error.stack ? error.stack : String(error));
    process.exit(1);
  }
})();
