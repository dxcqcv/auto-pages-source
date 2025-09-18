require("./check-versions")();

var config = require("../config");
if (!process.env.NODE_ENV) {
  process.env.NODE_ENV = JSON.parse(config.dev.env.NODE_ENV);
}

var opn = require("opn");
var path = require("path");
var express = require("express");
var bodyParser = require("body-parser");
const fileUpload = require("express-fileupload");
var xlsx = require("node-xlsx").default;

var router = express.Router();

var webpack = require("webpack");
var proxyMiddleware = require("http-proxy-middleware");
var webpackConfig = require("./webpack.dev.conf");

// advoid EMFILE error in fs
let fs = require("graceful-fs");
let sharp = require("sharp");
let sizeOf = require("image-size");
let multer = require("multer");
const emptyDir = require("empty-dir");
var rm = require("rimraf");
var timecat,
  lastTimecatBg = null,
  lastTimecatShare = null;

// prompt for continue or restart
let inquirer = require("inquirer");
const prompts = [
  {
    type: "input",
    name: "isContinue",
    message: "Do you want to continue? (Y/n)"
  }
];
inquirer
  .prompt(prompts)
  .then(answers => {
    if (!fs.existsSync("./pageconfig")) fs.mkdirSync("./pageconfig");
    let pageconfig = {};
    if (answers.isContinue.toLowerCase() == "y") {
      pageconfig = {
        titleName: "",
        packageName: "",
        imgList: [],
        tagList: [],
        shareConfig: {}
      };
      pageconfig.titleName =
        (fs.existsSync("./titleName/data.txt") &&
          fs.readFileSync("./titleName/data.txt", "utf8")) ||
        "";
      pageconfig.packageName =
        (fs.existsSync("./projectName/data.txt") &&
          fs.readFileSync("./projectName/data.txt", "utf8")) ||
        "";
      let img =
        (fs.existsSync("./static/uploads") &&
          fs.readdirSync("./static/uploads", "utf8")) ||
        [];
      if (img && img.length > 0) {
        pageconfig.imgList = img.filter(item => item.indexOf("share-") < 0);
      }

      let sceneCode =
        (fs.existsSync("./appShareCode/data.txt") &&
          fs.readFileSync("./appShareCode/data.txt", "utf8")) ||
        "";
      pageconfig.shareConfig.needAppShare = !!sceneCode;
      pageconfig.shareConfig.sceneCode = sceneCode;

      let html =
        fs.existsSync("./data/data.txt") &&
        fs.readFileSync("./data/data.txt", "utf8");
      if (html) {
        let taglist = html.match(/<a.*?class=\".*?aBg.*?>.*?<\/a>/g);
        if (taglist && taglist.length > 0) {
          taglist.map((value, index) => {
            let item = {};
            let linkReg = /productId=(.*?)&amp/g,
              styleReg = /style=\"left:\s+(.*?)%;\s+top:\s+(.*?)%;\s+height:\s+(.*?)%;\s+width:\s+(.*?)%;\"/g,
              eventReg = /data-event=\"(.*?)\"/g;
            let link = linkReg.exec(value),
              style = styleReg.exec(value),
              event = eventReg.exec(value);

            item.index = index;
            item.href = link && link[1];
            item.left = style && style[1];
            item.top = style && style[2];
            item.height = style && style[3];
            item.width = style && style[4];
            item.event = event && event[1];
            pageconfig.tagList.push(item);
          });
        }

        let shareDiv = html.match(/<div.*?class=\"paf_share_module\".*?>/g),
          shareUrlReg = /data-shareurl=\"(.*?)\"/g,
          shareDescReg = /data-sharecontent=\"(.*?)\"/g,
          shareTitleReg = /data-sharetitle=\"(.*?)\"/g,
          shareImgReg = /data-sharepicurl=\"(.*?)\"/g;

        if (shareDiv) {
          let shareUrl = shareUrlReg.exec(shareDiv),
            shareDesc = shareDescReg.exec(shareDiv);
          (shareTitle = shareTitleReg.exec(shareDiv)),
            (shareImg = shareImgReg.exec(shareDiv));
          pageconfig.shareConfig.url = (shareUrl && shareUrl[1]) || "";
          pageconfig.shareConfig.desc = (shareDesc && shareDesc[1]) || "";
          pageconfig.shareConfig.title = (shareTitle && shareTitle[1]) || "";
          pageconfig.shareConfig.img = (shareImg && shareImg[1]) || "";
        }
      }
    } else {
      // empty dir
      let checkUploads = emptyDir.sync("./uploads");
      let checkStatic = emptyDir.sync("./static/uploads");
      let checkAppShare = emptyDir.sync("./appShareCode");
      let checkTitleName = emptyDir.sync("./titleName");
      let checkProjectName = emptyDir.sync("./projectName");
      let checkData = emptyDir.sync("./data");
      if (!checkUploads) rm.sync("./uploads/*");
      if (!checkStatic) rm.sync("./static/uploads/*");
      if (!checkAppShare) rm.sync("./appShareCode/*");
      if (!checkTitleName) rm.sync("./titleName/*");
      if (!checkProjectName) rm.sync("./projectName/*");
      if (!checkData) rm.sync("./data/*");
      console.log("clean done");
    }

    fs.writeFile(
      "./pageconfig/pageconfig.json",
      JSON.stringify(pageconfig),
      err => {
        if (err) throw err;
        console.log("write pageconfig success");
      }
    );
    let storageBackground = generateStorage("uploadFile");
    let storageShare = generateStorage("share");
    let storageConfig = generateConfigStorage("config");
    function generateConfigStorage(filename) {
      return multer.diskStorage({
        destination: function(req, file, cb) {
          if (!fs.existsSync("./productlist")) fs.mkdirSync("./productlist");
          cb(null, "productlist");
        },
        filename: function(req, file, cb) {
          cb(null, file.fieldname.replace(/uploadFile/, "productlist.xlsx"));
        }
      });
    }
    function generateStorage(fileName) {
      return multer.diskStorage({
        destination: function(req, file, cb) {
          // check dir exist
          if (!fs.existsSync("./uploads")) fs.mkdirSync("./uploads");
          cb(null, "uploads");
        },
        filename: function(req, file, cb) {
          // time stamp
          // note timecat of share and background is different
          timecat = Date.now();
          cb(
            null,
            file.fieldname.replace(/uploadFile/, `${fileName}-${timecat}.jpg`)
          );
        }
      });
    }
    var uploadBackground = multer({ storage: storageBackground });
    var uploadShare = multer({ storage: storageShare });
    var uploadConfig = multer({ storage: storageConfig });

    // default port where dev server listens for incoming traffic
    var port = process.env.PORT || config.dev.port;
    // automatically open browser, if not set will be false
    var autoOpenBrowser = !!config.dev.autoOpenBrowser;
    // Define HTTP proxies to your custom API backend
    // https://github.com/chimurai/http-proxy-middleware
    var proxyTable = config.dev.proxyTable;

    var app = express();
    app.use(bodyParser.json());
    app.use(bodyParser.urlencoded({ extended: true }));

    if (process.env.NODE_ENV === "production") {
      router.get("/", (req, res, next) => {
        res.sendFile(path.resolve(__dirname, "../auto-pages/index.html"));
      });
      app.use("/", router);

      app.use("/static", express.static("./static"));

      module.exports = app;
    }

    // handle fallback for HTML5 history API
    app.use(require("connect-history-api-fallback")());

    // save update inserted A tags and share info
    postFn({ url: "/data", dirName: "data" });
    // change project name
    postFn({ url: "/projectName", dirName: "projectName" });
    // change title name
    postFn({ url: "/titleName", dirName: "titleName" });
    // change appShareCode
    postFn({ url: "/appShareCode", dirName: "appShareCode" });

    function postFn({ url, dirName }) {
      // app.post('/projectName',(req,res)=>{
      app.post(url, (req, res) => {
        const { data } = req.body;
        // const dirName = 'projectName'
        // const dirName = dirName

        // check dir exist
        if (!fs.existsSync(`./${dirName}`)) fs.mkdirSync(`./${dirName}`);

        let wstream = fs.createWriteStream(`./${dirName}/data.txt`);
        write(wstream, data, err => {
          if (err) res.send(err);
          console.log(`${dirName} be writed`);
          res.send(`${dirName} be writed`);
        });
      });
    }
    // get upload share image
    app.post("/upload/share", uploadShare.single("uploadFile"), (req, res) => {
      if (lastTimecatShare != null) {
        rm.sync(`static/uploads/share-${lastTimecatShare}.jpg`);
        console.log("rm prev share img done");
      }
      const imageAddr = `uploads/share-${timecat}.jpg`;

      sharp(imageAddr)
        .jpeg()
        .toFile(`static/uploads/share-${timecat}.jpg`, err => {
          if (err) {
            console.log(err);
            res.send(err);
            return false;
          }
          console.log("share done");
          res.send(`static/uploads/share-${timecat}.jpg`);
          // save last timecat
          lastTimecatShare = timecat;
        });
    });

    // get upload background image
    app.post(
      "/upload/image",
      uploadBackground.single("uploadFile"),
      (req, res) => {
        const pieces = 10;

        // rm prev piece imgs
        if (lastTimecatBg != null) {
          for (let i = 0; i < pieces; i++) {
            rm.sync(`static/uploads/piece${i}-${lastTimecatBg}.jpg`);
          }
          // rm.sync(`uploads/uploadFile-${lastTimecatBg}.jpg`)
          console.log("rm prev piece imgs done");
        }
        const imageAddr = `uploads/uploadFile-${timecat}.jpg`;
        // get img height
        var dimensions = sizeOf(imageAddr);
        const pieceHeight = parseInt(dimensions.height / pieces);

        const offsetTopList = [];

        if (!fs.existsSync("./static/uploads"))
          fs.mkdirSync("./static/uploads");
        // extract func
        const extract = (pos, i) =>
          sharp(imageAddr)
            .extract({
              left: 0,
              top: parseInt(pos),
              width: dimensions.width,
              height: pieceHeight
            })
            .jpeg()
            .toFile(`static/uploads/piece${i}-${timecat}.jpg`);

        // push position to list
        for (let i = 0; i < pieces; i++) {
          offsetTopList.push(pieceHeight * i);
        }
        // cut image to pieces
        Promise.all(offsetTopList.map(extract)).then(
          () => {
            console.log("piece done");
            // send info to client
            res.send(JSON.stringify({ timecat, pieces }));
            // save last timecat
            lastTimecatBg = timecat;
          },
          reason => {
            console.log(reason);
            res.send(reason);
          }
        );
      }
    );

    // get upload config json
    app.post(
      "/upload/config",
      uploadConfig.single("uploadFile"),
      (req, res) => {
        const workSheetsFromFile = xlsx.parse("./productlist/productlist.xlsx");
        var array = workSheetsFromFile[0].data.filter(item => item.length != 0);
        var result = array.map(item => item[0]);
        res.send(result);
      }
    );
    // write to text func
    function write(stream, data, cb) {
      if (!stream.write(data)) {
        stream.once("drain", cb);
      } else {
        process.nextTick(cb);
      }
    }

    console.log("node_env before");
    console.log(process.env.NODE_ENV);

    if (process.env.NODE_ENV === "development") {
      var compiler = webpack(webpackConfig);

      var devMiddleware = require("webpack-dev-middleware")(compiler, {
        publicPath: webpackConfig.output.publicPath,
        // quiet: true
        noInfo: true
      });

      var hotMiddleware = require("webpack-hot-middleware")(compiler, {
        log: () => {}
      });
      // force page reload when html-webpack-plugin template changes
      compiler.plugin("compilation", function(compilation) {
        compilation.plugin("html-webpack-plugin-after-emit", function(
          data,
          cb
        ) {
          console.log("ready for publish");
          hotMiddleware.publish({ action: "reload" });
          console.log(cb.toString());
          cb();
        });
      });

      // proxy api requests
      Object.keys(proxyTable).forEach(function(context) {
        var options = proxyTable[context];
        if (typeof options === "string") {
          options = { target: options };
        }
        app.use(proxyMiddleware(options.filter || context, options));
      });

      // handle fallback for HTML5 history API
      app.use(require("connect-history-api-fallback")());

      // serve webpack bundle output
      app.use(devMiddleware);

      // enable hot-reload and state-preserving
      // compilation error display
      app.use(hotMiddleware);

      // serve pure static assets
      var staticPath = path.posix.join(
        config.dev.assetsPublicPath,
        config.dev.assetsSubDirectory
      );
      app.use(staticPath, express.static("./static"));
      // app.use(staticPath, express.static('./uploads'))
      var projectName = path.resolve(__dirname, "..").split("/")[
        path.resolve(__dirname, "..").split("/").length - 1
      ];
      var uri = "http://localhost:" + port;

      var _resolve;
      var readyPromise = new Promise(resolve => {
        _resolve = resolve;
      });
      console.log("> Starting dev server...");
      devMiddleware.waitUntilValid(() => {
        console.log("> Listening at " + uri + "\n");
        // when env is testing, don't need open it
        if (autoOpenBrowser && process.env.NODE_ENV !== "testing") {
          opn(uri);
        }
        _resolve();
      });

      var server = app.listen(port);

      module.exports = {
        ready: readyPromise,
        close: () => {
          server.close();
        }
      };
    }
  })
  .catch(err => {
    console.log(err);
  });
