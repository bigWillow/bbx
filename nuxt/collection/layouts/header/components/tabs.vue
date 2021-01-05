<template>
    <div class="bbx-tabs-box">
        <div class="bbx-tabs-prev"></div>
        <ul class="bbx-tabs-cont">
            <li class="bbx-tabs-item" 
            v-for="(item,index) in tabsList" 
            @click="handleTabs(index)"
            :key="index">
            <a href="javascript:void(0)" :class="navActive == index ? 'active' : ''">{{item.name}}</a></li>
        </ul>
        <div class="bbx-tabs-next"></div>
    </div>
</template>

<script>
    export default {
        name: '',
        data() {
            return {
                navActive:0,
                tabsList:[]
            }
        },
        mounted(){
            this.tabsList = this.$store.state.nav.navList
        },
        methods: {
            handleTabs(index){
                // this.navActive=
                this.$store.commit('nav/setNavActive',index)
            }
        },
        watch:{
            '$store.state.nav.navActive':function(){
                this.navActive = this.$store.state.nav.navActive
                // console.log(this.$store.state.nav.navActive)
            }
        }
    }
</script>

<style  scoped>
    .bbx-tabs-box{width: 100%; text-align: center; height: 36px;}
    .bbx-tabs-box *{ display: inline-block; font-size: 0; padding: 0;}
    .bbx-tabs-box a{font-size: 14px; padding: 0 12px; height: 36px; line-height: 36px; text-decoration: none;-webkit-transition:0.35s;}
    .bbx-tabs-box a.active{border-bottom: 1px solid #e17427;}
    @media (min-width: 768px) {
        .bbx-tabs-box{ height: 42px;}
        .bbx-tabs-box a{font-size: 16px; padding: 0 16px; height: 42px; line-height: 42px; }
    }
</style>