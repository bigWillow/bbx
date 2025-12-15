<!--
 * @Author: '孙忠祥' 'szx36962@163.com'
 * @Date: 2025-12-12 09:21:01
 * @LastEditors: fang
 * @LastEditTime: 2025-12-15 08:49:11
 * @FilePath: \bbx\components\appNav\index.vue
 * @Description: app导航组件,单个面
 * szx
-->

<template>
    <!-- <div class="bbx-app-grid">
        <template v-if="navData.data">
            <app-group v-for="(item,index) in navData.data" :key="index" :app-group-data="item"></app-group>
        </template>
    </div> -->

    <overlay-scrollbars
        class="bbx-app-grid"
        :options="{ scrollbars: { autoHide: 'leave' } }" 
    >
        <template v-if="navData.data">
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
        position: relative;
        z-index: 10000000;
    }

</style>