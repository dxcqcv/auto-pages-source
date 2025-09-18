# 自动切图小工具 

## 前置安装 

- 安装chrome正式安装版50版本及以上（注意不可使用简装版chrome）
- 检查自己系统系统类型，windows下点开始右键计算机，若为32位操作系统，请重装64位系统。
- 安装node-v7.6.0-x64.msi, 地址为https://nodejs.org/en/blog/release/v7.6.0/
- windows系统请全局安装：

```
    npm install --global --production windows-build-tools
```

- 若为非windows系统，请根据下面步骤安装

```
    On Unix

    python (v2.7 recommended, v3.x.x is not supported)
    make
    A proper C/C++ compiler toolchain, like GCC


    On Mac OS X

    python (v2.7 recommended, v3.x.x is not supported) (already installed on Mac OS X)
    Xcode
    You also need to install the Command Line Tools via Xcode. You can find this under the menu Xcode -> Preferences -> Downloads
    This step will install gcc and the related toolchain containing make
```

## 克隆本工具

    git clone git@git.yqb.pub:operate/auto-pages.git

## 安装本工具

    npm install

## 启动本工具

    npm run start

## 本工具操作说明

1. 左下角浮动框为本工具的操作面板，第一步是`填写页面title`，用于显示页面的title。
2. 第二步是`填写项目打包名`，用于修改.izip的名字。
2. 第三步是点击`上传视觉稿`，然后选择任意一张你要切的图片，选择完成后背景会自动更新为你选择的图片，上传的视觉稿只支持JPG格式
3. 然后首次点击`开始加A标签`会自动添加一个默认A标签红框，并展开详细输入面板，注意：之后添加A标签都需点击`继续加A标签`。
4. 当A标签添加到页面中后，会红色高亮边框显示，其中心位置的数字为此A标签的序号，A标签高亮时具体参数显示在展开面板中，注意：只有单击红圈内数字或右键红框才能选中此A标签，并红色高亮，重要：只有在A标签高亮时，双击红框任何部分，A标签变为绿框，才可任意拖动，拖动到合适地点后，单击结束，右键红框任何部分，A标签变为蓝色，并可任意改变大小，调整到合适大小后，单击结束。
5. 在展开面板中，当前A标签序号为当前红色高亮的A标签序号（从0开始），`定位`按钮为滚动条移动到当前高亮的A标签，`收起`按钮为将面板缩小为一个星状按钮，再次点击星形按钮将会展开面板，`删除`按钮为删除当前A标签，调整高度、宽度、左偏移和上偏移的单位皆为百分比，改动输入框中数值A标签会自动变化，以便细微调整，输入链接地址`(可以是productID或者完整链接，若链接中没有history=y，本工具将会自动添加)`和输入埋点皆为当前A标签的链接和埋点。
6. 点击`添加分享`后，展开分享展开面板，分别为添加分享链接、添加分享内容、添加分享标题，和添加分享图片(格式为jpg)，注意分享链接不带域名，例如：`/activity/h5/xnghd/index.html`，分享面板中`是否App分享`开关，示意是否需要添加App内分享，若需要则点击高亮开启，默认为置灰关闭，开启后将会出现`场景码`输入框，在此输入框内输入`自定义`的场景码，一般规则为项目名加制作时间，如`cocah170718`，添加后还需发送邮件给CMS配置相关App分享图片和相应文案，请特别注意。
7. 点击`向右`，添加框会右对齐，如果已经满屏则不会变动，其他对齐方式也类似

## 生成izip

一切都操作完成后，回到命令行工具窗口按`ctrl+c`结束服务器，并执行生成izip命令

```
   npm run build 
```

执行完成后，在本目录下找到`dist`目录，其中后缀为`.izip`的文件即为最终文件

## FAQ

1. Q: 上传视觉稿出现error`TypeError: Corrupt JPG, exceeded buffer limits`

A: 不要使用PS CC版本生成JPG图，请使用PS CS2等低版本再次生成一次JPG图片

2. Q： 在执行`npm run build`时报错

```
ERROR in static/js/index.57054d71bc6fa0938252.js from UglifyJs
Unexpected token: name (width) [./~/muse-uic/utils/index.js:33,6][static/js/index.57054d71bc6fa0938252.js:173,6]
```

A: 此错误并不影响打包后的izip文件，请使用`pro`分支的免编译版本

3. Q:   不出现操作面板

A：换安装版chrome浏览器，不支持简装版chrome浏览器

4. Q:   出现`data.txt`为空

A： 在切图页面点击`F12`,手动复制`class`为`wrapper`的DIV及其全部子内容，然后粘贴到`data/data.txt`文件中，最后再次执行`npm run build`，由于此bug为偶现问题，请反馈操作步骤，以帮助修复。

## Change log

### v2.0

1. fixed 上传PS CC版本生成视觉稿出现error`TypeError: Corrupt JPG, exceeded buffer limits`
2. 新增APP内原生分享功能
3. 添加`history=y`链接后缀，更换为`yqb`域名

### v3.0

增加继续上次操作的选择

不小心刷新页面？不用害怕，`ctrl+c`退出此次编辑，重新`npm run start`，选择`CONTINUE last one`就能恢复。

### v3.1

1. 由于node在Windows下不支持arrow key， 所以把inquirer的list换成input。
2. continue操作时切图的图片地址有误，需要加上localhost域名，不然与automerge.js中操作的不符。

### v3.2

1. 更新webCollection时间戳
2. 默认调用callNativeHeader，根据场景码判断native导航条右按钮是否有分享功能。

### v3.2.1

删除分享链接后的activityId

### v3.2.2

1. 更新webCollection时间戳
2. 修复bug：读取视觉稿切片时会把分享图片也循环渲染

### v3.3

1. 加入步骤4.5：上传链接文件功能。在拉完所有的a标签后，可以直接上传xlsx格式的产品id文件，顺序需与a标签顺序对应。需安装依赖包：`node-xlsx`。

	xlsx文件格式：
	
	<table>
		<tr>
			<td>123456</td>
		</tr>
		<tr>
			<td>234567</td>
		</tr>
		<tr>
			<td>345678</td>
		</tr>
		<tr>
			<td>456789</td>
		</tr>
	</table>
2. 点击添加分享后，根据项目打包名自动填写分享链接
3. 打开需要app分享开关后，根据项目打包名自动填写场景码