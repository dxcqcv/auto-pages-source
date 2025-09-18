const Pages = require("../models/pages");
const copy = require("recursive-copy");
const fs = require("fs");
const util = require("util");
const path = require("path");
const archiver = require("archiver");
const parse = require("await-busboy");
const rename = util.promisify(fs.rename);
const mkdir = util.promisify(fs.mkdir);
const readFile = util.promisify(fs.readFile);
const writeFile = util.promisify(fs.writeFile);
const readdir = util.promisify(fs.readdir);
const access = util.promisify(fs.access);
const rm = util.promisify(fs.unlink);
const sharp = require("sharp");
const sizeOf = require("image-size");

const createPages = async ctx => {
  try {
    let dest,
      src = "./templates/pages";
    const { pagesName } = ctx.request.body;
    // Create New Todo from payload sent and save to database
    const newPages = new Pages({ pagesName });
    const savedPages = await newPages.save();
    const { _id: id } = savedPages;
    const opt = {
      filter: ["**/*", "!index.html"]
    };
    dest = `./static/projects/pages-${id}`;
    await copy(src, dest, opt);
    console.info("Copied when creating");
    ctx.body = savedPages;
  } catch (error) {
    console.log(error);
    ctx.throw(500, `error is ${error} when post create pages`);
  }
};

const savePages = async ctx => {
  try {
    const { id, data } = ctx.request.body;
    const pages = await Pages.findById(id);
    // update database
    Object.keys(data)
      .filter(key => data[key] !== undefined)
      .map(key => (pages[key] = data[key]));
    const updatedPages = await pages.save();
    ctx.body = "good";
  } catch (error) {
    console.log(error);
    ctx.throw(500, `error is ${error} when save pages`);
  }
};

const findOne = async ctx => {
  try {
    const { id } = ctx.request.body;
    const pages = await Pages.findById(id);
    ctx.body = pages;
  } catch (error) {
    console.log(error);
    ctx.throw(500, `error is ${error} when find one page`);
  }
};

const getAll = async ctx => {
  try {
    const allPages = await Pages.find({});
    ctx.body = allPages;
  } catch (error) {
    console.log(error);
    ctx.throw(500, `error is ${error} when find all pages`);
  }
};

const downloadPages = async ctx => {
  try {
    const {
      id,
      data: { domData, title: titleData, isAppShare, appShareCode }
    } = ctx.request.body;

    const rawHtml = await readFile(`./templates/pages/index.html`, "utf8");
    let newHtml = rawHtml
      .replace(/<div id="app"><\/div>/g, `<div id="app">${domData}</div>`)
      .replace(/<title>.+<\/title>/g, `<title>${titleData}</title>`)
      .replace(
        /<script type="text\/javascript" src=".\/static.+<\/script>/g,
        ""
      )
      .replace(/"\/static\/projects\/pages-.*?\/img/g, '"./img')
      .replace(/sharepicurl="\./g, 'sharepicurl="')
      .replace(/aColor/g, "")
      .replace(/aBg/g, "")
      .replace(/<span data-v-\w+=\"\" class="aMark">\d+<\/span> <!---->/g, "")
      .replace(
        /onClickCallBackEval\("[\w;'\\\-\/+]+"\)/g,
        `onClickCallBackEval("${appShareCode}")`
      );

    // remove app share when no needs
    if (!isAppShare) {
      newHtml = newHtml.replace(
        /<script id="appshare001">[\s\S]*?<\/script>/g,
        `<script id="appshare001">
          function callNativeHeader() {
          var configJson = {
            title: {
              value: document.title,
              type: 'TitleNormal'
            },
            right: []
          };
          window.YiQianBao.UniversalJSFunction('getNavigationConfig', JSON.stringify(configJson));
        }</script>`
      );
    }
    await writeFile(
      `./static/projects/pages-${id}/index.html`,
      newHtml,
      "utf8"
    );
    const archivePath = "./static/archive/";
    const timecat = Date.now();
    const isArchiveExist = fs.existsSync(archivePath);
    if (!isArchiveExist) await mkdir(archivePath);
    const zipPath = `${archivePath}pages-${id.substring(-1, 4)}-${timecat}.zip`;
    const output = fs.createWriteStream(zipPath);
    const archive = archiver("zip", {
      zlib: { level: 9 }
    });
    archive.pipe(output);
    await archive
      // append files from a sub-directory and naming it `new-subdir` within the archive
      .directory(`./static/projects/pages-${id}`, `./pages-${id}`)
      .finalize();
    ctx.body = zipPath;
  } catch (error) {
    console.log(error);
  }
};

const uploadView = async (ctx, next) => {
  // the body isn't multipart, we can't parse it
  if (!ctx.request.is("multipart/*")) return await next;
  let timecat, filename, fileExtname;
  const uploadDir = "./uploads/";

  const uploadedPics = await readdir(uploadDir);

  await Promise.all(
    uploadedPics
      .filter(ext => ext.match(/.(jpg|jpeg|png)/))
      .map(f => rm(`${uploadDir}/${f}`))
  );

  const parts = parse(ctx, {
    autoFields: true,
    checkFile(fieldname, file, filename) {
      fileExtname = path.extname(filename);
      if (!fileExtname.match(/.(jpg|jpeg|png)/)) {
        const err = new Error("invalid jpg image");
        err.status = 400;
        return err;
      }
    }
  });
  try {
    let part;
    while ((part = await parts)) {
      timecat = `-${Date.now()}.`;
      // add timecat to img
      const partFilename = part.filename.split(".");
      filename = ["original", timecat, ...partFilename.slice(1, 2)].join("");
      // check dir exist
      const isUploadDirExist = fs.existsSync(uploadDir);
      if (!isUploadDirExist) await mkdir(uploadDir);

      await promiseUploadFileWrite({ part, file: `${uploadDir}${filename}` });
    }

    const { pid, isShare } = parts.fields.reduce((obj, key) => {
      // 0 is a key name, 1 is a value
      obj[key[0]] = key[1];
      return obj;
    }, {});
    const copyTo = `./static/projects/pages-${pid}/img/`;

    const imgCopyOptions = {
      overwrite: true,
      expand: true,
      filter(file) {
        return file === filename;
      }
    };
    // copy to right place
    const copyDone = await copy(uploadDir, copyTo, imgCopyOptions);
    console.log("copy image done!!");
    // del img from ./upload
    const [{ src }] = copyDone;
    const rmList = [src];

    const oldImgs = await readdir(copyTo);
    if (isShare !== "noshare") {
      await Promise.all(
        oldImgs.filter(n => n.match(/^share-/)).map(o => rm(`${copyTo}${o}`))
      );

      await rename(
        `${copyTo}${filename}`,
        `${copyTo}${filename.replace(/^original/, "share")}`
      );
      ctx.body = `${copyTo}${["share", filename.split("-")[1]].join("-")}`;
      return await next;
    }

    await Promise.all(
      oldImgs.filter(n => n.match(/^view/)).map(o => rm(`${copyTo}${o}`))
    );
    const pieces = 10;

    const imageAddr = `${copyTo}${filename}`;
    // get img height
    var dimensions = sizeOf(imageAddr);
    const pieceHeight = parseInt(dimensions.height / pieces);

    const offsetTopList = [];
    const previewImgPath = [];

    // if (!fs.existsSync("./static/uploads")) fs.mkdirSync("./static/uploads");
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
        .toFile(`${copyTo}views${i}${timecat}jpg`);

    // push position to list
    for (let i = 0; i < pieces; i++) {
      offsetTopList.push(pieceHeight * i);
      previewImgPath.push(`${copyTo.substr(1)}views${i}${timecat}jpg`);
    }
    // cut image to pieces
    await Promise.all(offsetTopList.map(extract));
    console.log("split imgs done");

    // clear sharp cache
    sharp.cache(false);
    await Promise.all(
      oldImgs.filter(n => n.match(/^original/)).map(o => rm(`${copyTo}${o}`))
    );
    ctx.body = previewImgPath;
  } catch (error) {
    console.log(error);
  }
};

module.exports = {
  createPages,
  savePages,
  uploadView,
  findOne,
  downloadPages,
  getAll
};

function promiseUploadFileWrite({ part, file }) {
  return new Promise((res, rej) => {
    const writeStream = fs.createWriteStream(file);

    part.pipe(writeStream);
    writeStream
      .on("error", err => {
        rej(err);
      })
      .on("finish", res);
  });
}
