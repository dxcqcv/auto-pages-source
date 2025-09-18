const {
  createPages,
  savePages,
  uploadView,
  findOne,
  downloadPages,
  getAll
} = require("../controllers/pages");
const router = require("koa-router")();
router.post("/createPages", createPages);
router.post("/savePages", savePages);
router.post("/uploadView", uploadView);
router.post("/findOne", findOne);
router.post("/downloadPages", downloadPages);
router.get("/getAll", getAll);

module.exports = router;
