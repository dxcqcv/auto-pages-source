<template>
  <div
    v-if="isPackUp" 
    :class="{
      boxLeft:!togglePos,
      boxRight:togglePos,
      boxBottom:!toggleUpDown,
      boxTop:toggleUpDown
      }"
    class="packupBox">
    <mu-float-button 
      @click="togglePackUp"
      icon="star" 
      class="demo-float-button"/>
  </div>
  <div 
    v-else
    class="controlBox" :class="{
    boxLeft:!togglePos,
    boxRight:togglePos,
    boxBottom:!toggleUpDown,
    boxTop:toggleUpDown
    }"   >
    <div class="inner" >
      <mu-paper class="controlWrapper">
        <mu-paper>
          <mu-list>
            <mu-list-item disabled title="添加框" describeText="添加需要的元素"/>
          </mu-list>
          <mu-divider />
          <mu-list>
            <mu-text-field 
              @input="updateContents($event,'titleName','/titleName',noResponseCb)"
              class="titleName"
              label="1.填写页面title"  
              hintText="页面title"  
              :value="titleName" 
              labelFloat/><br>
            <mu-text-field 
              @input="updateContents($event,'projectName','/projectName',noResponseCb)"
              class="projectName"
              label="2.填写项目打包名"  
              hintText="英文或拼音缩写"  
              :value="projectName" 
              labelFloat/><br>
            <mu-raised-button label="3. 上 传 视 觉 稿" >
              <input @change="handleUpload"  name="background" class="image-file" type="file" />
            </mu-raised-button>
            <p>
              <mu-raised-button class="shareButton" :primary="isAtag" label="4. 开始加A标签" v-on:click="extendA" id="new" ></mu-raised-button>
            </p>
            <p>
              <mu-raised-button label="4.5 上传链接文件">
                <input @change="handleConfigUpload" name="background" class="image-file" type="file" />
              </mu-raised-button>
            </p>
            <p>
              <mu-raised-button class="shareButton" :primary="isShare" label="5. 添 加 分 享 " @click="addShare" ></mu-raised-button>
            </p>
          </mu-list>
          <mu-divider />
          <mu-raised-button label="向左" class="togglePosButton" v-if="togglePos" v-on:click='toggle'></mu-raised-button>
          <mu-raised-button label="向右" class="togglePosButton" v-else v-on:click='toggle'></mu-raised-button>
          <mu-raised-button label="向下" class="" v-if="toggleUpDown" v-on:click='toggleUpDownButton'></mu-raised-button>
          <mu-raised-button label="向上" class="" v-else v-on:click='toggleUpDownButton'></mu-raised-button>

        </mu-paper>
        <mu-paper class="controlExtend">
          <ul class="aListBox" v-if="isAtag">
            <li 
              class="controlLi"
              v-for="(a,i) in aList" 
              :key="i"
              v-if="aTagCurrent== i"
              >
              <mu-raised-button :secondary="isAtag" label="继续加A标签" v-on:click="addA" id="new" ></mu-raised-button>
              <span>当前A标签序号为：{{i}}</span>
              <mu-raised-button  label="定位" @click="traceA" ></mu-raised-button>
              <mu-raised-button  label="收起" @click="togglePackUp" ></mu-raised-button>
              <mu-raised-button label="删除" 
                v-on:click="delA(i)" 
              >
              </mu-raised-button>
              <mu-divider />
              <mu-text-field label="调整高度" v-model.number="a.height" hintText="单位为%"  labelFloat/>
              <mu-text-field label="调整宽度" v-model.number="a.width" hintText="单位为%"  labelFloat/><br />
              <mu-text-field label="调整左偏移" v-model.number="a.left" hintText="单位为%"  labelFloat/>
              <mu-text-field label="调整上偏移" v-model.number="a.top" hintText="单位为%"  labelFloat/><br />
              <mu-text-field 
                label="输入链接地址"  
                v-model.trim="a.href" 
                hintText="输入链接或产品id"  
                labelFloat/>

              <mu-text-field label="输入埋点"  v-model.trim="a.event" hintText="埋点关键字"  labelFloat/>

            </li>
          </ul>
          <div 
            v-if="isShare"
            v-for="(s,i) in share" 
            :key="i"
            class="shareBox"
          >
            <mu-text-field label="添加分享链接"  v-model.trim="s.url" hintText="分享链接"  labelFloat/>
            <mu-text-field label="添加分享内容"  v-model.trim="s.content" hintText="分享内容"  labelFloat/><br>
            <mu-text-field label="添加分享标题"  v-model.trim="s.title" hintText="分享标题"  labelFloat/>

            <mu-raised-button :label="sharePicText" >
              <input @change="handleShare" name="share" class="image-file" type="file" />
            </mu-raised-button><br>
            <mu-switch label="是否需要APP分享" labelLeft v-model="isAppShare" class="switchButton"/>
            <mu-text-field
             v-if="isAppShare"
             label="填写场景码"
             v-model.trim="appShareCode"
             hintText="项目名+制作日期，如coach170718"
             @input="updateContents($event, 'appShareCode', '/appShareCode', noResponseCb)"
             labelFloat/>
          </div>
        </mu-paper>
      </mu-paper>


    </div>
  </div>
</template>

<script>

import 'muse-components/styles/base.less' 
import '../assets/styles/icon.less' 
import raisedButton from 'muse-components/raisedButton'
import icon from 'muse-components/icon'
import divider from 'muse-components/divider'
import paper from 'muse-components/paper'
import {list} from 'muse-components/list'
import {listItem} from 'muse-components/list'
import textField from 'muse-components/textField'
import floatButton from 'muse-components/floatButton'
import sh from 'muse-components/switch'

// convert px to %
import getDestination from '../modules/getDestination.js'

function noResponseCb({responseText,vm}) {
  // console.log('changed project name')
  // console.log(`now project name is ${responseText}`)
}

function shareCb({responseText,vm}) {
  // note xhr.responseText of share is string 
  vm.share[0].picUrl =`/${responseText}` 
  vm.$emit('getShare',vm.share)
  alert('分享图片上传成功！！！')
  vm.sharePicText = '已上传图片，再次上传'
}
function backgroundCb({responseText,vm}) {
  // note xhr.responseText of background is JSON.stringify
  const response = JSON.parse(responseText)
  const imgSrcList = []
  for(let i = 0 ; i < response.pieces; i++ ) {
    imgSrcList.push(`http://127.0.0.1:3033/static/uploads/piece${i}-${response.timecat}.jpg`)
  }


  // update img
  vm.$emit('getImg',imgSrcList)
}
function configCb({responseText, vm}) {
  let productIdList = JSON.parse(responseText)
  vm.$emit('insertProductId', productIdList);
}

function doAjax({method,head,url,data,callback,context}) {
  let xhr = new XMLHttpRequest()
  const DONE = 4
  xhr.open(method,url)
  if(head) {
    xhr.setRequestHeader('Content-Type', 'application/json;charset=UTF-8')
  }
  xhr.onreadystatechange = function() {
    if(xhr.readyState === DONE) {
      if(this.status == 200) {
        callback({responseText:xhr.responseText,vm:context})
      } else {
        throw 'network err'
      }
    }
  }
  xhr.send(data)
}
function uploadFile({event,context,callback,url}) {
      let file = event.target.files || event.dataTransfer.files
      if(!file.length) return
      let formData = new FormData()
      formData.append('uploadFile',file[0])
      // let vm = context 
      doAjax({method:'POST',url,data:formData,callback,context})
}

function getPerPercent (total) {
  return  total / 100  
}

  export default {
    name:'control',
    props:['aTagCurrent','pageConfig','aList','perPercent','aTagOffset'],
    components:{
      'mu-raised-button':raisedButton,
      'mu-icon':icon,
      'mu-list':list,
      'mu-list-item':listItem,
      'mu-divider':divider,
      'mu-paper':paper,
      'mu-text-field': textField ,
      'mu-switch': sh,
      'mu-float-button':floatButton 
    },
    data() {
      return {
        share:  [],
        togglePos:false, // left or right 
        toggleUpDown: false,
        isAtag: false,
        isShare: false,
        isAppShare: false,
        appShareCode: '',
        noResponseCb,
        isPackUp: false,
        projectName: '',
        titleName: '',
        windowWidth: 0,
        windowHeight: 0,
        sharePicText: '添加分享图片'
      }
    },

    created() {
      if(Object.keys(this.pageConfig).length > 0) {
        this.titleName = this.pageConfig.titleName;
        this.projectName = this.pageConfig.packageName;
        this.share = [{
          url: this.pageConfig.shareConfig.url,
          content: this.pageConfig.shareConfig.desc,
          title: this.pageConfig.shareConfig.title,
          picUrl: this.pageConfig.shareConfig.img
        }];
        if(this.pageConfig.shareConfig.img) {
          this.sharePicText = '已上传图片，再次上传';
        }
        this.isAppShare = this.pageConfig.shareConfig.needAppShare;
        if(this.pageConfig.shareConfig.sceneCode) {
          this.isAppShare = true;
          this.appShareCode = this.pageConfig.shareConfig.sceneCode;
        }
      }
    },

    watch: {
      isAppShare(v) {
        if(!v) return;
        this.appShareCode = this.projectName;
        const data = JSON.stringify({data:this.appShareCode})
        const url = '/appShareCode'
        doAjax({
          method:'POST',
          head:true,
          url,
          data,
          callback:noResponseCb,
          context:this
        });
      }
    },

    mounted() {
      this.$nextTick(function() {
        window.addEventListener('resize',this.getWindowDimension)
      })
    },
    beforeDestroy() {
      window.removeEventListener('resize', this.getWindowDimension)
    },
    methods: {
      traceA() {
        // get highlight A tag scrollTop
        const scrollTop = this.aTagOffset.h*this.perPercent.h
        document.body.scrollTop = scrollTop  
      },
      togglePackUp() {
        this.isPackUp = !this.isPackUp
      },
      // update titleName, projectName and appShareCode
      updateContents(e,dataName,url,cb) {
        this[dataName] = e.trim()
        const data = JSON.stringify({data:this[dataName]})

        doAjax({method:'POST',head:true,url,data,callback:cb,context:this})
      },
      getWindowDimension(e) {
        const [{$el:{clientWidth,clientHeight}}] = this.$parent.$children.filter(o=>o.$el.className === 'wrapper')  

        this.windowWidth = clientWidth
        this.windowHeight= clientHeight

        // get per percent
        const perPercentW = getPerPercent(this.windowWidth)
        const perPercentH = getPerPercent(this.windowHeight)
        this.$emit('getPerPercent',{w:perPercentW ,h:perPercentH })

      },
      extendA(e) {

        // get wrapper dimension
        const [{$el:{clientWidth,clientHeight}}] = this.$parent.$children.filter(o=>o.$el.className === 'wrapper')

        if(this.titleName.length === 0) {
          alert('请先填写页面title')
          return false
        } 

        if(this.projectName.length === 0) {
          alert('请先填写项目打包名')
          return false
        } 

        if(clientHeight== 0) {
          alert('请先上传图片')
          return false
        } 

        // Init
        // update this windowWidth and windowHeight 
        this.getWindowDimension()

        this.isAtag = true
        this.isShare = false 
        // add a A tag first time
        if(this.aList.length === 0) this.addA(e)

      },
      addA(e) {

        // get per percent
        const perPercentW = getPerPercent(this.windowWidth)
        const perPercentH = getPerPercent(this.windowHeight)
        this.$emit('getPerPercent',{w:perPercentW ,h:perPercentH })

        // note cannot use this.perPercent.w or h when thisTick
        const w = getDestination(e.view.pageXOffset,perPercentW ) 
        const h = getDestination(e.view.pageYOffset,perPercentH ) 
        // make a big height of A tag when img height greater than 1500
        const height = (this.windowHeight< 1500) ? 15 : 2
        this.aList.push({left:w,top:h,width:100,height,href:'',event:''})
        this.$emit('getAtagAttr',this.aList)
        this.$emit('getAtagCurrent',this.aList.length -1)
        // update A tag offset
        this.$emit('getAtagOffset', {w,h})
      },
      delA(index) {
        this.aList.splice(index, 1)
        if(this.aList.length > 0) {
        // update a tag current 
          this.$emit('getAtagCurrent',this.aList.length-1)
        // update a tag top and left 
          const {left: w, top: h} = this.aList[this.aTagCurrent-1]
          this.$emit('getAtagOffset', {w,h})
        } else {
          this.isAtag = false
        }
      },
      addShare() {
        this.isAtag = false 
        this.isShare = true
        this.$emit('getShare',this.share)
        if(this.share.length < 1) {
          this.share.push({url:`/activity/h5/${this.projectName}/index.html`,content:'',title:'',picUrl:''})
        } else if(Object.values(this.share[0]).filter(item => !item).length == 4){
          this.share = [{url:`/activity/h5/${this.projectName}/index.html`,content:'',title:'',picUrl:''}];
        }
      },
      toggle() {
        this.togglePos = !this.togglePos
      },
      toggleUpDownButton(){
        this.toggleUpDown = !this.toggleUpDown
      },
      handleShare(e) {
        uploadFile({event:e,context:this,callback:shareCb,url:'/upload/share'})
      },
      handleUpload(e) {
        uploadFile({event:e,context:this,callback:backgroundCb,url:'/upload/image'})
      },
      handleConfigUpload(e) {
        uploadFile({event:e,context:this,callback:configCb,url:'/upload/config'})
      }
    }
  }
</script>

<style lang="less" >
.mu-list .mu-raised-button {
  min-width: 140px;
}

  .shareBox {
    text-align: left;
    padding: 0 15px;
  }
  .aListBox {
    max-height: 400px;
    overflow-y: auto;
    margin: 0 0 15px 0;
    padding: 0;
  }
  .packupBox,
  .controlBox {
    position: fixed;
  }
  .controlWrapper {
    display: flex;
    align-items: left;
  }
  .controlExtend {
    display: flex;
    align-items: center;
  }
  .controlLi {
    text-align: left;
    padding: 15px;
    position: relative;
  }
  .boxRight{
    right: 0;
  }
  .boxLeft{
    left: 0;
  }
  .boxBottom{
    bottom: 0;
  }
  .boxTop{
    top: 0;
  }
  .inner {
    display: flex;
    flex-wrap: wrap;
    flex-direction: column;
  }
  .controlBoxTitle,
  .addButton {
    padding: 15px 0;
  }
  .image-file {
    width: auto;
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
    opacity: 0;
  }
  .shareButton, 
  div.titleName, 
  div.projectName {
    width: 134px;
  }
  div.titleName {
    margin-bottom: 0;
  }
  div.titleName > .mu-text-field-content {
    padding-bottom: 0!important;
  }
  .switchButton {
    padding-right: 30px;
  }
</style>
