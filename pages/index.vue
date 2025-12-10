<template>
  <div class="bbx-content">
    <nav-page></nav-page>
    <!-- <ce-shi></ce-shi> -->
  </div>
</template>

<script>
import NavPage from "./navList/navPage";
import CeShi from "./navList/ceshi";

export default {
  components: {
    NavPage,
    CeShi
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