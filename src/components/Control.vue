<template>
  <v-app light style="position: fixed">
    <div
      v-if="isPackUp" 
      :class="{
        boxLeft:!togglePos,
        boxRight:togglePos,
        boxBottom:!toggleUpDown,
        boxTop:toggleUpDown
        }"
      class="packupBox">
      <v-btn @click="togglePackUp" fab dark large color="cyan">
        <v-icon dark>edit</v-icon>
      </v-btn>
    </div>
    <div 
    v-else
    class="controlBox" :class="{
    boxLeft:!togglePos,
    boxRight:togglePos,
    boxBottom:!toggleUpDown,
    boxTop:toggleUpDown
    }"   >
      <v-layout row>
        <v-flex xs5 sm3 md2 lg2 xl2>
          <v-card>
            <v-toolbar color="cyan" dark>
              <v-toolbar-title>控制面板</v-toolbar-title>
              <v-spacer></v-spacer>
              <v-toolbar-items >
                <v-btn icon @click.native="handleDownload">
                  <v-icon>get_app</v-icon>
                </v-btn>
                <v-btn icon @click.native="handleGoHome">
                  <v-icon>home</v-icon>
                </v-btn>
              </v-toolbar-items>
            </v-toolbar>
            <v-list two-line>
              <v-list-tile>
                  <v-list-tile-content>
                    <v-text-field
                      :value='substituteData["title"]'
                      @input="handleInput($event, 'title')"
                      
                      color="purple darken-2"
                      label="填写页面title"
                      required
                    ></v-text-field>
                  </v-list-tile-content>
              </v-list-tile> 
            </v-list>
            <v-list one-line>
              <v-list-tile>
                <v-btn class="btn-response">上传视觉
                  <input @change="handleViewUpload" name="background" class="image-file" type="file"  ref="viewFile" />
                  <v-icon right >cloud_upload</v-icon>
                </v-btn>
              </v-list-tile> 
              <v-list-tile>
                <v-btn class="btn-response" :color="isAtag ? 'primary': undefined" v-on:click="extendA">开始切图
                  <v-icon right >dialpad</v-icon>
                </v-btn>
              </v-list-tile> 
              <v-list-tile>
                <v-btn class="btn-response" :color="isShare? 'primary': undefined" @click="addShare">添加分享
                  <v-icon right >call_split</v-icon>
                </v-btn>
              </v-list-tile> 
            </v-list>
          </v-card>
        </v-flex>
        <v-flex xs8 sm8 md5 lg4 xl3>
        
          <v-card color=""  v-if="!isShare && substituteData['AtagList']">
            <div
              v-for="(a,i) in substituteData['AtagList']" 
              :key="i"
              v-if="substituteData['AtagCurrent']== i"
            >
              <v-card-title >
                <v-layout row>
                  <v-flex class="text-xs-left" xs8 >
                    <v-chip label>当前A标签序号为：{{i}}</v-chip> 
                  </v-flex >
                  <v-flex xs4>
                    <v-btn color="pink" class="white--text"  v-on:click="addA">添加A标签</v-btn>
                  </v-flex >
                </v-layout >
              </v-card-title>
              <v-card-text>
                <v-layout row wrap>
                  <v-flex xs6>
                      <v-text-field
                        
                        hint="单位为%"
                        v-model.number="a.height"
                        color="purple darken-2"
                        label="调整高度"
                        required
                      ></v-text-field>
                  </v-flex>
                  <v-flex xs6>
                    <v-text-field
                      
                      hint="单位为%"
                      v-model.number="a.width"
                      color="purple darken-2"
                      label="调整宽度"
                      required
                    ></v-text-field>
                  </v-flex>
                  <v-flex xs6>
                    <v-text-field
                      
                      hint="单位为%"
                      v-model.number="a.left"
                      color="purple darken-2"
                      label="调整左偏移"
                      required
                    ></v-text-field>
                  </v-flex>
                  <v-flex xs6>
                    <v-text-field
                      
                      hint="单位为%"
                      v-model.number="a.top"
                      color="purple darken-2"
                      label="调整上偏移"
                      required
                    ></v-text-field>
                  </v-flex>
                  <v-flex xs6>
                    <v-text-field
                      
                      hint="输入链接或产品"
                      v-model.trim="a.href"
                      color="purple darken-2"
                      label="输入链接地址"
                      required
                    ></v-text-field>
                  </v-flex>
                  <v-flex xs6>
                    <v-text-field
                      
                      hint="埋点关键字"
                      v-model.trim="a.event"
                      color="purple darken-2"
                      label="输入埋点"
                      required
                    ></v-text-field>
                  </v-flex>
                </v-layout>
              </v-card-text> 
              <v-card-actions>
                <v-btn @click="traceA">定位</v-btn>
                <v-btn  @click="togglePackUp">收起</v-btn>
                <v-btn v-on:click="delA(i)" >删除</v-btn>
                <v-btn v-on:click='toggleUpDownButton'>{{toggleUpDown?"向下":"向上" }} </v-btn>
              </v-card-actions>
            </div>
          </v-card>
          <v-card color="" >
            <div
              v-if="isShare"
            >
              <v-card-text>
                <v-text-field
                  
                  color="purple darken-2"
                  label="添加分享内容"
                  hint="分享内容"
                  v-model.trim="substituteData['shareContent'].content"
                  required
                ></v-text-field>
                <v-text-field
                  
                  color="purple darken-2"
                  label="添加分享标题"
                  hint="分享标题"
                  v-model.trim="substituteData['shareContent'].title"
                  required
                ></v-text-field>
                <v-card-actions>
                  <v-btn >上传分享图片
                    <input @change="handleSharePic" name="share" class="image-file" type="file" ref="shareFile"/>
                  </v-btn>
                </v-card-actions>
                <v-card-actions>
                  <v-switch
                    label="是否需要APP分享"
                    v-model="isAppShare"
                  ></v-switch>
                  <v-text-field
                    
                    v-if="isAppShare"
                    color="purple darken-2"
                    label="填写场景码"
                    v-model.trim="appShareCode"
                    hint="字母+数字"
                    required
                  ></v-text-field>
                  <v-switch
                    label="是否分享其他链接"
                    v-model="needSetShareUrl"
                  ></v-switch>
                  <v-text-field
                    
                    v-if="needSetShareUrl"
                    color="purple darken-2"
                    label="添加分享链接"
                    hint="分享链接"
                    v-model.trim="substituteData['shareContent'].url"
                    required
                  ></v-text-field>
                </v-card-actions>
              </v-card-text>
            </div>
          </v-card>
        </v-flex>
      </v-layout>
    </div>
  </v-app>
</template>

<script>

import { mapGetters,  mapActions } from 'vuex'
// convert px to %
import getDestination from '@/helpers/getDestination.js'
import uploadFile from '@/helpers/uploadFile.js'
import saveSubstituteData from '@/helpers/saveSubstituteData.js'
import debounce from '@/helpers/debounce.js'
import getPerPercent from '@/helpers/getPerPercent.js'

  export default {
    name:'control',
    data() {
      return {
        togglePos:false, // left or right 
        toggleUpDown: false,
        isAtag: false,
        isShare: false,
        isAppShare: false,
        needSetShareUrl: false,
        appShareCode: 'default',
        isPackUp: false,
        viewList: null,
        titleName: '',
        windowWidth: 0,
        windowHeight: 0,
        sharePicText: '添加分享图片',
        rules: {
          required: [val => (val || '').length > 0 || '不能为空']
        },
        changed: null,
        debounceFn: null,
      }
    },
    created() {
      const s = saveSubstituteData.bind(this)
      this.debounceFn = debounce(s)
    },
    computed: {
      ...mapGetters([
        'substituteData' 
      ]),
    } ,
    watch: {
      isAppShare(v) {
        this.handleUpdateSubstituteData({key:"isAppShare",val:this.isAppShare})
      },
      appShareCode() {
        this.handleUpdateSubstituteData({key:"appShareCode",val:this.appShareCode})
      },
      changed() {
        this.debounceFn()
      }
    },
    mounted() {
      this.$nextTick(function() {
        window.addEventListener('resize',this.getWindowDimension)
      })
      this.handleUpdateSubstituteData({key:"isAppShare",val:this.isAppShare})
      this.handleUpdateSubstituteData({key:"appShareCode",val:this.appShareCode})
    },
    beforeDestroy() {
      window.removeEventListener('resize', this.getWindowDimension)
    },
    methods: {
      ...mapActions([
        'updateSubstituteData',
        "callMask"
      ]), 
      handleInput(e,dataName) {
        const val = e.trim()
        this.handleUpdateSubstituteData({key:dataName,val})
        this.changed = val 
      },
      handleGoHome() {
        // clear substituteData first
        this.updateSubstituteData({substituteData:{}})
        this.$router.push('/')
      },
      handleUpdateSubstituteData({key, val}) {
        this.substituteData[key] = val
        this.updateSubstituteData({substituteData:this.substituteData})
      }, 
      async handleDownload() {
        try {
        
          this.callMask({maskStatus:true })
          const postData = {id: sessionStorage.getItem("pid"), data: this.substituteData}
          const {data}= await this.$http.post('/api/downloadPages', postData)
          window.location.assign(data);
          this.callMask({maskStatus:false})
        } catch (error) {
          console.log(error) 
        }
      },
      traceA() {
        // get highlight A tag scrollTop
        const scrollTop = this.substituteData["AtagOffset"].h* this.substituteData["PerPercent"].h
        document.documentElement.scrollTop = scrollTop  
        document.body.scrollTop = scrollTop  
      },
      togglePackUp() {
        this.isPackUp = !this.isPackUp
      },
      getWindowDimension(e) {
        const [{$el:{clientWidth,clientHeight}}] = this.$parent.$children.filter(o=>o.$el.className === 'wrapper')  

        this.windowWidth = clientWidth
        this.windowHeight= clientHeight


        // get per percent
        const perPercentW = getPerPercent(this.windowWidth)
        const perPercentH = getPerPercent(this.windowHeight)

        this.substituteData["PerPercent"] = {w:perPercentW ,h:perPercentH };
        this.updateSubstituteData({ substituteData: this.substituteData });
      },
      extendA(e) {

        // get wrapper dimension
        const [{$el:{clientWidth,clientHeight}}] = this.$parent.$children.filter(o=>o.$el.className === 'wrapper')

        
        if(!this.substituteData["title"] || this.substituteData["title"].length === 0) {
          alert('请先填写页面title')
          return false
        } 

        if(clientHeight== 0) {
          alert('请先上传图片')
          return false
        } 

        this.isAtag = true
        this.isShare = false 
        // add a A tag first time
        if(this.substituteData["AtagList"].length === 0) this.addA(e)

      },
      addA(e) {
        // Init
        // update this windowWidth and windowHeight 
        this.getWindowDimension()

        // get per percent
        const perPercentW = getPerPercent(this.windowWidth)
        const perPercentH = getPerPercent(this.windowHeight)

        this.substituteData["PerPercent"] = {w:perPercentW ,h:perPercentH };
        // note cannot use this.perPercent.w or h when thisTick
        const w = getDestination(e.view.pageXOffset,perPercentW ) 
        const h = getDestination(e.view.pageYOffset,perPercentH ) 
        // make a big height of A tag when img height greater than 1500
        const height = (this.windowHeight< 1500) ? 15 : 2
        this.substituteData["AtagList"].push({left:w,top:h,width:100,height,href:'',event:''})
        this.substituteData["AtagCurrent"] = this.substituteData["AtagList"].length -1;
        // update A tag offset
        this.substituteData["AtagOffset"] = {w,h};
        
        this.updateSubstituteData({ substituteData: this.substituteData });
        
        this.changed = this.substituteData["AtagList"]
      },
      delA(index) {
        let list = this.substituteData['AtagList']
        let cur = this.substituteData["AtagCurrent"]
        this.substituteData['AtagList'].splice(index,1)
        if(list.length > 0) {
        // update a tag current 
          this.substituteData["AtagCurrent"]= list.length -1;
        // update a tag top and left 
          const {left: w, top: h} = list[cur-1]
          this.substituteData["AtagOffset"] = {w,h};
          this.updateSubstituteData({ substituteData: this.substituteData });
        } else {
          this.isAtag = false
        }
      },
      addShare() {
        this.isAtag = false 
        this.isShare = true
        if(!this.substituteData["shareContent"] || this.substituteData["shareContent"].length < 1) {
          this.substituteData["shareContent"] = {url:'default',content:'',title:'',picUrl:''}
        }
          
        this.updateSubstituteData({ substituteData: this.substituteData });
        
        this.changed = this.substituteData["shareContent"]
      },
      toggle() {
        this.togglePos = !this.togglePos
      },
      toggleUpDownButton(){
        this.toggleUpDown = !this.toggleUpDown
      },
      async handleSharePic(e) {
        try {
          const {data:shareData } = await uploadFile({ event:e,context:this,url:'/api/uploadView', pid: sessionStorage.getItem("pid"), isShare:true })
          
          if(!shareData) return
          this.substituteData['shareContent'].picUrl = shareData.substr(1)
          this.updateSubstituteData({ substituteData: this.substituteData });
          this.changed = this.substituteData["shareContent"]
          alert("上传分享图片成功")
          this.$refs.shareFile.value = null
        } catch (error) {
          console.log(error)
        }
      },
      async handleViewUpload(e) {
        try {
          this.callMask({maskStatus:true })
          const {data:viewData } = await uploadFile({ event:e,context:this,url:'/api/uploadView', pid: sessionStorage.getItem("pid"),})
          if(!viewData) return
          this.substituteData["viewList"] = viewData;
          this.updateSubstituteData({ substituteData: this.substituteData });
          

          this.changed = this.substituteData["viewList"]
          
          this.$refs.viewFile.value = null
          this.callMask({maskStatus:false})
        } catch (error) {
          console.log(error)          
        }
      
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
    width: 100%;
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
  div.titleName  { 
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
  .btn-response {
    width: 100%;
  }
</style>
