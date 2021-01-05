<template>
    <!-- <div class="bbx-app-grid">
        <template v-if="navData.data.length">
            <app-group v-for="(item,index) in navData.data" :key="index" :app-group-data="item"></app-group>
        </template>
    </div> -->

    <overlay-scrollbars
        class="bbx-app-grid"
        :options="{ scrollbars: { autoHide: 'leave' } }" 
    >
        <template v-if="navData.data.length">
            <app-group v-for="(item,index) in navData.data" :key="index" :app-group-data="item"></app-group>
        </template>
    </overlay-scrollbars>
</template>

<script>
import AppGroup from './components/appGroup'
    export default {
        components:{
            AppGroup
        },
        name: '',
        data() {
            return {
                swiperOption: {
                    direction: 'vertical',
                    slidesPerView: 'auto',
                    freeMode: true,
                    scrollbar: {
                        el: '.swiper-scrollbar'
                    },
                    mousewheel: true
                }
            }
        },
        props:{
            navData:{
                type:Object,
                default:{}
            }
        }
    }
</script>

<style lang="scss" scoped>

    .bbx-app-grid{
        width: 100%;
        padding: 10px;
    }

</style>