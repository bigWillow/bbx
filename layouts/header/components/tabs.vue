<template>
  <div class="bbx-tabs-box">
    <div class="bbx-tabs-prev"></div>
      <transition
        name="custom-classes-transition"
        enter-active-class="animate__animated animate__zoomIn"
        leave-active-class="animate__animated animate__zoomOut"
        appear
        >
            <ul class="bbx-tabs-cont" v-if="tabsList.length">
                <li
                    class="bbx-tabs-item"
                    v-for="(item, index) in tabsList"
                    @click="handleTabs(index)"
                    :key="index"
                >
                    <a
                    href="javascript:void(0)"
                    v-mafocus
                    :key="index"
                    :class="navActive == index ? 'active' : ''"
                    :data-hover="item.name"
                    ><span>{{ item.name }}</span></a
                    >
                </li>

            </ul>
        </transition>
    <div class="bbx-tabs-next"></div>
  </div>
</template>

<script>
export default {
  name: "",
  data() {
    return {
      navActive: this.$store.state.nav.navActive,
      tabsList: this.$store.state.nav.navList
    };
  },
  mounted() {
    // this.tabsList = this.$store.state.nav.navList;
  },
  directives: {
    'mafocus' (el, binding, vnode) {
        let _this = vnode.context
        el.onfocus =  ()=> {
            // el.click();
            _this.$store.state.nav.navActive = vnode.key
        }
        el.onblur = ()=> {}
        if(el.className){
            el.focus();
        }
    }
  },
  methods: {
    handleTabs(index) {
      this.$store.commit("nav/setNavActive", index);
    }
  },
  watch: {
    "$store.state.nav.navActive": function() {
      this.navActive = this.$store.state.nav.navActive;
    },
    "$store.state.nav.navList": function() {
      this.tabsList = this.$store.state.nav.navList;
    }
  }
};
</script>

<style scoped>
.bbx-tabs-box {
  width: 100%;
  text-align: center;
  height: 36px;
  margin-top: 10px;
}
.bbx-tabs-box * {
  display: inline-block;
  font-size: 0;
  padding: 0;
}
.bbx-tabs-item {
  margin: 0 8px;
  position: relative;
  box-sizing: border-box;
}
.bbx-tabs-item::before {
  background-color: #ccd0d560;
  content: "";
  display: block;
  position: absolute;
  width: 100%;
  height: 100%;
  padding: 5px;
  left: -5px;
  box-sizing: content-box;
  top: -5px;
  border-radius: 40px;
  -webkit-box-shadow: inset 0px 1px 1px #90919350, 0px 1px 0px #ffffff80;
  -moz-box-shadow: inset 0px 1px 1px #90919350, 0px 1px 0px #ffffff80;
  -o-box-shadow: inset 0px 1px 1px #90919350, 0px 1px 0px #ffffff80;
  box-shadow: inset 0px 1px 1px #90919350, 0px 1px 0px #ffffff80;
}

.bbx-tabs-item a {
  overflow: hidden;
  position: relative;
  height: 26px;
  line-height: 26px;
  border-radius: 21px;
  -webkit-box-shadow: 4px 6px 10px rgba(4, 3, 7, 0.4),
    inset 0px -15px 20px -15px rgba(0, 0, 0, 0.4),
    inset 0px 15px 20px 15px rgba(255, 255, 255, 0.4);
  -moz-box-shadow: 4px 6px 10px rgba(4, 3, 7, 0.4),
    inset 0px -15px 20px -15px rgba(0, 0, 0, 0.4),
    inset 0px 15px 20px 15px rgba(255, 255, 255, 0.4);
  -o-box-shadow: 4px 6px 10px rgba(4, 3, 7, 0.4),
    inset 0px -15px 20px -15px rgba(0, 0, 0, 0.4),
    inset 0px 15px 20px 15px rgba(255, 255, 255, 0.4);
  box-shadow: 4px 6px 10px rgba(4, 3, 7, 0.4),
    inset 0px -15px 20px -15px rgba(0, 0, 0, 0.4),
    inset 0px 15px 20px 15px rgba(255, 255, 255, 0.4);
    -webkit-tap-highlight-color:rgba(0,0,0,0);
}
.bbx-tabs-item span {
  font-size: 14px;
  padding: 0 10px;
  text-decoration: none;
  -webkit-transition: -webkit-transform 0.35s;
  -moz-transition: -moz-transform 0.35s;
  transition: transform 0.35s;
  background: #0f7c6750;
  color: #fff;
  position: relative;
  z-index: 2;
  text-shadow: 0px 0px 0 rgb(231, 231, 231), 1px 0px 0 rgb(216, 216, 216),
    2px 0px 0 rgb(202, 202, 202), 3px 0px 0 rgb(187, 187, 187),
    4px 0px 0 rgb(173, 173, 173), 5px 0px 0 rgb(158, 158, 158),
    6px 0px 0 rgb(144, 144, 144), 7px 0px 6px rgba(0, 0, 0, 0.6),
    7px 0px 1px rgba(0, 0, 0, 0.5), 0px 0px 6px rgba(0, 0, 0, 0.2);

  -webkit-box-shadow: inset 0px 2px 15px -5px rgba(0, 0, 0, 0.4),
    inset 0px 3px 15px 5px rgba(255, 255, 255, 0.4);
  -moz-box-shadow: inset 0px 2px 15px -5px rgba(0, 0, 0, 0.4),
    inset 0px 3px 15px 5px rgba(255, 255, 255, 0.4);
  -o-box-shadow: inset 0px 2px 15px -5px rgba(0, 0, 0, 0.4),
    inset 0px 3px 15px 5px rgba(255, 255, 255, 0.4);
  box-shadow: inset 0px 2px 15px -5px rgba(0, 0, 0, 0.4),
    inset 0px 3px 15px 5px rgba(255, 255, 255, 0.4);
}



.bbx-tabs-item a::before {
  position: absolute;
  top: 0;
  left: 0;
  /* padding: 0 12px; */
  text-align: center;
  font-size: 16px;
  width: 100%;
  height: 100%;
  background: #0f7c6750;
  color: #fff;
  content: attr(data-hover);
  -webkit-transition: -webkit-transform 0.35s;
  -moz-transition: -moz-transform 0.35s;
  transition: transform 0.35s;
  -webkit-transform: translateX(-100%);
  -moz-transform: translateX(-100%);
  transform: translateX(-100%);
  box-shadow: inset 0px 2px 15px -5px rgba(0, 0, 0, 0.4),
    inset 0px 3px 15px 5px rgba(255, 255, 255, 0.4);
  text-shadow: 0px 0px 0 rgb(231, 231, 231), 1px 0px 0 rgb(216, 216, 216),
    2px 0px 0 rgb(202, 202, 202), 3px 0px 0 rgb(187, 187, 187),
    4px 0px 0 rgb(173, 173, 173), 5px 0px 0 rgb(158, 158, 158),
    6px 0px 0 rgb(144, 144, 144), 7px 0px 6px rgba(0, 0, 0, 0.6),
    7px 0px 1px rgba(0, 0, 0, 0.5), 0px 0px 6px rgba(0, 0, 0, 0.2);
  -webkit-box-shadow: inset 0px 2px 15px -5px rgba(0, 0, 0, 0.4),
    inset 0px 3px 15px 5px rgba(255, 255, 255, 0.4);
  -moz-box-shadow: inset 0px 2px 15px -5px rgba(0, 0, 0, 0.4),
    inset 0px 3px 15px 5px rgba(255, 255, 255, 0.4);
  -o-box-shadow: inset 0px 2px 15px -5px rgba(0, 0, 0, 0.4),
    inset 0px 3px 15px 5px rgba(255, 255, 255, 0.4);
  box-shadow: inset 0px 2px 15px -5px rgba(0, 0, 0, 0.4),
    inset 0px 3px 15px 5px rgba(255, 255, 255, 0.4);
}
.bbx-tabs-item a.active span,
.bbx-tabs-item a:hover span,
.bbx-tabs-item a:focus span {
  -webkit-transform: translateX(100%);
  -moz-transform: translateX(100%);
  transform: translateX(100%);
}

.bbx-tabs-item a.active::before,
.bbx-tabs-item a:hover::before,
.bbx-tabs-item a:focus::before {
  -webkit-transform: translateX(0%);
  -moz-transform: translateX(0%);
  transform: translateX(0%);
  animation: rainbow 5s infinite;
  font-size: 13px;
  text-shadow: 0px 0px 0px rgb(231, 231, 231), 0px 0px 0px rgb(216, 216, 216),
    0px 0px 0px rgb(202, 202, 202), 0px 0px 0px rgb(187, 187, 187),
    0px 0px 0px rgb(173, 173, 173), 0px 0px 0px rgb(158, 158, 158),
    0px 0px 0px rgb(144, 144, 144), 0px 0px 0px rgba(0, 0, 0, 0.6),
    0px 0px 0px rgba(0, 0, 0, 0.5), 0px 0px 0px rgba(0, 0, 0, 0.2);
}

@-webkit-keyframes rainbow {
  0% {
    background: #0f7c6750;
  }
  25% {
    background: #00c853;
  }
  50% {
    background: #c62828;
  }
  75% {
    background: #4527a0;
  }
  100% {
    background: #00bcd4;
  }
}
@keyframes rainbow {
  0% {
    background: #0f7c6750;
  }
  25% {
    background: #00c85350;
  }
  50% {
    background: #c6282850;
  }
  75% {
    background: #4527a050;
  }
  100% {
    background: #00bcd450;
  }
}

.bbx-tabs-itema.active span {
  border-bottom: 1px solid #e17427;
}

@media (min-width: 768px) {
  .bbx-tabs-box {
    /* height: 42px; */
    margin-top: 15px;
  }
  .bbx-tabs-item {
      margin: 0 12px;
  }
.bbx-tabs-item::before {
  padding: 6px;
  left: -6px;
  top: -6px;
}
  .bbx-tabs-item a {
    height: 34px;
    line-height: 34px;
  }
  .bbx-tabs-item a:focus::before{
      font-size: 15px;
  }

  .bbx-tabs-item span {
    font-size: 16px;
    padding: 0 16px;
  }
}
</style>
