// replace raw html
let fs = require("graceful-fs");
let projectName = require("./getProjectName");

let emptyDir = require("empty-dir");

let checkAppShare = true;

if (fs.existsSync("./appShareCode")) {
  checkAppShare = emptyDir.sync("./appShareCode");
}

function readFilePr(addr) {
  return new Promise((res, rej) => {
    if (!fs.existsSync(addr)) return res("");
    fs.readFile(addr, "utf8", (err, data) => {
      if (err) rej(err);
      res(data);
    });
  });
}

// var readAddr = ['./data/data.txt',]

(async function main() {
  try {
    const [domData, titleData, appShareCode, indexData] = await Promise.all([
      readFilePr("./data/data.txt"),
      readFilePr("./titleName/data.txt"),
      readFilePr("./appShareCode/data.txt"),
      readFilePr(`./${projectName}/index.html`)
    ]);

    let newHtml = indexData
      .replace(/<div id="app"><\/div>/g, `<div id="app">${domData}</div>`)
      .replace(/<title>.+<\/title>/g, `<title>${titleData}</title>`)
      .replace(
        /<script type="text\/javascript" src=".\/static.+<\/script>/g,
        ""
      )
      .replace(/"http:\/\/127.0.0.1:3033\/static/g, '"./static')
      .replace(/aColor/g, "")
      .replace(/aBg/g, "")
      .replace(/<span data-v-\w+=\"\" class="aMark">\d+<\/span> <!---->/g, "")
      .replace(
        /onClickCallBackEval\("[\w;'\\\-\/]+"\)/g,
        `onClickCallBackEval("${appShareCode}")`
      );
    // remove app share when no needs
    if (checkAppShare) {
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

    fs.writeFile(
      `./${projectName}/index.html`,
      newHtml,
      "utf8",
      err => (err ? console.log(err) : console.log("html replaced"))
    );
  } catch (err) {
    console.error(err);
  }
})();
