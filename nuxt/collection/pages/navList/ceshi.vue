<template>
    <div>
        <div>
            <button @click="saveText">保存text文件</button>
            <button @click="glTodo">关联Todo</button>
            <button @click="getGlwj">获取关联文件</button>
        </div>
        <br>
        <div>
            <button @click="gLcx">关联关系查询</button>
        </div>
        <div>
            <button @click="getAppClass">获取AppClass</button>
        </div>
    </div>
</template>

<script>
    export default {
        name: '',
        data() {
            return {
                
            }
        },
        methods:{
            saveText(){
                const data = [0x4c, 0x65, 0x61, 0x6e, 0x43, 0x6c, 0x6f, 0x75, 0x64];
                const file = new this.$AV.File('resume.txt', data);
                file.save({ keepFileName: true }).then((file) => {
                console.log(file.url); // https://your-file-domain/5112b94e0536e995741c/resume.txt
                }, (error) => {
                // 保存失败，可能是文件无法被读取，或者上传过程中出现问题
                });
            },
            glTodo(){
                const data = [0x4c, 0x65, 0x61, 0x6e, 0x43, 0x6c, 0x6f, 0x75, 0x64];
                const file = new this.$AV.File('resume.txt', data);
                file.save({ keepFileName: true }).then((file) => {
                console.log(file.url); // https://your-file-domain/5112b94e0536e995741c/resume.txt
                }, (error) => {
                // 保存失败，可能是文件无法被读取，或者上传过程中出现问题
                });

                const Todo = this.$AV.Object.extend('Todo');
                const todo = new Todo();

                todo.set('title', '买蛋糕');
                // attachments 是一个 Array 属性
                todo.add('attachments', file);
                todo.save();
            },
            getGlwj(){
                // 获取同一标题且包含附件的 todo
                const query = new this.$AV.Query('Todo');
                query.equalTo('title', '买蛋糕');
                query.exists('attachments');

                // 同时获取附件中的文件
                query.include('attachments');

                query.find().then((todos) => {

                    todos.forEach((todo) => {
                        // 获取每个 todo 的 attachments 数组
                        const attachments = todo.get('attachments');
                        attachments.forEach((attachment) => {
                        // 每个附件都是一个 AV.File 实例
                        console.log(`附件 URL：${attachment.get('url')}`);
                        });
                    });
                });
            },
            gLcx(){
                const post = this.$AV.Object.createWithoutData('Post', '5ff7ca675d6b3709894d6f5e');
                const query = new this.$AV.Query('Comment');
                query.equalTo('post', post);
                query.find().then((comments) => {
                    console.log(comments)
                // comments 包含与 post 相关联的评论
                });
            },
            getAppClass(){
                 const query = new this.$AV.Query('AppClass');

                 query.find().then((data) => {

                    console.log(data)
                 })

            }

        }
    }
</script>

<style lang="scss" scoped>
    
</style>