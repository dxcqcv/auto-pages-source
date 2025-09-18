<template>
<div class="mask headlessScreen" v-if="globalLoading">
  <v-layout align-center class="headlessScreen">
    <v-flex >
      <v-progress-circular indeterminate v-bind:size="120" class="primary--text"></v-progress-circular>
    </v-flex>
  </v-layout>
</div>
</template>

<script>
export default {
  props: ['globalLoading'],
  data() {
    return {
      loadingTimer: null,
      loading: false
    }
  },
  mounted() {
    // this.loadingTimer && clearTimeout(this.loadingTimer)
    // if(this.globalLoading) this.loadingTimer = setTimeout(() => this.loading = true, 1000)
  },
  beforeDestroy() {
    // clearTimeout(this.loadingTimer)
    // this.loading = false
  } 
}
</script>

<style lang="stylus">
.headlessScreen
  height 100vh 

.mask
  background-color rgba(0,0,0,0.8)
  position fixed
  top 0
  left 0
  right 0
  bottom 0
  z-index 3

.custom-loader 
  animation loader 1s infinite
  display flex

@keyframes loader 
  from 
    transform rotate(0)
  to 
    transform rotate(360deg)
</style>


