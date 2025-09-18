export default async function saveSubstituteData(context) {
  try {
    // const data = {id: this.currentPid, data: this.substituteData}
    const data = {
      id: sessionStorage.getItem("pid"),
      data: this.substituteData
    };
    await this.$http.post("/api/savePages", data);
    // console.log("saved");
  } catch (error) {
    console.log(error);
  }
}
