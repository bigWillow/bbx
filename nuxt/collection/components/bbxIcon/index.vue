<template>
      <component 
        :is="componentName" 
        :icon-name="iconName"
        :icon-code="iconCode"
        @click="_click"
        v-if="componentName">
      </component>
</template>

<script>

    import symbolTemp from './components/symbolTemp'
    import classTemp from './components/classTemp'
    import unicodeTemp from './components/unicodeTemp'



    export default {
        name: '',
        components:{
            symbolTemp,
            classTemp,
            unicodeTemp
        },
        data() {
            return {
                componentName: `${this.iconType}Temp`
            }
        },
        props:{
            iconName:{
                type: String,
            },
            iconType:{
                type: String,
                default: 'class' //unicode class symbol
            }, 
            iconCode:{
                type: String
            }
            
        },
        methods:{
            _click(){
                this.$emit('click')
            }
        }
    }
</script>

<style  scoped>

</style>