<template >
  <div class="wrapper"
      @mousedown="startAdd"
      @mouseup="handleUp"
      :class="{resizingMouse :resizeable}"
   >
    <img 
      class="imgPieces"
      v-if='substituteData["viewList"]' 
      width="100%" 
      v-for="(s,i) in substituteData['viewList']"
      :key="i+6657"
      :src="s" 
      alt="">
    
    <a 
      @click.prevent="preventA"
      v-for="(a,i) in substituteData['AtagList']"
      :key="i" 
      :id="i"
      :data-index="i"
      :class="{
        aColor:i==substituteData['AtagCurrent'],
        aColorGreen:draggable&&i==substituteData['AtagCurrent'],
        aColorBlue:resizeable&&i==substituteData['AtagCurrent']
        }"
      class="aBg"
      @dblclick.prevent="handleDouble(i,$event)"
      @contextmenu.prevent="handleRight(i,$event)"
      @mouseup="handleUp"
      :href="a.href | filterALink" 
      :data-event="a.event" 
      :style="{
        left:`${a.left}%`, 
        top:`${a.top}%`,
        height:`${a.height}%`,
        width:`${a.width}%`}"
        >
          <span 
            class="aMark"
            @click="selectedA(i,$event)"
            >{{i}}</span>
          <span
            v-if="resizeable"
            class="resizeNode"
            v-for="(r,i) in resizedPos"
            :style="r.style"
            :key="i"
           ></span>

        </a>  
    <!-- 分享模块 start -->
    <!--
    data-shareUrl: 分享链接
    data-shareContent:分享内容
    data-shareTitle:分享内容 
    data-sharePicUrl: 分享图标
    data-agent: 埋点参数
    -->
    <div 
      class="paf_share_module"
      id="shareBox"
      :data-shareUrl="substituteData['shareContent'] && substituteData['shareContent'].url "
      :data-shareContent="substituteData['shareContent'] && substituteData['shareContent'].content "
      :data-shareTitle="substituteData['shareContent'] && substituteData['shareContent'].title "
      :data-sharePicUrl="substituteData['shareContent'] && substituteData['shareContent'].picUrl "
      data-needUid="true"
      data-share="true"
      data-agent="Event_OPSHARE"
      >
        <a href="javascript:;"></a> 
      </div>
    <!-- 分享模块 end -->
  </div>
</template>

<script>
  import getDestination from '@/helpers/getDestination.js'
  import saveSubstituteData from '@/helpers/saveSubstituteData.js'
  import debounce from '@/helpers/debounce.js'
  import getPerPercent from '@/helpers/getPerPercent.js'

  import { mapGetters,  mapActions } from 'vuex'
  export default {
    name:'tpl',
    data(){
      return {
        resizedPos:[
          {style:{right:0,bottom:0,cursor:'e-resize'}
          }],
        draggable: false,
        resizeable: false,
        addable: false,
        addStartPointX: 0,
        domData: null,
        debounceFn: null,
      }
    },
    computed: {
      ...mapGetters([
        'substituteData'
      ]),
    } ,
    mounted() {
      const el = document.documentElement
      el.addEventListener('mousemove', this.handleMove)
      el.addEventListener('mouseup', this.handleUp)
    },
    beforeDestroy(){
      const el = document.documentElement
      el.removeEventListener('mousemove', this.handleMove)
      el.removeEventListener('mouseup', this.handleUp)
    },
    created() {
      const s = saveSubstituteData.bind(this)
      this.debounceFn = debounce(s)
    },
    updated() {
      if(this.substituteData["domData"] !== this.$el.outerHTML) {
        this.domData = this.substituteData["domData"]
        this.$nextTick(()=>{
          this.substituteData["domData"] = this.$el.outerHTML
          this.updateSubstituteData({ substituteData: this.substituteData });
          // this.callMask({maskStatus:false})
          
        })
      }
    },
    watch:{
      domData() {
        this.debounceFn()
      }
    },
    filters: {
      filterALink(value) {
        if(!value) return ''
        // check if href has http 
        if(!!value.match(/^http?.+/)) { 
          // check if url has &history=y
          if(!!value.match(/.?&history=y.?/g)) {
            return value
          }
          if(!!value.match(/\?/g)) {
            return `${value}&history=y`
          }  
          return `${value}?history=y`
        }
        return `https://m.yqb.com/mall/#/detail/${value}?productId=${value}&sellerMerId=600000000450&history=y`

      }
    },
    methods: {
      ...mapActions([
        'updateSubstituteData',
        "callMask"
      ]), 
      pageResized() {
        console.log('page resizing')
      },
      updatePerPercent() {
        const {$el:{clientWidth,clientHeight}} = this  
        const perPercentW = getPerPercent(clientWidth)
        const perPercentH = getPerPercent(clientHeight)
        this.substituteData["PerPercent"] = {w:perPercentW ,h:perPercentH };
        this.updateSubstituteData({ substituteData: this.substituteData });
      },
      preventA() {},
      selectedA(index,e) {
        // update perPercent
        this.updatePerPercent()  
        
        const{left:w,top:h} = this.substituteData['AtagList'][index]
        this.substituteData["AtagOffset"] = {w,h};

        // update a tag current 
        this.substituteData["AtagCurrent"] = index;
        this.updateSubstituteData({ substituteData: this.substituteData });
      },
      startAdd(e) {
        // check if middle button of mouse
        if(e.button == 1) {
          this.addable = true
          this.addStartPointX = e.clientX
        }
      },
      handleRight(index,e) {
        this.selectedA(index,e)
        if(index == this.substituteData['AtagCurrent'] ) {
          this.resizeable= true
          this.draggable = false 
        }
      },
      handleDouble(index,e) {
      
        // update perPercent
        this.updatePerPercent()  
        if(index == this.substituteData['AtagCurrent'] ) this.draggable = true
      },
      handleUp(e) {
        this.draggable = false
        this.resizeable= false 
        this.addable = false
      },

      handleMove(e) {
        if(!this.addable && !this.resizeable && !this.draggable) return

        if(this.addable) {
          const addX = e.pageX - this.addStartPointX
        }
        // for drag
        const{w:perPercentW ,h:perPercentH } = this.substituteData["PerPercent"]

        if(this.draggable) {
          // a tag position top and left
          const w = getDestination(e.pageX,perPercentW )
          const h = getDestination(e.pageY,perPercentH )
          this.substituteData["AtagOffset"] = {w,h};
          const list = this.substituteData['AtagList']
          const index = this.substituteData['AtagCurrent']
          list[index].left = w
          list[index].top = h

          // update aList
          
          this.updateSubstituteData({ substituteData: this.substituteData });
        }
        if(this.resizeable) {
          // a tag position bottom and right 
          const resizingWidth = getDestination(e.pageX,perPercentW )
          const resizingHeight = getDestination(e.pageY,perPercentH )
          
          const resizedWidth = resizingWidth - this.substituteData["AtagOffset"].w
          const resizedHeight = resizingHeight - this.substituteData["AtagOffset"].h
          const list = this.substituteData['AtagList']
          const index = this.substituteData['AtagCurrent']
          list[index].width = resizedWidth 
          list[index].height = resizedHeight  
          
          // update aList
          this.updateSubstituteData({ substituteData: this.substituteData });
        }
      }
    },
  }
</script>

<style lang="less" scoped>
  .wrapper {
    position: relative;
    text-align: left;
  }
  a {
    position: absolute;
    display: block;
  }
  .aColor{
    box-shadow: inset 0 0 20px red;
  }
  .aColorGreen {
    box-shadow: inset 0 0 20px green;
  }
  .aColorBlue{
    box-shadow: inset 0 0 20px blue;
    cursor:nwse-resize;
  }
  .resizingMouse {
    cursor:nwse-resize;
  }
  .aMark {
    position: absolute;
    top:50%; left:50%;
    transform:translate(-50%,-50%);
    color: white;
    background: red;
    padding:10px;
    border: 1px solid red;
    border-radius: 50%;
  }
  .imgPieces {
    display: block;
  }
  .aColor > .resizeNode {
    position: absolute;
    width: 1rem; height: 1rem;
    display: inline-block;
    background-color: red;
  }
  .aBg {
    background: rgba(0,0,0,.5);
    word-break: break-all;
  }
  .aBg:after {
    content: "[埋点：" attr(data-event) "]";
    position: absolute;
    left: 10px; bottom: 10px;
    color: white;
  }

  .aBg:before{
    content: "[链接：" attr(href) "]";
    position: absolute;
    left: 10px; top: 10px;
    color: white;
  }
</style>
