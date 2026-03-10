
<template>
  <div class="bbx-box">
    <Header/>
    <Nuxt />
  </div>
</template>



<script>
import Vue from "vue"
import Header from "./header/header";


export default {
  components: {
    Header
  },
  data(){
    return{
      a_idx:0
    }
  },
  created() {
    this.getOnlineDependence();
  },
  mounted(){
  },
  methods:{
    /* 创建在线依赖代码 */
    createDom(data){
      if(!data.enable){ return}
      
      // 创建引入css
      if(data.type === 'link'){
        const _link = document.createElement('link');
        _link.type = 'text/css';
        _link.rel = 'stylesheet';
        _link.href = data.url;
        document.head.appendChild(_link);
      }
      // 创建引入script
      if(data.type === 'script'){
        const _script = document.createElement('script');
        _script.type = 'text/javascript';
        _script.src = data.url;
        document.head.appendChild(_script);
      }

      if(data.type === 'cssCode'){
         const _style = document.createElement('style');
         _style.type = 'text/css';
         _style.rel = 'stylesheet';

         try{
          //for Chrome Firefox Opera Safari
          _style .appendChild(document.createTextNode(data.code));
        }catch(ex){
          //for IE
          _style.styleSheet.cssText = data.code;
        }
        document.head.appendChild(_style);
      }

      // 在原型上设置$myJson 存储url
      if(data.type === 'json'){
        if(this.$myJson){
          Vue.prototype.$myJson[data.name] = data.url;
        }else{
          Vue.prototype.$myJson = {}
          Vue.prototype.$myJson[data.name] = data.url;
        }

        // console.log(this,this.__proto__)
      }

    },
    /* 获取在线依赖 */
    getOnlineDependence(){
      const OnlineDependence = new this.$AV.Query('OnlineDependence');
      OnlineDependence.ascending('createdAt');
      OnlineDependence.find().then((data) => {
        let OnlineDependenceArr = data.map((v,k)=>{
          return v.attributes;
        });

        OnlineDependenceArr.forEach((item,index) => {
          this.createDom(item)
        });
      });

    }
  }
}
</script>
<style>
html {
  font-family:
    'Source Sans Pro',
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    Roboto,
    'Helvetica Neue',
    Arial,
    sans-serif;
  font-size: 16px;
  word-spacing: 1px;
  -ms-text-size-adjust: 100%;
  -webkit-text-size-adjust: 100%;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  box-sizing: border-box;
}

.bbx-box{
  position: absolute;
  left: 0px;
  top: 0px;
  width: 100%;
  height: 100%;  
  overflow: hidden;
  background: radial-gradient(ellipse at center, #0a192f 0%, #000a1f 100%);
}

.bbx-box::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: 
    radial-gradient(circle at 20% 30%, rgba(118, 222, 239, 0.3) 0%, transparent 30%),
    radial-gradient(circle at 80% 70%, rgba(118, 222, 239, 0.2) 0%, transparent 40%),
    radial-gradient(circle at 40% 80%, rgba(118, 222, 239, 0.15) 0%, transparent 25%),
    radial-gradient(circle at 70% 20%, rgba(118, 222, 239, 0.1) 0%, transparent 20%);
  animation: 星云流动 20s ease-in-out infinite;
  background-size: 200% 200%;
}

.bbx-box::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    radial-gradient(2px 2px at 20px 30px, #fff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 40px 70px, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 90px 40px, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 130px 80px, #fff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 160px 120px, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 220px 90px, #fff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 260px 150px, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 320px 110px, #fff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 380px 170px, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 420px 130px, #fff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 480px 190px, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 520px 150px, #fff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 580px 210px, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 620px 170px, #fff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 680px 230px, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 720px 190px, #fff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 780px 250px, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 820px 210px, #fff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 880px 270px, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 920px 230px, #fff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 100px 200px, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 150px 250px, #fff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 200px 180px, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 250px 220px, #fff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 300px 160px, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 350px 240px, #fff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 400px 190px, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 450px 260px, #fff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 500px 210px, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 550px 280px, #fff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 600px 230px, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 650px 300px, #fff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 700px 250px, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 750px 320px, #fff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 800px 270px, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 850px 340px, #fff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 900px 290px, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 950px 360px, #fff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 1000px 310px, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 1050px 380px, #fff, rgba(0,0,0,0));
  background-repeat: repeat;
  background-size: 800px 800px;
  animation: 星星闪烁 3s ease-in-out infinite alternate;
}

@keyframes 星云流动 {
  0% {
    background-position: 0% 0%;
  }
  50% {
    background-position: 100% 100%;
  }
  100% {
    background-position: 0% 0%;
  }
}

@keyframes 星星闪烁 {
  0% {
    opacity: 0.3;
  }
  100% {
    opacity: 0.8;
  }
}


*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
}
a{text-decoration: none;}
a:focus{outline: none;}
.button--green {
  display: inline-block;
  border-radius: 4px;
  border: 1px solid #3b8070;
  color: #3b8070;
  text-decoration: none;
  padding: 10px 30px;
}

.button--green:hover {
  color: #fff;
  background-color: #3b8070;
}

.button--grey {
  display: inline-block;
  border-radius: 4px;
  border: 1px solid #35495e;
  color: #35495e;
  text-decoration: none;
  padding: 10px 30px;
  margin-left: 15px;
}

.button--grey:hover {
  color: #fff;
  background-color: #35495e;
}

#components-layout-demo-fixed .logo {
  width: 120px;
  height: 31px;
  background: rgba(255, 255, 255, 0.2);
  margin: 16px 24px 16px 0;
  float: left;
}
</style>
