

export default {
  namespaced: true,
  state: {
/*     navList: [
      {
        name: "实用",
        data: [
          {
            name: "翻译",
            data: [
              {
                name: "百度翻译",
                icon: { font: "bbx-icon-baidufanyi", image: "" },
                href: "https://fanyi.baidu.com/translate"
              },
              {
                name: "腾讯翻译",
                icon: { font: "bbx-icon-tencent", image: "" },
                href: "https://fanyi.qq.com/"
              },
              {
                name: "谷歌翻译",
                icon: { font: "bbx-icon-googlefanyi", image: "" },
                href: "https://translate.google.cn/"
              },
              {
                name: "有道翻译",
                icon: { font: "bbx-icon-youdaofanyi", image: "" },
                href: "http://fanyi.youdao.com/"
              }
            ]
          },
          {
            name: "地图",
            data: [
              {
                name: "百度地图",
                icon: { font: "bbx-icon-baiduditu", image: "" },
                href: "https://map.baidu.com/"
              },
              {
                name: "高德地图",
                icon: { font: "bbx-icon-gaodeditu", image: "" },
                href: "https://ditu.amap.com/"
              },
              {
                name: "搜狗地图",
                icon: { font: "bbx-icon-sougouditu", image: "" },
                href: "http://map.sogou.com/"
              }
            ]
          }
        ]
      },
      { name: "视频", data: [
        {
          name:"在线视频",
          data:[
            {
              name: "爱奇艺",
              icon: { font: "bbx-icon-aiqiyi", image: "" },
              href: "https://www.iqiyi.com/"
            },
            {
              name: "腾讯视频",
              icon: { font: "bbx-icon-tengxunshipin", image: "" },
              href: "https://v.qq.com/"
            },
            {
              name: "优酷视频",
              icon: { font: "bbx-icon-youku", image: "" },
              href: "https://www.youku.com/"
            },
          ]
        }
      ] },
      { name: "工具", data: [] },
      { name: "前端", data: [
        {
          name:"VUE",
          data:[
            {
              name: "VUE",
              icon: { font: "bbx-icon-Vue", image: "" },
              href: "https://cn.vuejs.org/"
            },
            {
              name: "VUE3.0",
              icon: { font: "bbx-icon-Vue", image: "" },
              href: "https://v3.vuejs.org/"
            },
            {
              name: "nuxt",
              icon: { font: "bbx-icon-nuxt", image: "" },
              href: "https://www.nuxtjs.cn/"
            },
            {
              name: "Iview ui",
              icon: { font: "bbx-icon-iview", image: "" },
              href: "https://www.iviewui.com/"
            },
            {
              name: "Element ui",
              icon: { font: "bbx-icon-element", image: "" },
              href: "https://element.eleme.cn/"
            },
            {
              name: "Vuetify ui",
              icon: { font: "bbx-icon-vuetifyjs", image: "" },
              href: "https://dev.vuetifyjs.com/"
            },
            {
              name: "Quasar ui",
              icon: { font: "bbx-icon-quasar", image: "" },
              href: "https://quasar.dev/"
            },
            {
              name: "Ant ui",
              icon: { font: "bbx-icon-antd", image: "" },
              href: "https://www.antdv.com/"
            },
            {
              name: "Vant ui",
              icon: { font: "bbx-icon-vant", image: "" },
              href: "https://youzan.github.io/vant/"
            },
          ]
        },
        {
          name:"图标",
          data:[
            {
              name: "Iconfont",
              icon: { font: "bbx-icon-iconfont", image: "" },
              href: "https://www.iconfont.cn/"
            },
            {
              name: "Fontawesome",
              icon: { font: "bbx-icon-font-awesome", image: "" },
              href: "https://fontawesome.dashgame.com/"
            },
            {
              name: "Material",
              icon: { font: "bbx-icon-material-design", image: "" },
              href: "https://pictogrammers.github.io/@mdi/font/4.9.95/"
            },
          ]
        }
      ] },
      { name: "收藏", data: [] }
    ], */
    navList:[],
    navActive: 0
  },
  getters: {},
  mutations: {
    setNavActive(state, newData) {
      state.navActive = newData;
    },
    setNavList(state, newData) {
      state.navList = newData;
      // console.log(state, newData)
    },
    getNavListData(state, newData) {
      return state.navList;
    },
    getAppList(state,_this){

      let _navActive = state.navActive;
      let _navList = JSON.parse(JSON.stringify(state.navList));
      let _activeNavList = _navList[_navActive];

      let corrIds = _activeNavList.correlationIds;

      if( 
        _activeNavList &&         //当前列表是否存在
        !_activeNavList.data &&   //当前列表data不存在
        corrIds &&                //是否有关联子表
        corrIds.length            //关联子表是否存在
        ){
        _activeNavList.data = [];

        const AppList = new _this.$AV.Query('AppList');
        AppList.containedIn('objectId', corrIds);
        AppList.ascending('createdAt');
        AppList.find().then((data) => {
          let AppClassArr = data.map((v,k)=>{
            return v.attributes;
          })

          _activeNavList.data = AppClassArr;
          state.navList = JSON.parse(JSON.stringify(_navList));

          // 遍历请求appClass
          AppClassArr.forEach((appList,index) => {
            let appListCorrIds = appList.correlationIds;
            if(
              appList &&
              !appList.data &&
              appListCorrIds &&
              appListCorrIds.length 
              ){
                appList.data = [];
                const AppClass = new _this.$AV.Query('AppClass');
                AppClass.containedIn('objectId', appListCorrIds);
                AppClass.ascending('createdAt');
                AppClass.find().then((data) => {
                  let AppClassArr = data.map((v,k)=>{
                    return v.attributes;
                  });
                  appList.data = AppClassArr;
                  state.navList = JSON.parse(JSON.stringify(_navList));
                });

            }else{
              state.navList = JSON.parse(JSON.stringify(_navList));
            }
          });
       });
      }
    }
  },
  actions: {
    
    getNavList({ commit ,state },_this) {
      // console.log(commit,_this)
      const NavList = new _this.$AV.Query('NavList');

      NavList.ascending('createdAt');
      NavList.find().then((data) => {
        let NavListArr = data.map((v,k)=>{
          return v.attributes;
        })
        //  console.log(NavListArr)
         commit("setNavList", NavListArr);
        
        //  if(state.navActive === 0){
          //  console.log(9999999999)
           commit("getAppList", _this);
        //  }
        //  console.log(state.getAppList,111111111,commit)
     })
    },
    getAppList({ commit },_this){

    }
  }
};
