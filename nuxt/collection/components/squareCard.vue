<template>
    <div class="square-card">
        <div class="square-card-box">
            <div class="square-card-cont" :class="classObject">
                <slot></slot>
            </div>
        </div>
    </div>
</template>

<script>
    export default {
        name: '',
        data() {
            return {
                classObject:{
                    'square-card-border-default': this.border,
                    'square-card-radius-default': this.radius,
                    ...this.contClass
                }
            }
        },
        props:{
            border:{
                type: Boolean,
                default: false
            },
            radius:{
                type:Boolean,
                default: false
            },
            padding:{
                type:Boolean,
                default: false
            },
            contClass:[]
        }
    }
</script>

<style scoped>
    .square-card{ width:100%;}
    .square-card-box{width: 100%;padding-bottom: 100%;position: relative;}
    .square-card-cont{ position: absolute; width: 100%; height: 100%;}
    .square-card-border-default{border:solid 1px #e3e3e3;}
    .square-card-radius-default{border-radius:6px;}
</style>