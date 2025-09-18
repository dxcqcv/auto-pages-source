import Vue from "vue";
import Vuex from "vuex";
import currentProject from "./modules/currentPages";
import updateSubstituteData from "./modules/updateSubstituteData";
import callMask from "./modules/callMask";

Vue.use(Vuex);

export default new Vuex.Store({
  modules: {
    callMask,
    currentProject,
    updateSubstituteData
  }
});
