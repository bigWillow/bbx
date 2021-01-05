<template>
    <i class="iconfont" v-html="code" @click="_click"></i>
</template>

<script>

    import {glyphs} from '~/assets/fonts/iconfont.json' 

    export default {
        name: 'unicodeTemp',
        data() {
            return {
            }
        },
        props:['iconName','iconCode'],
        computed: {
            /* 优先使用iconCode, 如果为空则通过iconName过滤获取code */
            code() {
                
                if(this.iconCode){
                    return this.iconCode
                }else{
                    if(this.iconName){
                        let newGlyphs = glyphs.filter((n)=>{
                            return this.iconName == `bbx-icon-${n.font_class}`
                        })
                        return `&#x${newGlyphs[0]['unicode']};` 

                    }else{
                        return ''
                    }
                }
            },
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