import * as types from "../mutation-types";

// initial state
const state = {
  currentPid: null
};

// getters
const getters = {
  currentPid: state => state.currentPid
};

// actions
const actions = {
  updateCurrentPid({ commit, state }, { pid }) {
    commit(types.UPDATE_CURRENT_PID, { pid });
  }
};

// mutations
const mutations = {
  [types.UPDATE_CURRENT_PID](state, { pid }) {
    state.currentPid = pid;
  }
};

export default {
  state,
  getters,
  actions,
  mutations
};
