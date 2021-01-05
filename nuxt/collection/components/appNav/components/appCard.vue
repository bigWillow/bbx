<template>
    <a class="bbx-appCard-box" :href="appCardData.href" target="_blank">
        <template v-if="appCardData.icon && appCardData.icon.font">
            <bbx-icon :icon-name="appCardData.icon.font" icon-type="symbol" ></bbx-icon>
        </template>
        <template v-else>
            <img src="" >
        </template>
        
        <h6 class="bbx-appCard-title">{{appCardData.name}}</h6>
    </a>
</template>

<script>
    export default {
        name: '',
        data() {
            return {
                
            }
        },
        props:{
            appCardData:{
                type:Object,
                default:{}
            }
        }
    }
</script>

<style lang="scss" scoped>
    .bbx-appCard-box{display: inline-block; width: 60px;height: 60px;text-align: center;margin: 5px; padding: 5px; border-radius: 6px;cursor: pointer;text-decoration: none;}
    .bbx-appCard-box:hover{background: rgba(0,0,0,0.5);}
    .bbx-appCard-box i {font-size: 28px;}
    .bbx-appCard-box h6 {height: 26px; line-height: 26px; font-size: 12px; white-space: nowrap;overflow:hidden;text-overflow:ellipsis; font-weight: normal; color: #fff; }


@media (min-width: 768px) {
    .bbx-appCard-box{ width: 70px;height: 70px;text-align: center;margin: 5px; padding: 5px; border-radius: 6px;cursor: pointer;}
    .bbx-appCard-box i {font-size: 32px;}
    .bbx-appCard-box h6 {height: 30px; line-height: 30px; font-size: 14px;}
    }
</style>