export default function uploadFile({
  event,
  context,
  callback,
  url,
  imgId,
  filterPath,
  formId,
  pid,
  // prevTimecat,
  isShare = "noshare"
  // sharePrevFilename = "noPrev"
}) {
  let file = event.target.files || event.dataTransfer.files;

  if (!window.FileReader) {
    alert("浏览器太老，换谷歌56版本以上");
    return false;
  }
  if (!file.length) {
    alert("没有选择图片");
    return false;
  }

  const filename = file[0].name;

  console.log("upload img name: ", filename);
  if (!filename.match(/.(jpg|jpeg|png)$/i)) {
    alert("只能上传jpg或png格式的图片");
    return false;
  }
  // if (!filename.match(/^[a-zA-Z0-9.]*$/)) {
  //   alert("上传的图片名只能是字母数字");
  //   // context.addNotification({
  //   //   msg: "上传的图片名只能是字母数字",
  //   //   context: "error"
  //   // });
  //   return;
  // }
  // const path = filterPath(sessionStorage.getItem("url"));
  // if (!path) {
  //   context.addNotification({ msg: "没有项目路径", context: "error" });
  //   return;
  // }
  // if (file[0].size > 102400) {
  //   alert("图片不能大于100KB");
  //   return;
  // }
  let formData = new FormData();
  formData.append("uploadFile", file[0]);
  formData.append("pid", pid);
  // formData.append("prevTimecat", prevTimecat);
  formData.append("isShare", isShare);
  // formData.append("sharePrevFilename", sharePrevFilename);

  return context.$http.post(url, formData);
}
