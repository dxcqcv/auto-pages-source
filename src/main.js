// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import Vue from "vue";
import App from "./App";
import Vuetify from "vuetify";
import VueRx from "vue-rx";
import router from "./router";
import store from "./store";
import Axios from "axios";
Vue.prototype.$http = Axios;

// fonts and icons for vuetify
/* eslint-disable no-unused-vars */
import RobotoMaterial from "./assets/fonts/roboto-woff/robotoMaterial.css";
// vuetify style
import "./assets/styles/main.styl";
Vue.use(Vuetify);
Vue.use(VueRx);

Vue.config.productionTip = false;

/* eslint-disable no-new */
new Vue({
  el: "#app",
  router,
  store,
  components: { App },
  template: "<App/>"
});
