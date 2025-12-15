<!--
 * @Author: '孙忠祥' 'szx36962@163.com'
 * @Date: 2025-12-12 09:21:01
 * @LastEditors: fang
 * @LastEditTime: 2025-12-12 15:49:05
 * @FilePath: \bbx\components\appNav\components\appGroup.vue
 * @Description: app分组组件
 * szx
-->

<template>
  <transition
    name="custom-classes-transition"
    enter-active-class="animate__animated animate__fadeInDownBig"
    leave-active-class="animate__animated animate__zoomOut"
    appear
  >
    <div class="bbx-app-group-box">
        <div class="bbx-app-group-heard">
            {{appGroupData.name}}
        </div>
        <div class="bbx-app-group-body" >
            <template v-if="appGroupData.data">
                <!-- <button @click="fn">按钮1</button> -->
                <app-card v-for="(item,index) in appGroupData.data" :key="index" :app-card-data="item" @click="fn"></app-card>
            </template>
        </div>
    </div>
  </transition>
</template>

<script>
    import AppCard from './appCard'
    export default {
        name: '',
        component:{
            AppCard
        },
        data() {
            return {
  
            }
        },
        props:{
            appGroupData:{
                type:Object,
                default:{}
            }
        },
        methods:{
            fn(){
                alert('点击了app卡片')
            }
        }
    }
</script>

<style scoped>
    .bbx-app-group-heard{
        height: 28px;
        line-height: 28px;
        border-bottom: 1px solid rgba(255,255,255,0.5);
        font-size: 14px;
    }
    .bbx-app-group-body{
        padding: 5px;
    }

    
@media (min-width: 768px) {
    .bbx-app-group-heard{
        font-size: 16px;    
        height: 32px;
        line-height: 32px;
    }
    .bbx-app-group-body{
        padding: 10px;
    }
}
</style>