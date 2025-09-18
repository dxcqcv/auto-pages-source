import * as types from "../mutation-types";

// initial state
const state = {
  maskStatus: false
};

// getters
const getters = {
  maskStatus: state => state.maskStatus
};

// actions
const actions = {
  callMask({ commit, state }, { maskStatus }) {
    commit(types.CALL_MASK, { maskStatus });
  }
};

// mutations
const mutations = {
  [types.CALL_MASK](state, { maskStatus }) {
    state.maskStatus = maskStatus;
  }
};

export default {
  state,
  getters,
  actions,
  mutations
};
