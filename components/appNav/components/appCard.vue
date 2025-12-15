<template>
  <transition
    name="custom-classes-transition"
    enter-active-class="animate__animated animate__zoomIn animate__repeat-1"
    leave-active-class="animate__animated animate__zoomOut"
    appear
  >
    <span class="bbx-appCard-box" v-if="appCardData.name">
      <a class="bbx-appCard-cont" :href="appCardData.href" target="_blank">
        <template v-if="appCardData.iconFont">
          <bbx-icon
            :icon-name="appCardData.iconFont"
            class="bbx-appCard-app-icon"
            icon-type="symbol"
          ></bbx-icon>
        </template>
        <template v-else>
          <!-- <img :src="appCardData.iconImage" /> -->
          <ImageLoader :src="appCardData.iconImage" />
        </template>
        <h6 class="bbx-appCard-title">{{ appCardData.name }}</h6>
      </a>

      <Poptip
        v-model="visible"
        v-if="appCardData.linkList && appCardData.linkList.length"
        trigger="click"
        class="bbx-appCard-poptip animate__animated animate__zoomIn"
        placement="right-start"
        :offset="5"
        :title="appCardData.name"
        theme="dark"
      >
        <ul slot="content" class="bbx-appCard-list">
          <li v-for="(item, index) in appCardData.linkList" :key="index">
            <a :href="item.href" target="_blank">
              <bbx-icon
                :icon-name="item.icon ? item.icon : 'bbx-icon-link'"
                class="bbx-appCard-list-icon"
                icon-type="symbol"
              ></bbx-icon
              >{{ item.name }}</a
            >
          </li>
        </ul>

        <bbx-icon
          icon-name="bbx-icon-poptip"
          class="bbx-appCard-pop-icon"
          icon-type="symbol"
        ></bbx-icon>
      </Poptip>
    </span>
  </transition>
</template>

<script>
import ImageLoader from "@/components/imageLoader";
export default {
  name: "",
  components: { ImageLoader },
  data() {
    return {
      visible: false,
    };
  },
  props: {
    appCardData: {
      type: Object,
      default: {},
    },
  },
};
</script>

<style lang="scss">
.bbx-appCard-box {
  display: inline-block;
  width: 60px;
  height: 60px;
  margin: 5px;
  border-radius: 6px;
  cursor: pointer;
  text-decoration: none;
  position: relative;
  -webkit-transition: all 0.5s;
}

.bbx-appCard-box:hover {
  background: rgba(0, 0, 0, 0.5);
}

.bbx-appCard-box .bbx-appCard-app-icon {
  font-size: 28px;
  line-height: 1.1px;
}
.bbx-appCard-box .bbx-appCard-poptip {
  position: absolute;
  right: 2px;
  top: 2px;
  z-index: 20;
  display: none;
}
.bbx-appCard-box .bbx-appCard-cont {
  text-align: center;
  display: block;
  height: 100%;
  padding: 5px;
}

.bbx-appCard-box .bbx-appCard-pop-icon {
  font-size: 12px;
}

.bbx-appCard-box:hover .bbx-appCard-poptip {
  display: inline-block;
}

.bbx-appCard-box img {
  width: 24px;
  vertical-align: top;
}
.bbx-appCard-box h6 {
  height: 26px;
  line-height: 26px;
  font-size: 12px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: normal;
  color: #fff;
}
.bbx-appCard-list-icon {
  margin-right: 3px;
}
.bbx-appCard-box .ivu-poptip-title {
  padding: 6px;
}
.bbx-appCard-box .ivu-poptip-body {
  padding: 8px;
}
.bbx-appCard-list {
  padding: 0px;
}
.bbx-appCard-list li {
  line-height: 26px;
  font-size: 12px;
}

@media (min-width: 768px) {
  .bbx-appCard-box {
    width: 70px;
    height: 70px;
    margin: 5px;
    border-radius: 6px;
    cursor: pointer;
  }
  .bbx-appCard-box .bbx-appCard-cont {
    padding: 5px;
  }
  .bbx-appCard-box .bbx-appCard-app-icon {
    font-size: 32px;
  }
  .bbx-appCard-box .bbx-appCard-pop-icon {
    font-size: 14px;
  }
  .bbx-appCard-box img {
    width: 32px;
  }
  .bbx-appCard-box h6 {
    height: 28px;
    line-height: 28px;
    font-size: 14px;
  }
}

/* poptip样式 */
.ivu-poptip {
  display: inline-block;
}
.ivu-poptip-rel {
  display: inline-block;
  position: relative;
}
.ivu-poptip-title {
  margin: 0;
  padding: 8px 16px;
  position: relative;
}
.ivu-poptip-title:after {
  content: "";
  display: block;
  height: 1px;
  position: absolute;
  left: 8px;
  right: 8px;
  bottom: 0;
  background-color: #e8eaec;
}
.ivu-poptip-title-inner {
  color: #17233d;
  font-size: 14px;
  font-weight: 500;
}
.ivu-poptip-body {
  padding: 8px 16px;
}
.ivu-poptip-body-content {
  overflow: auto;
}
.ivu-poptip-body-content-word-wrap {
  white-space: pre-wrap;
  text-align: justify;
}
.ivu-poptip-body-content-inner {
  color: #515a6e;
}
.ivu-poptip-inner {
  width: 100%;
  background-color: #fff;
  background-clip: padding-box;
  border-radius: 4px;
  -webkit-box-shadow: 0 1px 6px rgba(0, 0, 0, 0.2);
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.2);
  white-space: nowrap;
}
.ivu-poptip-popper {
  min-width: 150px;
  display: block;
  visibility: visible;
  font-size: 14px;
  line-height: 1.5;
  position: absolute;
  z-index: 1060;
}
.ivu-poptip-popper[x-placement^="top"] {
  padding: 7px 0 10px 0;
}
.ivu-poptip-popper[x-placement^="right"] {
  padding: 0 7px 0 10px;
}
.ivu-poptip-popper[x-placement^="bottom"] {
  padding: 10px 0 7px 0;
}
.ivu-poptip-popper[x-placement^="left"] {
  padding: 0 10px 0 7px;
}
.ivu-poptip-popper[x-placement^="top"] .ivu-poptip-arrow {
  bottom: 3px;
  border-width: 7px 7px 0;
  border-top-color: rgba(217, 217, 217, 0.5);
}
.ivu-poptip-popper[x-placement="top"] .ivu-poptip-arrow {
  left: 50%;
  margin-left: -7px;
}
.ivu-poptip-popper[x-placement="top-start"] .ivu-poptip-arrow {
  left: 16px;
}
.ivu-poptip-popper[x-placement="top-end"] .ivu-poptip-arrow {
  right: 16px;
}
.ivu-poptip-popper[x-placement^="right"] .ivu-poptip-arrow {
  left: 3px;
  border-width: 7px 7px 7px 0;
  border-right-color: rgba(217, 217, 217, 0.5);
}
.ivu-poptip-popper[x-placement="right"] .ivu-poptip-arrow {
  top: 50%;
  margin-top: -7px;
}
.ivu-poptip-popper[x-placement="right-start"] .ivu-poptip-arrow {
  top: 8px;
}
.ivu-poptip-popper[x-placement="right-end"] .ivu-poptip-arrow {
  bottom: 8px;
}
.ivu-poptip-popper[x-placement^="left"] .ivu-poptip-arrow {
  right: 3px;
  border-width: 7px 0 7px 7px;
  border-left-color: rgba(217, 217, 217, 0.5);
}
.ivu-poptip-popper[x-placement="left"] .ivu-poptip-arrow {
  top: 50%;
  margin-top: -7px;
}
.ivu-poptip-popper[x-placement="left-start"] .ivu-poptip-arrow {
  top: 8px;
}
.ivu-poptip-popper[x-placement="left-end"] .ivu-poptip-arrow {
  bottom: 8px;
}
.ivu-poptip-popper[x-placement^="bottom"] .ivu-poptip-arrow {
  top: 3px;
  border-width: 0 7px 7px;
  border-bottom-color: rgba(217, 217, 217, 0.5);
}
.ivu-poptip-popper[x-placement="bottom"] .ivu-poptip-arrow {
  left: 50%;
  margin-left: -7px;
}
.ivu-poptip-popper[x-placement="bottom-start"] .ivu-poptip-arrow {
  left: 16px;
}
.ivu-poptip-popper[x-placement="bottom-end"] .ivu-poptip-arrow {
  right: 16px;
}
.ivu-poptip-popper[x-placement^="top"] .ivu-poptip-arrow:after {
  content: " ";
  bottom: 1px;
  margin-left: -7px;
  border-bottom-width: 0;
  border-top-width: 7px;
  border-top-color: #fff;
}
.ivu-poptip-popper[x-placement^="right"] .ivu-poptip-arrow:after {
  content: " ";
  left: 1px;
  bottom: -7px;
  border-left-width: 0;
  border-right-width: 7px;
  border-right-color: #fff;
}
.ivu-poptip-popper[x-placement^="bottom"] .ivu-poptip-arrow:after {
  content: " ";
  top: 1px;
  margin-left: -7px;
  border-top-width: 0;
  border-bottom-width: 7px;
  border-bottom-color: #fff;
}
.ivu-poptip-popper[x-placement^="left"] .ivu-poptip-arrow:after {
  content: " ";
  right: 1px;
  border-right-width: 0;
  border-left-width: 7px;
  border-left-color: #fff;
  bottom: -7px;
}
.ivu-poptip-arrow,
.ivu-poptip-arrow:after {
  display: block;
  width: 0;
  height: 0;
  position: absolute;
  border-color: transparent;
  border-style: solid;
}
.ivu-poptip-arrow {
  border-width: 8px;
}
.ivu-poptip-arrow:after {
  content: "";
  border-width: 7px;
}
.ivu-poptip-confirm .ivu-poptip-popper {
  max-width: 300px;
}
.ivu-poptip-confirm .ivu-poptip-inner {
  white-space: normal;
}
.ivu-poptip-confirm .ivu-poptip-body {
  padding: 16px 16px 8px;
}
.ivu-poptip-confirm .ivu-poptip-body .ivu-icon {
  font-size: 16px;
  color: #f90;
  line-height: 18px;
  position: absolute;
}
.ivu-poptip-confirm .ivu-poptip-body-message {
  padding-left: 20px;
}
.ivu-poptip-confirm .ivu-poptip-footer {
  text-align: right;
  padding: 8px 16px 16px;
}
.ivu-poptip-confirm .ivu-poptip-footer button {
  margin-left: 4px;
}
</style>
