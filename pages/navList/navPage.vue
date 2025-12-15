<template>
  <div class="bbx-swiper">
    <div class="example-3d">
        <swiper
          class="swiper"
          :options="swiperOption"
          ref="swiper"
          v-if="navList.length"
        >
          <swiper-slide v-for="(item, index) in navList" :key="index">
            <app-nav :nav-data="item"></app-nav>
          </swiper-slide>

          <div class="swiper-pagination" slot="pagination"></div>
          <!-- <div class="swiper-scrollbar" slot="scrollbar"></div> -->
        </swiper>
    </div>
  </div>
</template>

<script>
// import SquareCard from "~/components/squareCard";

// import { Swiper, SwiperSlide } from 'vue-awesome-swiper'
// import 'swiper/css/swiper.css'
import AppNav from "~/components/appNav/index.vue";
// import 'swiper/swiper-bundle.css'
// import 'swiper/swiper.scss'

export default {
  components: {
    // Swiper,
    // SwiperSlide,
    // SquareCard,
    AppNav
  },

  data() {
    return {
      swiperOption: {
        // initialSlide: 0,
        initialSlide: this.$store.state.nav.navActive,
        effect: "cube",
        speed: 1200,
        grabCursor: true,
        cubeEffect: {
          shadow: true,
          slideShadows: true,
          shadowOffset: 20,
          shadowScale: 1.1
        },
        pagination: {
          el: ".swiper-pagination"
        },
        scrollbar: {
          el: ".swiper-scrollbar",
          hide: false
        },
        keyboard: {
          enabled: true
        },
        runCallbacksOnInit: true, //如果不想触发，将此设置为false
        on: {
          touchMove: function(swiper, event) {
            // console.log(swiper,event,55555555)
            if (swiper.movementX != 0 && Math.abs(swiper.movementY) < 6) {
              $(".swiper").addClass("active");
            }
          },
          touchEnd: (swiper, event) => {
            $(".swiper").removeClass("active");
            if (this.$refs.swiper.$swiper) {
              this.$store.commit(
                "nav/setNavActive",
                this.$refs.swiper.$swiper.activeIndex
              );
            }
          },
          slideChangeTransitionStart: function() {
            $(".swiper").addClass("active");
          },
          slideChangeTransitionEnd: () => {
            $(".swiper").removeClass("active");
            // console.log(this.$refs.swiper.$swiper)
            if (this.$refs.swiper.$swiper) {
              this.$store.commit(
                "nav/setNavActive",
                this.$refs.swiper.$swiper.activeIndex
              );
            }
          }
        }
      },
      navList: this.$store.state.nav.navList
    };
  },
  computed: {},
  mounted() {},
  watch: {
    "$store.state.nav.navActive": function(num) {
    //   console.log(num, 56565656);
      this.$store.commit("nav/getAppList", this);
      const swiper = this.$refs.swiper.$swiper;

      swiper.slideTo(this.$store.state.nav.navActive);
    },
    "$store.state.nav.navList": function() {
      this.navList = this.$store.state.nav.navList;
    },
    swiperOption: function() {}
  },
  created() {
    this.getNavList();
  },
  methods: {
    getNavList() {
      this.$store.dispatch("nav/getNavList", this);
    },
    // ...this.$store.state.nav.actions,
    onSwiper(swiper) {
      // console.log(swiper);
    },
    onSlideChange() {
      // console.log("slide change");
    }
  }
};
</script>

<style lang="scss" scoped>
.container {
  margin: 0 auto;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.bbx-swiper {
  height: 100%;
}

.example-3d {
  position: relative;
  height: 100%;
  padding: 5px;
}

.swiper {
  // width: 800px !important;
  width: 94% !important;
  height: 96%;
  position: absolute;
  left: 3%;
  top: 2%;
  margin-left: 0;
  margin-top: 0;
  transform: rotate(0deg) scale(1);
  -webkit-transition: 0.35s;
  &.active {
    transform: rotate(0deg) scale(0.8);
  }

  .swiper-slide:not(.swiper-slide-active):not(.swiper-slide-next):not(.swiper-slide-prev) .bbx-app-grid{
    opacity: 0;
  }

  .swiper-slide {
    display: flex;
    // justify-content: center;
    // align-items: center;
    // text-align: center;
    font-weight: bold;
    font-size: 12 * 2;
    background-color: rgba(118, 222, 239, 0.3);
    background-position: center;
    background-size: cover;
    color: white;
  }
  .swiper-slide-active {
    background-color: rgba(118, 222, 239, 0.3);
  }
  .swiper-pagination {
    .swiper-pagination-bullet.swiper-pagination-bullet-active {
      background-color: white;
    }
  }
}
</style>
