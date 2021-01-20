<template>
  <div class="bbx-search-from">
    <div class="bbx-search-box">
      <div class="bbx-search-cont" :class="{ 'search-focus': searchFocus }">
        <div class="bbx-search-option-box">
          <dl class="bbx-search-option" @mouseleave="handleUnExpansion" @mouseenter="handleHover">
            <dt>
              <bbx-icon :icon-name="searchActive.icon" icon-type="symbol" @click.native.stop="handleSelectExpansion"></bbx-icon>
            </dt>
            <transition
              name="fade"
              v-on:before-enter="handleBeforeEnter"
              v-on:enter="handleEnter"
              v-on:leave="handleLeave"
              v-bind:css="false"
              mode="in-out"
            >
              <!-- <dd v-if="isExpansion"> -->
              <dd v-show="isExpansion">
                <template v-for="(item, index) in searchOption">
                  <bbx-icon 
                  v-if="item.name != searchActive.name"
                  :icon-name="item.icon" 
                  :key="index"
                  @click="searchActive = item"
                  icon-type="symbol"></bbx-icon>
                  <!-- <i
                    v-if="item.name != searchActive.name"
                    :class="item.icon"
                    :key="index"
                    @click="searchActive = item"
                  ></i> -->
                </template>
              </dd>
            </transition>
          </dl>
          <transition 
            v-on:before-enter="handleBeforeEnter"
            v-on:enter="handleEnterI"
            v-on:leave="handleLeaveI"
           name="fade" 
           mode="in-out">
            <bbx-icon class="bbx-search-arr" v-show="isHover"  :icon-name="isTriangleChange ? 'bbx-icon-arr-left' : 'bbx-icon-arr-right'"></bbx-icon>
          </transition>
        </div>
        <div class="bbx-search-input-box">
          <input
            type="text"
            @focus="handleSearchFocus"
            @blur="handleSearchBlur"
            v-model="searchValue"
            @keyup.enter="handleSearch"
            class="bbx-search-input"
          />
          <!-- <bbx-icon icon-name="bbx-icon-xiangji" ></bbx-icon> -->
        </div>
      </div>
      <div class="bbx-search-btn-box">
        <button class="bbx-search-btn" ref="searchBtn" @click="handleSearch">
          <bbx-icon icon-name="bbx-icon-search" ></bbx-icon>
          <span class="bbx-search-shadow"></span>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "",
  data() {
    return {
      searchFocus: false,
      isExpansion: false,
      isHover:false,
      isTriangleChange:false,
      searchValue: "",
      searchActive: {
        name: "百度",
        icon: "bbx-icon-baidu",
        url: "https://www.baidu.com/s?wd=",
      },
      searchOption: [
        {
          name: "百度",
          icon: "bbx-icon-baidu",
          url: "https://www.baidu.com/s?wd=",
        },
        {
          name: "搜狗",
          icon: "bbx-icon-sougou",
          url: "http://www.sogou.com/web?query=",
        },
        {
          name: "必应",
          icon: "bbx-icon-biying",
          url: "https://cn.bing.com/search?q=",
        },
        {
          name: "github",
          icon: "bbx-icon-gitHub",
          url: "https://github.com/search?q=",
        },
      ],
    };
  },
  head: {
    script: [
      { src:"https://cdnjs.cloudflare.com/ajax/libs/velocity/1.2.3/velocity.min.js",async: false,defer: true,},
    ],
  },
  methods: {
    handleHover(){
        this.isHover = true;
    },
    handleSearchFocus() {
      this.isExpansion = false;
      this.searchFocus = true;
    },
    handleSearchBlur() {
      this.searchFocus = false;
    },
    handleSelectExpansion(event) {
      this.isExpansion = !this.isExpansion;
      this.isHover = true
    },
    handleUnExpansion() {
        if(this.isHover && !this.isExpansion){
            this.isHover = false
        }
        if(this.isHover && this.isExpansion){
            this.isExpansion = false
        }
    },
    /* 搜索引擎选择动画添加默认值 */
    handleBeforeEnter(el) {
      el.style.opacity = 0;
      el.style.transformOrigin = "left";
    },
    /* 搜索引擎选择添加显示动画 */
    handleEnter: function (el, done) {
        var that = this;
      $.Velocity(el, { width: 0, opacity: 0 }, { duration: 0 });
      $.Velocity(
        el,
        { width: (this.searchOption.length - 1) * 25, opacity: 1 },
        { duration: 500, complete: done }
      ).then(()=>{
          that.isTriangleChange = true;
      });
    },
    handleEnterI: function (el, done) {
        var that = this;
      $.Velocity(el, { width: 0, opacity: 0 }, { duration: 0 });
      $.Velocity(
        el,
        { width: 18, opacity: 1 },
        { duration: 300, complete: done }
      );
    },
    /* 搜索引擎选择添加隐藏动画 */
    handleLeave: function (el, done) {
        var that = this;
      $.Velocity(el, { width: 0, opacity: 0 }, { duration: 500, complete: done  }).then(()=>{
        that.isTriangleChange = false;
        that.isHover = false;
      });
    },
    handleLeaveI: function (el, done) {
        var that = this;
      $.Velocity(el, { width: 0, opacity: 0 }, { duration: 300, complete: done  });
    },
    /* 搜索事件 */
    handleSearch() {
      let VBtn = this.$refs.searchBtn;
      VBtn.classList.add("active");
      setTimeout(() => {
        VBtn.classList.remove("active");
      }, 300);
      if (this.searchValue) {
        window.open(`${this.searchActive.url}${this.searchValue}`);
      }
    },
  },
  mounted(){

  }
};
</script>

<style lang="scss"  scoped>
$minSH: 32px;
$minSHBtn: 26px;
$minSW: rotateX(55deg) translateZ(0px);
$minSW-active: rotateX(35deg) translateZ(-4px);
$mdSW: rotateX(60deg) translateZ(-22px);
$mdSW-active: rotateX(60deg) translateZ(-24px);

.bbx-search-from {
  width: 100%;
  margin: 5px auto;
}
.bbx-search-box {
  display: table;
  width: 100%;
  padding: 8px;
  border-radius: 80px;
  border: solid 1px #63557160;
  position: relative; /* height: 60px;  */
  box-sizing: border-box;
  overflow: hidden;
  -moz-box-shadow: 4px 6px 10px rgba(4, 3, 7, 0.4),
    inset 0px -15px 20px -15px rgba(0, 0, 0, 0.4),
    inset 0px 15px 20px 15px rgba(255, 255, 255, 0.4);
  -webkit-box-shadow: 4px 6px 10px rgba(4, 3, 7, 0.4) inset 0px -15px 20px -15px
      rgba(0, 0, 0, 0.4),
    inset 0px 15px 20px 15px rgba(255, 255, 255, 0.4);
  box-shadow: 4px 6px 10px rgba(4, 3, 7, 0.4),
    inset 0px -15px 20px -15px rgba(0, 0, 0, 0.4),
    inset 0px 15px 20px 15px rgba(255, 255, 255, 0.4);
}
// .bbx-search-box::after {
//   position: absolute;
//   width: 100%;
//   content: " ";
//   height: 8px;
//   background: rgba(255, 255, 255, 0.4);
//   top: -3px;
//   left: 0;
//   border-radius: 50%;
//   box-shadow: 0px 50px 158px rgba(255, 255, 255, 0.5);
// }
body {
  background: #d3d3db;
}
.bbx-search-option-box * {
  display: inline-block;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
}
.bbx-search-option i {
  display: inline-block;
  height: $minSH;
  width: 25px;
  line-height: $minSH;
  text-align: center;
  margin: 0;
  font-size: 20px;
  cursor: pointer;
}
.bbx-search-option {
  height: $minSH;
  white-space: nowrap;
  overflow: hidden;
  margin: 0;
  font-size: 0;
  vertical-align: middle;
}
.bbx-search-arr {
  width: 0px;
  height: $minSH;
  line-height: $minSH;
  vertical-align: middle;
  color: #1fc8db;
  font-size: 22px;
  margin-left: -5px;
}
// .bbx-search-option-box:hover .bbx-search-arr{display: inline-block!important; width: 25px!important; opacity: 1!important;}
.bbx-search-cont {
  display: table-cell;
  vertical-align: middle;
  height: 100%;
  border-radius: 40px;
  border: solid 1px #9a94b360;
  width: 100%;
  padding: 0 10px;
  background: rgba(255, 255, 255, 0.5);
}
.bbx-search-option-box {
  display: table-cell;
  white-space: nowrap;
  vertical-align: middle;
}

.bbx-search-input-box {
  width: 100%;
  position: relative;
  display: table-cell;
}
.bbx-search-input {
  display: block;
  width: 100%;
  height: $minSH;
  line-height: $minSH;
  padding-left: 5px;
  border: none;
  background: transparent;
  outline: none;
  font-size: 18px;
  color: darkviolet;
}
.search-focus {
  border-color: #1fc8db;
  caret-color: darkviolet;
}
.bbx-search-btn-box {
  display: inline-block;
  height: $minSH;
  vertical-align: top;
  position: relative;
}
.bbx-search-btn {
  display: block;
  width: $minSHBtn + 2;
  height: $minSHBtn + 2;
  border-radius: 50%;
  margin: 0 5px 0 15px;
  outline: none;
  border: none;
  position: relative;
  top: 2px;
  background: radial-gradient(
    circle at 50% 120%,
    #81e8f6,
    #76deef 10%,
    #055194 80%,
    #062745 100%
  );
  color: #fff;
  cursor: pointer;
  -webkit-tap-highlight-color:rgba(0,0,0,0);
}
.bbx-search-btn::before {
  content: "";
  position: absolute;
  top: 1%;
  left: 5%;
  width: 90%;
  height: 90%;
  border-radius: 50%;
  background: radial-gradient(
    circle at 50% 0px,
    #ffffff,
    rgba(255, 255, 255, 0) 58%
  );
  -webkit-filter: blur(5px);
  z-index: 2;
}
.bbx-search-shadow {
  position: absolute;
  width: 100%;
  height: 100%;
  background: radial-gradient(
    circle at 50% 50%,
    rgba(0, 0, 0, 0.4),
    rgba(0, 0, 0, 0.1) 40%,
    rgba(0, 0, 0, 0) 50%
  );
  -webkit-transform: $minSW;
  -moz-transform: $minSW;
  -ms-transform: $minSW;
  -o-transform: $minSW;
  transform: $minSW;
  z-index: 1;
  left: 0;
}
.bbx-search-btn:active,
.bbx-search-btn.active {
  transform: scale(0.9) translate(0, -2px);
  -webkit-transform: scale(0.9) translate(0, -2px);
  -moz-transform: scale(0.9) translate(0, -2px);
  transform: scale(0.9) translate(0, -2px);
}
.bbx-search-btn:active::before,
.bbx-search-btn.active::before {
  top: -5%;
}

.bbx-search-btn:active .bbx-search-shadow,
.bbx-search-btn.active .bbx-search-shadow {
  -webkit-transform: $minSW-active;
  -moz-transform: $minSW-active;
  -ms-transform: $minSW-active;
  -o-transform: $minSW-active;
  transform: $minSW-active;
  z-index: 1;
  left: 0;
}

.bbx-icon-xiangji {
  position: absolute;
  right: 5px;
  font-size: 20px;
  top: 5px;
}

@media (min-width: 768px) {
  .bbx-search-from {
    width: 708px;
    margin: 5px auto;
  }
  .bbx-search-box {
    height: 80px;
    padding: 12px 20px;
  }
  .bbx-search-arr {
    height: 50px;
    line-height: 50px;
  }
  .bbx-search-cont {
    height: 50px;
  }
  .bbx-search-input {
    height: 50px;
    line-height: 50px;
  }
  .bbx-search-btn {
    width: 45px;
    height: 45px;
    border-radius: 50%;
    margin: 0 0 0 15px;
  }
  .bbx-icon-xiangji {
    position: absolute;
    right: 20px;
    font-size: 20px;
    top: 15px;
  }
  .bbx-search-shadow {
    -webkit-transform: $mdSW;
    -moz-transform: $mdSW;
    -ms-transform: $mdSW;
    -o-transform: $mdSW;
    transform: $mdSW;
    z-index: 1;
    left: 0;
  }
  .bbx-search-btn:active .bbx-search-shadow,
  .bbx-search-btn.active .bbx-search-shadow {
    -webkit-transform: $mdSW-active;
    -moz-transform: $mdSW-active;
    -ms-transform: $mdSW-active;
    -o-transform: $mdSW-active;
    transform: $mdSW-active;
    z-index: 1;
    left: 0;
  }
}

@media (min-width: 992px) {
}

@media (min-width: 1200px) {
}
</style>