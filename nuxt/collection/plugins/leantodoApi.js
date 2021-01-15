
//  const AV = require('leancloud-storage');
import Vue from 'vue'
import AV from 'leancloud-storage';

AV.init({
    appId: 'K1oyriBbh1OMfMO41edK7FqE-gzGzoHsz',
    appKey: 'cr21nsSvbYdAqXXW9ubIWVMx',
    serverURL: 'https://k1oyribb.lc-cn-n1-shared.com',
    masterKey:'FIgS6Vq9EY1FkU0pKlvXVdUh'
});

Vue.prototype.$AV=AV;
//   const Todo = LC.CLASS('Todo');

// console.log(Todo,5555)
// console.log(Query, User,AV,5555)

/* 

// 声明 class
const Todo = AV.Object.extend('Todo');

// 构建对象
const todo = new Todo();

// 为属性赋值
todo.set('title',   '工程师周会1');
todo.set('content', '周二两点，全体成员1');

// 将对象保存到云端
todo.save().then((todo) => {
  // 成功保存之后，执行其他逻辑
  console.log(`保存成功。objectId：${todo.id}`);
}, (error) => {
  // 异常处理
});

 */

// const query = new AV.Query('_File');
// query.get('5ff519b7070d723c2206b88f').then((_File) => {
//   console.log(_File,8888);
// });


// query.equalTo('objectId', '5ff519b7070d723c2206b88f');
// query.find().then((students) => {
//   console.log(students,7777)
//   // students 是包含满足条件的 Student 对象的数组
// });

// const post = new AV.Object('Post');
// post.set('title', '饿了……');
// post.set('content', '中午去哪吃呢？');

// // 创建 comment
// const comment = new AV.Object('Comment');
// comment.set('content', '当然是肯德基啦！');

// // 将 post 设为 comment 的一个属性值
// comment.set('parent', post);

// // 保存 comment 会同时保存 post
// comment.save();




