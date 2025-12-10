
<template>
  <div class="bbx-box" @click="handleClick">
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
    handleClick(e){
        var _tag = $(e.target)
        if(_tag.is('.bbx-search-option-box')){
          return false
        }
        var a = new Array("❤ Hello", "❤ 欢迎", "❤ 光临", "❤ 百宝箱");
        var $i = $("<span/>").text(()=>{
          var _text = (_tag.contents()[0] ? _tag.contents()[0].nodeValue : null) || _tag.val() || _tag.attr('data-hover') || a[this.a_idx]
          return _text
        });
        this.a_idx = (this.a_idx + 1) % a.length;
        var x = e.pageX,
        y = e.pageY;
        $i.css({
            "z-index": 9999,
            "top": y - 10,
            "left": x,
            "position": "absolute",
            "font-weight": "bold",
            // "color": "#ff6651"
            "color": '#' + Math.random().toString(16).substr(2, 6).toUpperCase()
        }).addClass('animate__animated animate__zoomIn');
        $("body").append($i);
        $i.animate({
            "top": y - 200,
            "opacity": 0
        },
        1500,
        function() {
            $i.remove();
        });
    },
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
  background: url(~assets/images/bbx-bg-0.jpg) 0 0 no-repeat rgba(0,0,0,0.8);
  background-size: cover;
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
