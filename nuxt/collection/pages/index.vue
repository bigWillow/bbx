<template>
  <div>
    <header class="bbx-header">
      <div class="bbx-header-logo-box">
       <!--  <div class="bbx-header-logo"></div> -->
        <i class="bbx-header-logo bbx-icon-baibaoxiang"></i>
        <h1 class="bbx-header-title">百宝箱</h1>
      </div>
    </header>
    <div>
      <div class="bbx-search-from">
        <div class="bbx-search-box clearfix">
          <div class="bbx-search-cont bbx-fl" :class="{'search-focus':searchFocus}">
            <div class="bbx-search-option-box" >
              <dl class="bbx-search-option" @mouseleave="handleUnExpansion">
                <dt><i :class="searchActive.icon" @click="handleSelectExpansion"></i></dt>
                  <transition name="fade"
                    v-on:before-enter="handleBeforeEnter"
                    v-on:enter="handleEnter"
                    v-on:leave="handleLeave"
                    v-bind:css="false"
                    mode="in-out">
                    <dd v-if="isExpansion">
                    <!-- <dd> -->
                      <template v-for="(item,index) in searchOption">
                        <i v-if="item.name != searchActive.name" :class="item.icon" :key="index" @click="searchActive = item"></i>
                      </template>
                    </dd>
                  </transition>
              </dl>
              <i class="bbx-search-arr" 
              :class="isExpansion ? 'bbx-icon-arr-left' : 'bbx-icon-arr-right'"
              @click="isExpansion = !isExpansion"
              ></i>
            </div>
            <div class="bbx-search-input-box">
              <input 
              type="text" 
              @focus="handleSearchFocus"
              @blur="handleSearchBlur"
              v-model="searchValue"
              @keyup.enter="handleSearch"
              class="bbx-search-input">
              <i class="bbx-icon-xiangji"></i>
            </div>
          </div>
          <button class="bbx-search-btn bbx-fl" 
          ref="searchBtn"
          @click="handleSearch">
            <i class="bbx-icon-search"></i>
            <span class="bbx-search-shadow"></span>
          </button>
        </div>
      </div>

    </div>

  </div>
</template>

<script>

import SquareCard from "~/components/squareCard";

export default {
  components: {
    SquareCard
  },
  head: {
    script: [
      { src: 'https://cdnjs.cloudflare.com/ajax/libs/velocity/1.2.3/velocity.min.js', async: true, defer: true }
    ],
  },
  data() {
    return {
      searchFocus:false,
      isExpansion:false,
      searchValue:'',
      searchActive:{name:'百度',icon:'bbx-icon-baidu',url:'https://www.baidu.com/s?wd='},
      searchOption:[
        {name:'百度',icon:'bbx-icon-baidu',url:'https://www.baidu.com/s?wd='},
        {name:'搜狗',icon:'bbx-icon-sougou',url:'http://www.sogou.com/web?query='},
        {name:'必应',icon:'bbx-icon-biying',url:'https://cn.bing.com/search?q='},
      ],
    };
  },
  watch: {

  },
  methods: {
    handleSearchFocus(){
      this.searchFocus = true;
    },
    handleSearchBlur(){
      this.searchFocus = false;
    },
    handleSelectExpansion(event){
      this.isExpansion = !this.isExpansion;
    },
    handleUnExpansion(){
      setTimeout(()=>{
         this.isExpansion = false;
      },800)
    },
    /* 搜索引擎选择动画添加默认值 */
    handleBeforeEnter(el){
        el.style.opacity = 0;
        el.style.transformOrigin = 'left';
    },
    /* 搜索引擎选择添加显示动画 */
    handleEnter: function (el, done) {
      Velocity(el, { width:0, opacity: 0}, { duration: 0 });
      Velocity(el, { width:60, opacity: 1}, { duration: 500,complete: done });
    },
     /* 搜索引擎选择添加隐藏动画 */
    handleLeave: function (el, done) {
      Velocity(el, { width:0, opacity: 0}, { duration: 300 });
      Velocity(el, { width:0}, {  complete: done });
    },
    /* 搜索事件 */
    handleSearch(){
      let VBtn = this.$refs.searchBtn;
      VBtn.classList.add('active')
      setTimeout(()=>{
        VBtn.classList.remove('active')
      },300)
      if(this.searchValue){
        window.open(`${this.searchActive.url}${this.searchValue}`)
      }

    }
  },
};
</script>

<style>
.bbx-header-logo-box{ display: inline-block;}
.bbx-header{
  padding: 15px 30px;
  border-bottom: 1px solid #000;
  background-color: #1fc8db;
  background-image: linear-gradient(141deg,#7bdfb3 0%,#1fc8db 51%,#2cb5e8 75%);
}
.bbx-header-logo{display: inline-block;height: 26px;width: 26px; vertical-align: middle;
  color: #e0620d;
  font-size: 18px;
  -webkit-transition: -webkit-transform 1s,opacity 1s,width 1s,height 1s,font-size 1s;
  -o-transition-property: width,height,-o-transform,font-size,opacity;
  -o-transition-duration: 1s,1s,1s,1s,1s;
  -moz-transition-property: width,height,-o-transform,font-size,opacity;
  -moz-transition-duration: 1s,1s,1s,1s,1s;
  transition-property: width,height,transform,font-size,opacity;
  transition-duration: 1s,1s,1s,1s,1s;
  text-shadow:0px 0px 0 rgb(197,71,-14),1px 1px 0 rgb(179,53,-32),2px 2px 0 rgb(162,36,-49),3px 3px 0 rgb(144,18,-67),4px 4px 0 rgb(127,1,-84), 5px 5px 0 rgb(110,-16,-101),6px 6px 5px rgba(0,0,0,1),6px 6px 1px rgba(0,0,0,0.5),0px 0px 5px rgba(0,0,0,.2);
   -moz-transform: rotate(0deg) scale(1.5);-webkit-transform: rotate(0deg) scale(1.5);-o-transform: rotate(0deg) scale(1.5);transform: rotate(0deg) scale(1.5);
}

.bbx-header-title{
  display: inline-block;vertical-align: middle;margin: 0; font-size: 18px; padding-left: 15px;
  -webkit-transition: -webkit-transform 1s,opacity 1s,width 1s,height 1s,font-size 1s;
  -o-transition-property: width,height,-o-transform,font-size,opacity;
  -o-transition-duration: 1s,1s,1s,1s,1s;
  -moz-transition-property: width,height,-o-transform,font-size,opacity;
  -moz-transition-duration: 1s,1s,1s,1s,1s;
  transition-property: width,height,transform,font-size,opacity;
  transition-duration: 1s,1s,1s,1s,1s;
  font-weight: 600;
  text-transform: uppercase;
  color: #f4f4f4;
   transform:scale (1.5);-webkit-transform:scale(1.5);  -moz-transform:scale(1.5); 
  text-shadow:0px 0px 0 rgb(228,228,228),1px 1px 0 rgb(210,210,210),2px 2px 0 rgb(193,193,193),3px 3px 0 rgb(175,175,175),4px 4px 0 rgb(158,158,158), 5px 5px 0 rgb(141,141,141),6px 6px 5px rgba(0,0,0,1),6px 6px 1px rgba(0,0,0,0.5),0px 0px 5px rgba(0,0,0,.2);
}


.bbx-header-logo-box:hover .bbx-header-logo{ -moz-transform: rotate(360deg)  scale(1.8)  translate(8px,-2px);;-webkit-transform: rotate(360deg) scale(1.8)  translate(-4px,-2px);;-o-transform: rotate(360deg) scale(1.8)  translate(-4px,-2px);;transform: rotate(360deg) scale(1.8)  translate(-4px,-2px);; opacity: 1;}
.bbx-header-logo-box:hover .bbx-header-title{ transform:scale(2) translate(8px,-2px);-webkit-transform:scale(2) translate(8px,-2px);  -moz-transform:scale(2) translate(8px,-2px); opacity: 1;}

.bbx-fl{float: left;}
.bbx-search-from{width: 708px; margin: 50px auto;}
.bbx-search-box{padding: 12px 20px; border-radius: 80px; border: solid 1px #635571;position: relative; height: 90px; overflow: hidden;
-moz-box-shadow:4px 6px 10px rgba(4,3,7,0.40),inset 0px -15px 20px -15px rgba(0,0,0,0.4),inset 0px 15px 20px 15px rgba(255,255,255,0.4);
 -webkit-box-shadow:4px 6px 10px rgba(4,3,7,0.40) inset 0px -15px 20px -15px rgba(0,0,0,0.4),inset 0px 15px 20px 15px rgba(255,255,255,0.4);
 box-shadow:4px 6px 10px rgba(4,3,7,0.40),inset 0px -15px 20px -15px rgba(0,0,0,0.4),inset 0px 15px 20px 15px rgba(255,255,255,0.4);
}
.bbx-search-box::after{
position: absolute;
    width: 100%;
    content: " ";
    height: 8px;
    background: rgba(255,255,255,0.4);
    top: -3px;
    left: 0;
    border-radius: 50%;
    box-shadow: 0px 50px 158px rgba(255,255,255,0.5);
  
}
body{background: #d3d3db;}
.bbx-search-option-box *{display: inline-block; -webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;}
.bbx-search-option i{display: inline-block;  height: 30px; width: 30px; line-height: 30px; text-align: center;margin: 0; font-size: 20px; cursor:pointer; }
.bbx-search-option{height: 30px;white-space: nowrap; overflow: hidden; margin: 0; vertical-align: middle; }
.bbx-search-arr{height:60px;line-height: 60px;vertical-align: middle; color: transparent;font-size: 22px;}
.bbx-search-cont{height: 62px;border-radius: 32px;border: solid 1px #9A94B3;width: 600px;padding: 0 10px;display: table; background:rgba(255,255,255,0.5);}
.bbx-search-option-box{display: table-cell;white-space: nowrap; vertical-align: middle;}
.bbx-search-option-box:hover .bbx-search-arr{color:#1fc8db; }
.bbx-search-input-box{width: 100%; position: relative; display: table-cell;}
.bbx-search-input{display: block; width: 100%; height: 62px; line-height: 62px; padding-left: 5px; border:none; background: transparent; outline: none; font-size: 18px; }
.search-focus{border-color: #1fc8db;caret-color:#1fc8db;}
.bbx-icon-baidu{color:#2932e1;}
.bbx-icon-sougou{color:#ff7231;}
.bbx-icon-biying{color: #0a8682;}
.bbx-search-btn{ width: 50px;height: 50px;border-radius: 50%; margin: 8px 0 0 15px; outline: none; border: none;
  position: relative; background: radial-gradient(circle at 50% 120%, #81e8f6, #76deef 10%, #055194 80%, #062745 100%);color: #fff; cursor: pointer;
}
.bbx-search-btn::before{ content: ""; position: absolute; top: 1%; left: 5%; width: 90%; height: 90%; border-radius: 50%; background: radial-gradient(circle at 50% 0px, #ffffff, rgba(255, 255, 255, 0) 58%);-webkit-filter: blur(5px); z-index: 2;}
.bbx-search-shadow{ position: absolute; width: 100%; height: 100%; background: radial-gradient(circle at 50% 50%, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.1) 40%, rgba(0, 0, 0, 0) 50%);
  -webkit-transform: rotateX(70deg) translateZ(-22px); -moz-transform: rotateX(70deg) translateZ(-22px); -ms-transform: rotateX(70deg) translateZ(-22px); -o-transform: rotateX(70deg) translateZ(-22px);transform: rotateX(70deg) translateZ(-22px); z-index: -1; left: 0;
}
.bbx-search-btn:active,.bbx-search-btn.active{font-size: 20px;}
.bbx-search-btn:active::before,.bbx-search-btn.active::before {top:-5%;}



.bbx-icon-xiangji{
  position: absolute;
  right: 20px;
  font-size: 20px;  
  top: 15px;
}

.container {
  margin: 0 auto;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.title {
  font-family:
    'Quicksand',
    'Source Sans Pro',
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    Roboto,
    'Helvetica Neue',
    Arial,
    sans-serif;
  display: block;
  font-weight: 300;
  font-size: 100px;
  color: #35495e;
  letter-spacing: 1px;
}

.subtitle {
  font-weight: 300;
  font-size: 42px;
  color: #526488;
  word-spacing: 5px;
  padding-bottom: 15px;
}

.links {
  padding-top: 15px;
}
</style>
