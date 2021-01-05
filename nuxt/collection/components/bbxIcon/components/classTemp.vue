<template>
    <i class="iconfont" :class="iconName" @click="_click"></i>
</template>

<script>
    export default {
        name: 'symbolTemp',
        data() {
            return {
                
            }
        },
        props:['iconName'],
        methods:{
            _click(){
                this.$emit('click')
            }
        }
    }
</script>

<style  scoped>

</style>