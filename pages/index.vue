<template>
  <div class="bbx-content">
    <nav-page></nav-page>
  </div>
</template>

<script>
import NavPage from "./navList/navPage";

export default {
  components: {
    NavPage
  },
  data() {
    return {
    };
  },
  computed: {

  },
  mounted() {

  },
  
  watch:{

  },
  methods: {

  },
};
</script>


<style lang="scss" scoped>

.bbx-content{
   height: calc(100% - 138px);
}

@media (min-width: 768px) {
  .bbx-content{
    height: calc(100% - 162px);
  }
}
</style>