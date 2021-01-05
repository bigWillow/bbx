<template>
    <i class="iconfont" @click="_click">
        <svg class="bbk-icon " aria-hidden="true">
            <use :xlink:href="`#${iconName}`"></use>
        </svg>
    </i>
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
    .bbk-icon {
       width: 1em; height: 1em;
       vertical-align: -0.15em;
       fill: currentColor;
       overflow: hidden;
    }
</style>