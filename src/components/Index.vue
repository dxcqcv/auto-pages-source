<template>
   <v-app light>
    <v-content>
      <section>
        <v-parallax :src="getImgSrc('hero.jpeg')" height="600">
          <v-layout
            column
            align-center
            justify-center
            class="white--text"
          >
            <img src="../assets/img/vuetify.png" alt="Vuetify.js" height="200">
            <h1 class="white--text mb-2 display-1 text-xs-center">自动化切图平台</h1>
            <div class="subheading mb-3 text-xs-center">一站式切图生成平台</div>
            <!-- 创建新的切图 -->
            <addPages></addPages>
          </v-layout>
        </v-parallax>
      </section>

      <section>
        <v-layout
          column
          wrap
          class="my-5"
          align-center
        >
          <v-flex xs12 sm4 class="my-3">
            <div class="text-xs-center">
              <h2 class="headline">切图为什么如此重要 </h2>
              <span class="subheading">
                切图的简介
              </span>
            </div>
          </v-flex>
          <v-flex xs12>
            <v-container grid-list-xl>
              <v-layout row wrap align-center>
                <v-flex xs12 md4>
                  <v-card class="elevation-0 transparent">
                    <v-card-text class="text-xs-center">
                      <v-icon x-large class="blue--text text--lighten-2">color_lens</v-icon>
                    </v-card-text>
                    <v-card-title primary-title class="layout justify-center">
                      <div class="headline text-xs-center">切图的艺术</div>
                    </v-card-title>
                    <v-card-text>
                      很多团队是没有“页面重构师”这一职位的，有时会把切图任务分配给UI设计师，而由于构建出某种样式界面的方法也多样的、并且大部分设计师没有界面开发经验，所以设计师往往不明确究竟要切出什么样的图，这一点在移动端体现的更为明显。
                    </v-card-text>
                  </v-card>
                </v-flex>
                <v-flex xs12 md4>
                  <v-card class="elevation-0 transparent">
                    <v-card-text class="text-xs-center">
                      <v-icon x-large class="blue--text text--lighten-2">flash_on</v-icon>
                    </v-card-text>
                    <v-card-title primary-title class="layout justify-center">
                      <div class="headline">切图的意义</div>
                    </v-card-title>
                    <v-card-text>
                      切图的意义是一个解构人类存在的目的与意义的哲学问题。这个概念通过许多相关问题体现出来，例如：“我为何切图”“什么是切图？”“切图的真谛是什么？”。在历史长河中，它也是哲学，科学以及神学一直所思索的主题。前人在不同的文化环境与意识形态背景下也给出了很多的多元化答案。阿尔贝·加缪指出，作为一个存在的人，人类用切图的价值和意义来说服自己：切图不是荒诞的。
                    </v-card-text>
                  </v-card>
                </v-flex>
                <v-flex xs12 md4>
                  <v-card class="elevation-0 transparent">
                    <v-card-text class="text-xs-center">
                      <v-icon x-large class="blue--text text--lighten-2">build</v-icon>
                    </v-card-text>
                    <v-card-title primary-title class="layout justify-center">
                      <div class="headline text-xs-center">切图之歌</div>
                    </v-card-title>
                    <v-card-text>
                      来来 我是一个切图 切切切切切切 切切切切切切 切切切切切切<br >
                      来来 我是一个切图 图图图图图图 图图图图图图 图图图图图图<br >
                      来来 我是一个切图 来来来来来来 来来来来来来 来来来来来来<br >
                      嘿~
                    </v-card-text>
                  </v-card>
                </v-flex>
              </v-layout>
            </v-container>
          </v-flex>
        </v-layout>
      </section>

      <section>
        <v-parallax :src="getImgSrc('section.jpg')" height="380">
          <v-layout column align-center justify-center>
            <div class="headline white--text mb-3 text-xs-center">美好的一天从切图开始</div>
            <em>切图你快乐吗？</em>
            <!-- 创建新的切图 -->
            <addPages></addPages>
          </v-layout>
        </v-parallax>
      </section>

      <section>
        <v-container grid-list-xl style="background: #fff">
          <v-layout row wrap justify-center class="my-5">
            <v-flex xs12 sm12 offset-sm1>
              <v-card class="elevation-0 transparent">
                <v-card-title primary-title class="layout ">
                  <div class="headline">历史切图</div>
                </v-card-title>
                <v-list two-line subheader >
                  <v-list-tile v-for="item in showPageList" :key="item._id" :data-pid="item._id" avatar class="listLine" @click="enterPages($event,item._id)">
                    <v-list-tile-avatar>
                      <v-icon class="blue white--text">assignment</v-icon>
                    </v-list-tile-avatar>
                    <v-list-tile-content>
                      <v-list-tile-title>{{ item.pagesName}}</v-list-tile-title>
                      <v-list-tile-sub-title>{{ item.updatedAt}}</v-list-tile-sub-title>
                    </v-list-tile-content>
                    <v-list-tile-action>
                      <v-btn icon ripple>
                        <v-icon color="grey lighten-1">info</v-icon>
                      </v-btn>
                    </v-list-tile-action>
                  </v-list-tile>
                </v-list>
                <v-pagination @input="handlePagination" v-bind:length="pageLength" v-model="page"></v-pagination>
              </v-card>
            </v-flex>
          </v-layout>
        </v-container>
      </section>

      <v-footer class="blue darken-2">
        <v-layout row wrap align-center>
          <v-flex xs12>
            <div class="white--text ml-3">
              Made with
              <v-icon class="red--text">favorite</v-icon>
              by <a class="white--text" href="https://vuetifyjs.com" target="_blank">Vuetify</a>
              and <a class="white--text" href="">Roy Shang</a>
            </div>
          </v-flex>
        </v-layout>
      </v-footer>
    </v-content>
  </v-app>
</template>

<script>
import addPages from './AddPages.vue'
import { mapActions } from 'vuex'
export default {
  name: 'Index',
  components: {
    addPages
  },
  data () {
    return {
      rawPageList: [],
      showPageList: null,
      limit: 9,
      page: 1
    }
  },
  computed: {
    pageLength() {
      return Math.ceil(this.rawPageList.length / this.limit)
    }
  },
  
  async mounted() {
    const {data} = await this.$http.get("/api/getAll")
    this.rawPageList = [...data]
    this.showPageList = this.rawPageList.reverse().slice(0, this.limit)
  },
  methods:{
    ...mapActions([
      'updateCurrentPid',
    ]),
    getImgSrc(img) {
      return require(`../assets/img/${img}`)
    },
    handlePagination(e) {
      const start = ((e - 1) * this.limit)
      const end = start + this.limit
      this.showPageList = this.rawPageList.slice(start, end)     
    },
    enterPages(e,pid) {
      sessionStorage.setItem("pid",pid)
      this.updateCurrentPid({pid})
      this.$router.push('details')
    }
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
h1, h2 {
  font-weight: normal;
}
ul {
  list-style-type: none;
  padding: 0;
}
li {
  display: inline-block;
  margin: 0 10px;
}
a {
  color: #42b983;
}
.listLine:hover {
  background: #999;
  cursor: pointer;
}
</style>
