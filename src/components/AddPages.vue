<template>
  <v-dialog v-model="dialog" persistent>
    <v-btn  class="cyan darken-1" slot="activator" style="color: white; ">新建项目</v-btn>
    <v-card>
      <v-card-title>
        <span class="headline">项目信息</span>
      </v-card-title>
      <v-card-text>
        <v-text-field 
          v-model="pName" 
          label="项目名称" 
          hint="项目名仅用于列表显示，非打包名或title" 
          :error="pNameErrStatus"
          :error-messages="pNameErr"
          @input="handleInput('pNameErr', 'pNameErrStatus')"
          required></v-text-field>

        <small>星号为必填</small>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn class="blue--text darken-1" flat @click.native="dialog = false">取消</v-btn>
        <v-btn class="blue--text darken-1"
          flat
          :loading="loading"
          :disabled="loading"
          @click.native="addProject"
        >创建</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>

import { mapActions } from 'vuex'
export default {
  name: 'addPages',
  data () {
    return {
      dialog: false,
      pName: '',
      pNameErr: [],
      pNameErrStatus: false,
      pPassword: '',
      pPasswordErr: [],
      pPasswordErrStatus: false,
      pConfirmPassword: '',
      pConfirmPasswordErr: [],
      pConfirmPasswordErrStatus: false,
      pType: '',
      pTypeErr: [],
      pTypeErrStatus: false,
      loading: false,
    }
  },
  methods: {
    ...mapActions([
      'updateCurrentPid',
    ]),
    handleInput(errArr, errStatus, type=null) {
      this[errArr] = []
      this[errStatus] = false

    },
    addProject() {
      if(this.pName === '') {
        this.pNameErr.push('项目名不能为空')
        this.pNameErrStatus = true
        return
      } 

      const data = {pagesName: this.pName}
      this.loading = !this.loading
      this.$http.post('/api/createPages', data)
        .then(({ data }) => {
          const {_id:pid} = data
          this.loading = false
          this.dialog = false
          sessionStorage.setItem("pid",pid)
          this.updateCurrentPid({pid})
          this.$router.push('details')
        })
        .catch(err => console.log(err))
    }
  }
}
</script>

<style lang="stylus">
</style>