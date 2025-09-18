import * as types from "../mutation-types";

// initial state
const state = {
  substituteData: {}
};

// getters
const getters = {
  substituteData: state => state.substituteData
};

// actions
const actions = {
  updateSubstituteData({ commit, state }, { substituteData }) {
    // check data updated or not
    sessionStorage.setItem("updatedSubstituteData", 1);
    commit(types.UPDATE_SUBSTITUTE_DATA, { substituteData });
  }
};

// mutations
const mutations = {
  [types.UPDATE_SUBSTITUTE_DATA](state, { substituteData }) {
    state.substituteData = JSON.parse(JSON.stringify(substituteData));
  }
};

export default {
  state,
  getters,
  actions,
  mutations
};
