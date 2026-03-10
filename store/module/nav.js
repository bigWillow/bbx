

export default {
  namespaced: true,
  state: {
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
    }
  }
};
