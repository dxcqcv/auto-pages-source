
<template>
  <div id="app">
    <Tpl 
      :aList="aList"  
      :share="share" 
      :imgUrl="imgUrl" 
      :perPercent="perPercent"
      @getAtagOffset="getAtagOffset"
      :aTagOffset="aTagOffset"
      :aTagCurrent="aTagCurrent" 
      @getAtagCurrent="getAtagCurrent"
      v-on:getAtagAttr="getAtagAttr" 
    ></Tpl>
    <Control 
      :aList="aList"  
      :aTagOffset="aTagOffset"
      :page-config="PAGE_CONFIG"
      @getPerPercent="getPerPercent"
      :perPercent="perPercent" 
      v-on:getAtagAttr="getAtagAttr" 
      v-on:getShare="getShare" 
      @getImg="getImg"
      @insertProductId="insertProductId"
      :aTagCurrent="aTagCurrent" 
      @getAtagCurrent="getAtagCurrent"
      @getAtagOffset="getAtagOffset"
      ></Control>
  </div>
</template>

<script>
import Control from './components/Control'
import Tpl from './components/Tpl'
import PAGE_CONFIG from '../pageconfig/pageconfig.json'

export default {
  name: 'app',
  components:{Control,Tpl},
  data() {
    return {
      imgUrl:'',
      aList:  [],
      share:null,
      // shareApp:null,
      perPercent: {w:0,h:0},
      aTagOffset: {w:0,h:0},
      aTagCurrent: 0,
      PAGE_CONFIG: PAGE_CONFIG
    }
  },
  created() {
    if(Object.keys(this.PAGE_CONFIG).length > 0) {
      this.aList = this.PAGE_CONFIG.tagList || [];
      this.imgUrl = (this.PAGE_CONFIG.imgList && this.PAGE_CONFIG.imgList.map(item => 'http://127.0.0.1:3033/static/uploads/' + item)) || [];
    }
  },
  methods: {
    getAtagAttr(arg) {
      this.aList = arg
    },
    getShare(arg) {
      this.share = arg
    },
    // getShareApp(arg) {
    //   this.shareApp = arg
    // },
    getImg(arg) {
      this.imgUrl = arg
    },
    insertProductId(list) {
      let arr = this.aList.map((item, index) => {
        item.href = list[index].toString();
      });
    },
    getAtagCurrent(arg) {
      this.aTagCurrent = arg 
    },
    getAtagOffset(arg) {
      this.aTagOffset = arg 
    },
    getPerPercent(arg) {
      this.perPercent = arg
    }
  }
}
</script>

<style>

#app {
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
