<template>
  <header class="bbx-header">
    <div class="bbx-header-logo-box">
      <bbx-icon icon-name="bbx-icon-baibaoxiang" class="bbx-header-logo"></bbx-icon>
      <!-- <i class="bbx-header-logo bbx-icon-baibaoxiang"></i> -->
      <h1 class="bbx-header-title">百宝箱</h1>
    </div>
    <div class="bbx-header-seach">
      <bbx-search/>
    </div>
    <bbx-tabs></bbx-tabs>
  </header>
</template>

<script>
import bbxSearch from './components/search'
import bbxTabs from './components/tabs'
export default {
  name: "",
  components:{
    bbxSearch,
    bbxTabs
  },
  data() {
    return {};
  },
};
</script>

<style scoped>
.bbx-header {
  padding: 3px 8px;
  background-color: #1fc8db50;
  background-image: linear-gradient(141deg,#7bdfb460 0%, #1fc8db60 51%,#2cb5e860 75%);
  box-shadow:4px 6px 10px rgba(4,3,7,0.40), inset 0px -15px 20px -15px rgba(0,0,0,0.4), inset 0px 15px 20px 15px rgba(255,255,255,0.4)
}
.bbx-header-logo-box {
  display: inline-block;
  width: 100%;
  text-align: center;
  padding-bottom: 2px;
  
}
@media (min-width: 768px) {
  .bbx-header-logo-box {
    float: left;
    display: inline-block;
    width: auto;
    text-align: left;
    padding-bottom: 8px;
  }
}
.bbx-header-logo {
  display: inline-block;
  height: 20px;
  width: 20px;
  vertical-align: middle;
  color: #e0620d;
  font-size: 12px;
  -webkit-transition: -webkit-transform 1s, opacity 1s, width 1s, height 1s,
    font-size 1s;
  -o-transition-property: width, height, -o-transform, font-size, opacity;
  -o-transition-duration: 1s, 1s, 1s, 1s, 1s;
  -moz-transition-property: width, height, -o-transform, font-size, opacity;
  -moz-transition-duration: 1s, 1s, 1s, 1s, 1s;
  transition-property: width, height, transform, font-size, opacity;
  transition-duration: 1s, 1s, 1s, 1s, 1s;
  text-shadow: 0px 0px 0 rgb(197, 71, -14), 1px 1px 0 rgb(179, 53, -32),
    2px 2px 0 rgb(162, 36, -49), 3px 3px 0 rgb(144, 18, -67),
    4px 4px 0 rgb(127, 1, -84), 5px 5px 0 rgb(110, -16, -101),
    6px 6px 5px rgba(0, 0, 0, 1), 6px 6px 1px rgba(0, 0, 0, 0.5),
    0px 0px 5px rgba(0, 0, 0, 0.2);
  -moz-transform: rotate(0deg) scale(1);
  -webkit-transform: rotate(0deg) scale(1);
  -o-transform: rotate(0deg) scale(1);
  transform: rotate(0deg) scale(1);
}

.bbx-header-title {
  display: inline-block;
  vertical-align: middle;
  margin: 0;
  font-size: 12px;
  padding-left: 2px;
  -webkit-transition: -webkit-transform 1s, opacity 1s, width 1s, height 1s,font-size 1s;
  -o-transition-property: width, height, -o-transform, font-size, opacity;
  -o-transition-duration: 1s, 1s, 1s, 1s, 1s;
  -moz-transition-property: width, height, -o-transform, font-size, opacity;
  -moz-transition-duration: 1s, 1s, 1s, 1s, 1s;
  transition-property: width, height, transform, font-size, opacity;
  transition-duration: 1s, 1s, 1s, 1s, 1s;
  font-weight: 600;
  text-transform: uppercase;
  color: #f4f4f4;
  transform: scale (1.1) translate(0, -2px);
  -webkit-transform: scale(1.1) translate(0, -2px);
  -moz-transform: scale(1.1) translate(0, -2px);
  transform: scale(1.1) translate(0, -2px);
  text-shadow: 0px 0px 0 rgb(228, 228, 228), 1px 1px 0 rgb(210, 210, 210),
    2px 2px 0 rgb(193, 193, 193), 3px 3px 0 rgb(175, 175, 175),
    4px 4px 0 rgb(158, 158, 158), 5px 5px 0 rgb(141, 141, 141),
    6px 6px 5px rgba(0, 0, 0, 1), 6px 6px 1px rgba(0, 0, 0, 0.5),
    0px 0px 5px rgba(0, 0, 0, 0.2);
}

.bbx-header-logo-box:hover .bbx-header-logo {
  -moz-transform: rotate(360deg) scale(1.2) translate(-2px, 2px);
  -webkit-transform: rotate(360deg) scale(1.2) translate(-2px, 2px);
  -o-transform: rotate(360deg) scale(1.2) translate(-2px, 2px);
  transform: rotate(360deg) scale(1.2) translate(-2px, 2px);
  opacity: 1;
}
.bbx-header-logo-box:hover .bbx-header-title {
  transform: scale(1.3) translate(2px, -2px);
  -webkit-transform: scale(1.3) translate(2px, -2px);
  -moz-transform: scale(1.3) translate(2px, -2px);
  transform: scale(1.3) translate(2px, -2px);
  opacity: 1;
}

@media (min-width: 768px) {
  .bbx-header {padding: 15px 20px;}
  .bbx-header-logo{font-size: 14px;height: 22px;width: 22px;} 
  .bbx-header-title {font-size: 14px;padding-left: 4px;}
}

@media (min-width: 992px) {
  .bbx-header-logo{font-size: 16px;height: 24px;width: 24px;} 
  .bbx-header-title {font-size: 16px;padding-left: 6px;}
}

@media (min-width: 1200px) {
  .bbx-header-logo{font-size: 18px;height: 26px; width: 26px;} 
  .bbx-header-title { font-size: 18px;padding-left: 8px;}
}
</style>