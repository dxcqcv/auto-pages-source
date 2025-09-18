// get db.js
require("./server/models/db");

const Koa = require("koa");
const app = new Koa();
const router = require("koa-router")();
const bodyParser = require("koa-bodyparser");
const logger = require("koa-logger");
const port = 3999;
const api = require("./server/router/api");
const path = require("path");
const serve = require("koa-static");
const mount = require("koa-mount");
const historyApiFallback = require("koa2-history-api-fallback");
app.use(bodyParser());
app.use(logger());

app.use(async (ctx, next) => {
  let start = new Date();
  await next();
  let ms = new Date() - start;
  console.log("%s %s - %s", ctx.method, ctx.url, ms);
});

app.on("error", (err, ctx) => {
  console.log("server error", err);
});
// api for operate
router.use("/api", api.routes());
app.use(router.routes());

// avoid refesh 404
app.use(historyApiFallback());
// koa static
app.use(mount("/static", serve(path.resolve("static"))));

app.use(serve(path.resolve("dist")));

app.listen(port, () => {
  console.log(`Koa is listening in ${port}`);
});

module.exports = app;
