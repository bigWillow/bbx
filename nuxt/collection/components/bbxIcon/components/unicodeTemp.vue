<template>
    <i class="iconfont" v-html="code" @click="_click"></i>
</template>

<script>

    export default {
        name: 'unicodeTemp',
        data() {
            return {
                glyphs:[]
            }
        },
        props:['iconName','iconCode'],
        computed: {
            /* 优先使用iconCode, 如果为空则通过iconName过滤获取code */
            code() {
                
                if(this.iconCode){
                    return this.iconCode
                }else{
                    console.log(this.glyphs)
                    // return '&#xe79a;'
                    if(this.iconName){
                        let newGlyphs = this.glyphs.filter((n)=>{
                            return this.iconName == `bbx-icon-${n.font_class}`
                        })

                        if(newGlyphs[0]){
                            return `&#x${newGlyphs[0]['unicode']};` 
                        }else{
                            return ''
                        }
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
        },
        mounted() { },
        created(){

            // 从原型取$myJson里存的iconFontJson url
            this.$axios.get(this.$myJson.iconFontJson)
                .then( (response)=> {
                    if(response.status === 200){
                        this.glyphs = response.data.glyphs;
                    }
                })
        }
    }
</script>

<style  scoped>

</style>