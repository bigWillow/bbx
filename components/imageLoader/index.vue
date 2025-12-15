<!--
 * @Author: '孙忠祥' 'szx36962@163.com'
 * @Date: 2025-12-12 11:10:27
 * @LastEditors: fang
 * @LastEditTime: 2025-12-12 16:44:33
 * @FilePath: \bbx\components\imageLoader\index.vue
 * @Description: 图片加载组件
 * szx
-->
<template>
    <transition name="fade" mode="out-in">
        <img v-if="status === 'loading'" class="img-loading" :src="loadingImg" alt="loading"/>
        <img 
        v-else-if="status === 'error'" 
        :src="defaultImg" 
        alt="fallback"
        />
        <img 
        v-else 
        :src="currentSrc" 
        alt="content"
        @load="status = 'loaded'"
        />
    </transition>
</template>

<script>
import defaultImg from '@/assets/images/jyb.png'
import loadingImg from '@/assets/images/loading.png'

export default {
  props: {
    src: String,
    loadingImg: { type: String, default: loadingImg },
    defaultImg: { type: String, default: defaultImg }
  },
  data() {
    return {
        status: 'loading', // loading | loaded | error
        currentSrc: this.loadingImg    
    };
  },
  watch: {
    src() {
      this.status = 'loading';
      this.loadImage();
    }
  },
  mounted() {
    this.loadImage();
  },
  methods: {
    async loadImage() {
      const img = new Image();
      
      img.onload = () => {
        this.status = 'loaded';
        this.currentSrc = this.src;
      };
      
      img.onerror = () => {
        this.status = 'error';
        this.currentSrc = this.errorImg;
      };
      
      img.src = this.src;
    }
  }
};
</script>

<style scoped>

img {
  object-fit: cover;
  transition: opacity 0.3s;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter, .fade-leave-to {
  opacity: 0;
}
/* loading 图片旋转动画（可选） */
.img-loading {
  animation: spin 1.2s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg) scale(0.5);
  }
  to {
    transform: rotate(360deg) scale(0.5);
  }
}
</style>