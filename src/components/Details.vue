
<template>
  <div class="details">
    <Tpl 
    ></Tpl>
    <Control></Control>
    <GlobalMask :globalLoading="maskStatus"></GlobalMask>
  </div>
</template>

<script>
import Control from '@/components/Control'
import Tpl from '@/components/Tpl'
import GlobalMask from './GlobalMask.vue'

import { mapGetters,  mapActions } from 'vuex'

export default {
  name: 'app',
  components:{Control,Tpl, GlobalMask},

  computed: {
    ...mapGetters([
      'substituteData',
      'currentPid',
      "maskStatus"
    ]),
  } ,
  async mounted() {
    try {
      const findOneData = {id: sessionStorage.getItem("pid")}
      const {data} = await this.$http.post('/api/findOne',findOneData)
      // init substittue data 
      Object.keys(data).map(key => this.substituteData[key] = data[key])
      
      this.updateSubstituteData({ substituteData: this.substituteData });
    } catch (error) {
      console.log(error) 
    }
  },
  methods: {
    ...mapActions([
      'updateSubstituteData',
    ]) 
  }
}
</script>

<style>

.details {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
}
li {
  list-style: none;
}
input {
  width:40px;
}
button {
  cursor: pointer;
}

</style>
