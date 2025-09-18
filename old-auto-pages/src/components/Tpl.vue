<template >
  <div class="wrapper"
      v-send
      @mousedown="startAdd"
      @mouseup="handleUp"
      :class="{resizingMouse :resizeable}"
   >
    <img 
      class="imgPieces"
      v-if='imgUrl' 
      width="100%" 
      v-for="(s,i) in imgUrl"
      :key="i"
      :src="s" 
      alt="">
    
    <a 
      @click.prevent="preventA"
      @contextmenu.prevent="handleRight"
      v-for="(a,i) in aList"
      :key="i" 
      :id="i"
      :data-index="i"
      :class="{
        aColor:i==aTagCurrent,
        aColorGreen:draggable&&i==aTagCurrent,
        aColorBlue:resizeable&&i==aTagCurrent
        }"
      class="aBg"
      @dblclick.prevent="handleDouble(i,$event)"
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
      v-for="(s,i) in share"
      class="paf_share_module"
      :key="i" 
      :data-shareUrl="s.url"
      :data-shareContent="s.content"
      :data-shareTitle="s.title"
      :data-sharePicUrl="s.picUrl"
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
  import getDestination from '../modules/getDestination.js'

  export default {
    name:'tpl',
    props:['aList','share','imgUrl','aTagCurrent','aTagOffset','perPercent'],
    data(){
      return {
        resizedPos:[
          {style:{right:0,bottom:0,cursor:'e-resize'}
          }],
        draggable: false,
        resizeable: false,
        addable: false,
        addStartPointX: 0,
      }
    },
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
      pageResized() {
        console.log('page resizing')
      },
      preventA() {},
      selectedA(index,e) {
        console.log(e.target.nodeName.toLowerCase())
        // update highlight a tag offset
        const{w:perPercentW ,h:perPercentH } = this.perPercent
        const w = getDestination(e.target.parentNode.offsetLeft,perPercentW ) 
        const h = getDestination(e.target.parentNode.offsetTop,perPercentH ) 
        this.$emit('getAtagOffset', {w,h})

        // update a tag current 
        this.$emit('getAtagCurrent',index)
      },
      startAdd(e) {
        // check if middle button of mouse
        if(e.button == 1) {
          this.addable = true
          this.addStartPointX = e.clientX
        }
      },
      handleRight(e) {
        this.$emit('getAtagCurrent',e.target.id)
        if(this.aTagCurrent == e.target.id){
          this.resizeable= true
          this.draggable = false 
        }
      },
      handleDouble(index,e) {
        if(index == this.aTagCurrent ) this.draggable = true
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
        const{w:perPercentW ,h:perPercentH } = this.perPercent

        if(this.draggable) {
          // a tag position top and left
          const w = getDestination(e.pageX,perPercentW )
          const h = getDestination(e.pageY,perPercentH )
          this.$emit('getAtagOffset', {w,h})
          this.aList[this.aTagCurrent].left= w
          this.aList[this.aTagCurrent].top= h

          // update aList
          this.$emit('getAtagAttr',this.aList)
        }
        if(this.resizeable) {
          // a tag position bottom and right 
          const resizingWidth = getDestination(e.pageX,perPercentW )
          const resizingHeight = getDestination(e.pageY,perPercentH )
          
          const resizedWidth = resizingWidth - this.aTagOffset.w
          const resizedHeight = resizingHeight - this.aTagOffset.h
          this.aList[this.aTagCurrent].width = resizedWidth 
          this.aList[this.aTagCurrent].height = resizedHeight  

          // update aList
          this.$emit('getAtagAttr',this.aList)
        }
      }
    },
    directives: {
      send: {
        update: (el,binding,vnode) => {

          // get newest elm
          vnode.context.$nextTick(()=>{
            let xhr = new XMLHttpRequest()
            const DONE = 4
            xhr.open('POST','/data')
            xhr.setRequestHeader('Content-Type', 'application/json;charset=UTF-8')
            xhr.onreadystatechange = function() {
              if(xhr.readyState === DONE) {
                if(this.status == 200) {
                  const response = xhr.responseText
                } else {
                  throw 'network err'
                }
              }
            }
            xhr.send(JSON.stringify({data:vnode.elm.outerHTML}))
          })

        }
      }
    }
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
