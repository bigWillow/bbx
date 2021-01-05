<template>
  <div class="bbx-swiper">
    <div class="example-3d">
        <swiper class="swiper" :options="swiperOption" ref="swiper">
          <swiper-slide v-for="(item,index) in navList" :key="index">
            <app-nav :nav-data="item"></app-nav>
          </swiper-slide>

          <div class="swiper-pagination" slot="pagination"></div>
          <!-- <div class="swiper-scrollbar" slot="scrollbar"></div> -->
        </swiper>
    </div>

  </div>
</template>

<script>
import SquareCard from "~/components/squareCard";


  // import { Swiper, SwiperSlide } from 'vue-awesome-swiper'
  // import 'swiper/css/swiper.css'
  import AppNav from '~/components/appNav/index.vue'
  // import 'swiper/swiper-bundle.css'
  // import 'swiper/swiper.scss'


export default {
  components: {
    // Swiper,
    // SwiperSlide,
    SquareCard,
    AppNav
  },


  data() {
    return {
        swiperOption: {
          initialSlide :0,
          effect: 'cube',
          speed:1200,
          grabCursor: true,
          cubeEffect: {
            shadow: true,
            slideShadows: true,
            shadowOffset: 20,
            shadowScale: 1.1
          },
          pagination: {
            el: '.swiper-pagination'
          },
          scrollbar: {
            el: '.swiper-scrollbar',
            hide: false
          },
          keyboard: {
            enabled: true,
          },
          runCallbacksOnInit : true, //如果不想触发，将此设置为false
          on:{
            touchMove: function(swiper,event){
              // console.log(swiper,event,55555555)
              if(swiper.movementX != 0 &&  Math.abs(swiper.movementY) < 6){
                $('.swiper').addClass('active')
              }
              
            },
            touchEnd: (swiper,event)=>{
              $('.swiper').removeClass('active')
              if(this.$refs.swiper.$swiper){
                this.$store.commit('nav/setNavActive',this.$refs.swiper.$swiper.activeIndex)
              }
            },
            slideChangeTransitionStart: function(){
              $('.swiper').addClass('active')
            },
            slideChangeTransitionEnd:()=>{
               $('.swiper').removeClass('active')
              // console.log(this.$refs.swiper.$swiper)
              if(this.$refs.swiper.$swiper){
                this.$store.commit('nav/setNavActive',this.$refs.swiper.$swiper.activeIndex)
              }
            },


          },
        },
        navList:[]
    };
  },
  // directives: {
  //   swiper: directive
  // },
  computed: {
    swiper() {
      // return this.$refs.mySwiper.$swiper
    }
  },
  mounted() {
    this.navList = this.$store.state.nav.navList
  
    // console.log(this.$store.commit('nav/setNavActive',6666))
      // this.swiper.slideTo(3, 1000, false)
      // console.log(this.$store.state.nav)

    // this.pageCliskEffect();
    
  },
  
  watch:{
      '$store.state.nav.navActive':function(){
        const swiper = this.$refs.swiper.$swiper
        swiper.slideTo(this.$store.state.nav.navActive)
          // this.navActive = this.$store.state.nav.navActive
          // console.log(this.$store.state.nav.navActive)
          // this.$refs.mySwiper.$swiper.slideTo(index, 0)
      },
      swiperOption:function(){
        console.log(5555)
        // console.log(this.$refs.swiper.$swiper,55555)
      }
  },
  methods: {
    onSwiper(swiper) {
      // console.log(swiper);
    },
    onSlideChange() {
      // console.log("slide change");
    },
    pageCliskEffect(){
      var a_idx = 0;
      $("body").click(function(e) {
          var a = new Array("❤ Hello", "❤ 欢迎", "❤ 光临", "❤ 百宝箱");
          var $i = $("<span/>").text(a[a_idx]);
          a_idx = (a_idx + 1) % a.length;
          var x = e.pageX,
          y = e.pageY;
          $i.css({
              "z-index": 9999,
              "top": y - 20,
              "left": x,
              "position": "absolute",
              "font-weight": "bold",
              // "color": "#ff6651"
              "color": '#' + Math.random().toString(16).substr(2, 6).toUpperCase()
          });
          $("body").append($i);
          $i.animate({
              "top": y - 180,
              "opacity": 0
          },
          1500,
          function() {
              $i.remove();
          });
      });
    }
  },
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


.bbx-swiper{
 height: calc(100% - 138px);
}
@media (min-width: 768px) {
  .bbx-swiper{
  height: calc(100% - 162px);
  }
}


  .example-3d {
    position: relative;
    // overflow: hidden;
    height: 100%;
    padding: 5px;
  }

  .swiper {
    // width: 800px !important;
    width:94% !important;
    height: 96%;
    position: absolute;
    left: 3%;
    top: 2%;
    margin-left: 0;
    margin-top: 0;
    transform: rotate(0deg) scale(1);
    -webkit-transition:0.35s;
    &.active{
      transform: rotate(0deg) scale(0.8);
    }
    .swiper-slide {
      display: flex;
      // justify-content: center;
      // align-items: center;
      // text-align: center;
      font-weight: bold;
      font-size: 12 * 2;
      background-color:rgba(118,222,239,0.8);
      background-position: center;
      background-size: cover;
      color: white;

    }
    .swiper-slide-active{
      background-color:rgba(118,222,239,0.9);
    }

    .swiper-pagination {
       .swiper-pagination-bullet.swiper-pagination-bullet-active {
        background-color:white;

      }
    }
  }
</style>