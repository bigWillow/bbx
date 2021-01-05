<template>
    <div>
        <div class="bbx-app-group-heard">
            {{appGroupData.name}}
        </div>
        <div class="bbx-app-group-body">
            <app-card v-for="(item,index) in appGroupData.data" :key="index" :app-card-data="item"></app-card>
        </div>
    </div>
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
        }
    }
</script>

<style scoped>
    .bbx-app-group-heard{
        height: 32px;
        line-height: 32px;
        border-bottom: 1px solid #fff;
        font-size: 14px;
    }
    .bbx-app-group-body{
        padding: 8px;
    }

    
@media (min-width: 768px) {
    .bbx-app-group-heard{
        font-size: 16px;    
        height: 38px;
        line-height: 38px;
        border-bottom: 1px solid #fff;
    }
    .bbx-app-group-body{
        padding: 20px;
    }
}
</style>