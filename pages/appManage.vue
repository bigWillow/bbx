<template>
  <div class="app-manage" v-if="isAuthenticated">
    <div class="app-manage-content">
      <Tabs v-model="activeTab" style="color: #fff;">
        <!-- 应用导航 Tab -->
        <TabPane label="应用导航" name="nav">
          <div class="tab-content">
            <div class="search-box">
              <Form inline label-position="left">
                <FormItem label="导航名称" :label-width="80">
                  <Input v-model="navSearchForm.name" placeholder="导航名称" style="width: 200px;" size="small" />
                </FormItem>
                <FormItem>
                  <Button type="primary" @click="searchNav" size="small">查询</Button>
                </FormItem>
                <FormItem>
                  <Button @click="resetNavSearch" size="small">重置</Button>
                </FormItem>
                <FormItem>
                  <Button type="success" @click="showNavAddModal" size="small">新增导航</Button>
                </FormItem>
              </Form>
            </div>
            <Table 
              :columns="navColumns" 
              :data="navList" 
              border 
              row-key="id"
              size="small"
              :max-height="windowHeight - 380"
            >
              <template slot-scope="{ row }" slot="action">
                <Button type="primary" size="small" @click="showNavEditModal(row)">编辑</Button>
                <Button type="error" size="small" @click="deleteNav(row.id)">删除</Button>
              </template>
            </Table>
          </div>
        </TabPane>
        
        <!-- 应用分类 Tab -->
        <TabPane label="应用分类" name="category">
          <div class="tab-content">
            <div class="search-box">
              <Form inline label-position="left">
                <FormItem label="分类名称" :label-width="80">
                  <Input v-model="categorySearchForm.name" placeholder="分类名称" style="width: 200px;" size="small" />
                </FormItem>
                <FormItem>
                  <Button type="primary" @click="searchCategory" size="small">查询</Button>
                </FormItem>
                <FormItem>
                  <Button @click="resetCategorySearch" size="small">重置</Button>
                </FormItem>
                <FormItem>
                  <Button type="success" @click="showCategoryAddModal" size="small">新增分类</Button>
                </FormItem>
              </Form>
            </div>
            <Table 
              :columns="categoryColumns" 
              :data="categoryList" 
              border 
              row-key="id"
              size="small"
              :max-height="windowHeight - 380"
            >
              <template slot-scope="{ row }" slot="action">
                <Button type="primary" size="small" @click="showCategoryEditModal(row)">编辑</Button>
                <Button type="error" size="small" @click="deleteCategory(row.id)">删除</Button>
              </template>
            </Table>
          </div>
        </TabPane>
        
        <!-- 应用列表 Tab -->
        <TabPane label="应用列表" name="app">
          <div class="tab-content">
            <div class="search-box">
              <Form inline label-position="left">
                <FormItem label="应用名称" :label-width="80">
                  <Input v-model="appSearchForm.name" placeholder="应用名称" style="width: 200px;" size="small" />
                </FormItem>
                <FormItem>
                  <Button type="primary" @click="searchApp" size="small">查询</Button>
                </FormItem>
                <FormItem>
                  <Button @click="resetAppSearch" size="small">重置</Button>
                </FormItem>
                <FormItem>
                  <Button type="success" @click="showAppAddModal" size="small">新增应用</Button>
                </FormItem>
              </Form>
            </div>
            <Table 
              :columns="appColumns" 
              :data="appList" 
              border 
              row-key="id"
              size="small"
              :max-height="windowHeight - 380"
            >
              <template slot-scope="{ row }" slot="action">
                <Button type="primary" size="small" @click="showAppEditModal(row)">编辑</Button>
                <Button type="error" size="small" @click="deleteApp(row.id)">删除</Button>
              </template>
            </Table>
          </div>
        </TabPane>
      </Tabs>
    </div>
    
    <!-- 新增/编辑弹窗 -->
    <Modal v-model="modalVisible" :title="modalTitle" width="600">
      <Form :model="form" :rules="rules" ref="form">
        <!-- 导航表单 -->
        <div v-if="activeTab === 'nav'">
          <FormItem label="导航名称" prop="name" :label-width="80">
            <Input v-model="form.name" placeholder="请输入导航名称" size="small" />
          </FormItem>
          <FormItem label="关联分类" prop="correlationIds" :label-width="80">
            <Select v-model="form.correlationIds" multiple placeholder="选择关联分类" size="small">
              <Option v-for="item in categoryList" :key="item.id" :value="item.id">{{ item.name }}</Option>
            </Select>
          </FormItem>
        </div>
        
        <!-- 分类表单 -->
        <div v-else-if="activeTab === 'category'">
          <FormItem label="分类名称" prop="name" :label-width="80">
            <Input v-model="form.name" placeholder="请输入分类名称" size="small" />
          </FormItem>
          <FormItem label="关联应用" prop="correlationIds" :label-width="80">
            <Select v-model="form.correlationIds" multiple placeholder="选择关联应用" size="small">
              <Option v-for="item in appList" :key="item.id" :value="item.id">{{ item.name }}</Option>
            </Select>
          </FormItem>
        </div>
        
        <!-- 应用表单 -->
        <div v-else-if="activeTab === 'app'">
          <FormItem label="应用名称" prop="name" :label-width="80">
            <Input v-model="form.name" placeholder="请输入应用名称" size="small" />
          </FormItem>
          <FormItem label="字体图标" prop="iconFont" :label-width="80">
            <Input v-model="form.iconFont" placeholder="请输入图标类名" size="small" />
          </FormItem>
          <FormItem label="图片图标" prop="iconImage" :label-width="80">
            <Input v-model="form.iconImage" placeholder="请输入图片URL" size="small" />
          </FormItem>
          <FormItem label="应用链接" prop="href" :label-width="80">
            <Input v-model="form.href" placeholder="请输入应用链接" size="small" />
          </FormItem>
          <FormItem label="关联链接" :label-width="80">
            <div v-for="(link, index) in form.linkList" :key="index" style="display: flex; align-items: center; margin-bottom: 8px;">
              <Input v-model="link.icon" placeholder="图标类名" style="width: 120px; margin-right: 8px;" size="small" />
              <Input v-model="link.name" placeholder="链接名称" style="width: 120px; margin-right: 8px;" size="small" />
              <Input v-model="link.href" placeholder="链接地址" style="flex: 1; margin-right: 8px;" size="small" />
              <Button type="error" size="small" @click="removeLink(index)">删除</Button>
            </div>
            <Button type="dashed" @click="addLink" size="small">添加链接</Button>
          </FormItem>
          <FormItem label="应用描述" :label-width="80">
            <Input type="textarea" v-model="form.description" placeholder="请输入应用描述" size="small" />
          </FormItem>
        </div>
      </Form>
      <div slot="footer">
        <Button @click="modalVisible = false" size="small">取消</Button>
        <Button type="primary" @click="submitForm" size="small">确定</Button>
      </div>
    </Modal>
  </div>
  
  <!-- 密码输入弹窗 -->
  <div v-else class="password-modal-container">
    <Modal v-model="passwordModalVisible" title="请输入管理密码" width="400" :mask-closable="false">
      <Form :model="passwordForm" :rules="passwordRules" ref="passwordForm">
        <FormItem label="密码" prop="password">
          <Input type="password" v-model="passwordForm.password" placeholder="请输入密码" size="small" />
        </FormItem>
      </Form>
      <div slot="footer">
        <Button type="primary" @click="verifyPassword" size="small">确定</Button>
      </div>
    </Modal>
  </div>
</template>

<script>
import ImageLoader from "@/components/imageLoader";
import { Modal, Form, FormItem, Input, Button } from 'view-design';
import 'view-design/dist/styles/iview.css';

export default {
  components: { ImageLoader, Modal, Form, FormItem, Input, Button },
  data() {
    return {
      isAuthenticated: false,
      passwordModalVisible: true,
      passwordForm: {
        password: ''
      },
      passwordRules: {
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' }
        ]
      },
      windowHeight: 0,
      activeTab: 'nav',
      typeOptions: [
        { value: 'translate', label: '翻译' },
        { value: 'map', label: '地图' },
        { value: 'video', label: '视频' },
        { value: 'tool', label: '工具' },
        { value: 'frontend', label: '前端' },
        { value: 'collect', label: '收藏' }
      ],
      // 导航相关
      navColumns: [
        {
          title: '导航名称',
          key: 'name'
        },
        {
          title: '关联分类',
          key: 'correlationIds',
          render: (h, params) => {
            if (params.row.correlationIds && params.row.correlationIds.length > 0) {
              const categories = this.categoryList.filter(item => params.row.correlationIds.includes(item.id));
              if (categories.length > 0) {
                return h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '8px' } },
                  categories.map(cat => h('Tag', {}, cat.name))
                );
              }
            }
            return h('span', '无');
          }
        },
        {
          title: '操作',
          slot: 'action',
          width: 150
        }
      ],
      navList: [],
      navSearchForm: {
        name: ''
      },
      // 分类相关
      categoryColumns: [
        {
          title: '分类名称',
          key: 'name'
        },

        {
          title: '关联应用',
          key: 'correlationIds',
          render: (h, params) => {
            if (params.row.correlationIds && params.row.correlationIds.length > 0) {
              const apps = this.appList.filter(item => params.row.correlationIds.includes(item.id));
              if (apps.length > 0) {
                return h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '8px' } },
                  apps.map(app => h('Tag', {}, app.name))
                );
              }
            }
            return h('span', '无');
          }
        },
        {
          title: '操作',
          slot: 'action',
          width: 150
        }
      ],
      categoryList: [],
      categorySearchForm: {
        name: ''
      },
      // 应用相关
      appColumns: [
        {
          title: '应用名称',
          key: 'name'
        },
        {
          title: '应用图标',
          key: 'icon',
          render: (h, params) => {
            if (params.row.iconFont) {
              return h('bbx-icon', {
                props: {
                  iconName: params.row.iconFont,
                  iconType: 'symbol'
                },
                style: { fontSize: '24px' }
              });
            } else if (params.row.iconImage) {
              return h('ImageLoader', {
                props: {
                  src: params.row.iconImage
                },
                style: { width: '24px', height: '24px' }
              });
            }
            return h('span', '无');
          }
        },
        {
          title: '应用链接',
          key: 'href',
          render: (h, params) => {
            return h('a', {
              attrs: {
                href: params.row.href,
                target: '_blank'
              }
            }, params.row.href);
          }
        },
        {
          title: '关联链接',
          key: 'linkList',
          render: (h, params) => {
            if (params.row.linkList && params.row.linkList.length > 0) {
              return h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '8px' } },
                params.row.linkList.map(link => h('Tag', {}, [
                  h('bbx-icon', {
                    props: {
                      iconName: link.icon ? link.icon : 'bbx-icon-link',
                      iconType: 'symbol'
                    },
                    style: { marginRight: '4px' }
                  }),
                  link.name
                ]))
              );
            }
            return h('span', '无');
          }
        },
        {
          title: '操作',
          slot: 'action',
          width: 150
        }
      ],
      appList: [],
      appSearchForm: {
        name: '',
        type: '',
        categoryId: ''
      },
      // 弹窗相关
      modalVisible: false,
      modalTitle: '',
      form: {
        id: '',
        name: '',
        correlationIds: [],
        iconFont: '',
        iconImage: '',
        href: '',
        linkList: [],
        description: ''
      },
      rules: {
        name: [
          { required: true, message: '请输入名称', trigger: 'blur' }
        ],
        href: [
          { required: true, message: '请输入应用链接', trigger: 'blur' },
          { type: 'url', message: '请输入正确的URL格式', trigger: 'blur' }
        ]
      }
    };
  },
  created() {
    // 初始化时设置isAuthenticated为false
    this.isAuthenticated = false;
    // 检查认证状态
    this.checkAuthentication();
  },
  mounted() {
    // 确保在客户端环境中执行
    if (process.client) {
      // 初始化窗口高度
      this.windowHeight = window.innerHeight;
      // 监听窗口大小变化
      window.addEventListener('resize', () => {
        this.windowHeight = window.innerHeight;
      });
      // 检查URL参数，用于测试
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('test') === 'true') {
        this.isAuthenticated = true;
        this.loadAllData();
      }
    }
  },
  methods: {
    // 检查认证状态
    checkAuthentication() {
      // 只在浏览器环境中检查认证状态
      if (process.client) {
        const todayKey = 'auth_pw';
        
        console.log('检查认证状态，键:', todayKey);
        const authStatus = localStorage.getItem(todayKey);
        console.log('认证状态:', authStatus);
        if (authStatus === 'true') {
          console.log('认证通过，设置isAuthenticated为true');
          this.isAuthenticated = true;
          this.$nextTick(()=>{
            this.loadAllData();
          })
        } else {
          console.log('认证未通过，保持isAuthenticated为false');
        }
      }
    },
    // 验证密码
    verifyPassword() {
      this.$refs.passwordForm.validate(valid => {
        if (valid) {
          // 获取今日日期，格式为YYYYMMDD
          const today = new Date();
          const year = today.getFullYear();
          const month = String(today.getMonth() + 1).padStart(2, '0');
          const day = String(today.getDate()).padStart(2, '0');
          const todayPassword = `${year}${month}${day}`;
          const todayKey = 'auth_pw';
          
          console.log('输入的密码:', this.passwordForm.password);
          console.log('正确的密码:', todayPassword);
          console.log('localStorage键:', todayKey);
          
          if (this.passwordForm.password === todayPassword) {
            // 密码正确，设置认证状态并缓存
            console.log('密码正确，设置isAuthenticated为true');
            this.passwordModalVisible = false;
            if (process.client) {
              localStorage.setItem(todayKey, 'true');
              console.log('已设置localStorage:', todayKey);
            }
            console.log('准备加载数据');
            this.$nextTick(()=>{
              this.isAuthenticated = true;
              console.log('设置isAuthenticated为true后，准备加载数据');
              this.loadAllData();
              console.log('数据加载完成');
              // 刷新当前页面
              console.log('刷新当前页面');
              window.location.reload();
            })
          } else {
            // 密码错误，提示用户
            console.log('密码错误');
            this.$Message.error('今日动态密码错误，请核实');
          }
        } else {
          console.log('请输入密码');
          this.$Message.error('请输入密码');
        }
      });
    },
    // 加载所有数据
    loadAllData() {
      console.log('开始加载数据');
      console.log('this.$AV:', this.$AV);
      this.getNavList();
      this.getCategoryList();
      this.getAppList();
    },
    
    // 导航相关方法
    getNavList() {
      console.log('开始获取导航列表');
      if (!this.$AV) {
        console.error('this.$AV 未定义');
        this.$Message.error('AV对象未初始化');
        return;
      }
      try {
        const NavList = new this.$AV.Query('NavList');
        NavList.descending('createdAt');
        console.log('执行NavList查询');
        NavList.find().then((data) => {
          console.log('获取导航列表成功:', data);
          this.navList = data.map((v, k) => {
            const attrs = v.attributes;
            return {
              id: v.id,
              name: attrs.name,
              ...attrs
            };
          });
          console.log('导航列表数据:', this.navList);
        }).catch((error) => {
          console.error('获取 NavList 失败:', error);
          this.$Message.error('获取导航列表失败');
        });
      } catch (error) {
        console.error('获取导航列表异常:', error);
        this.$Message.error('获取导航列表异常');
      }
    },
    searchNav() {
      const NavList = new this.$AV.Query('NavList');
      if (this.navSearchForm.name) {
        NavList.contains('name', this.navSearchForm.name);
      }
      NavList.descending('createdAt');
      NavList.find().then((data) => {
        this.navList = data.map((v, k) => {
          const attrs = v.attributes;
          return {
            id: v.id,
            name: attrs.name,
            ...attrs
          };
        });
      }).catch((error) => {
        console.error('搜索导航失败:', error);
        this.$Message.error('搜索导航失败');
      });
    },
    resetNavSearch() {
      this.navSearchForm = {
        name: ''
      };
      this.getNavList();
    },
    showNavAddModal() {
      this.modalTitle = '新增导航';
      this.form = {
        id: '',
        name: '',
        correlationIds: []
      };
      this.modalVisible = true;
    },
    showNavEditModal(row) {
      this.modalTitle = '编辑导航';
      this.form = { ...row };
      this.modalVisible = true;
    },
    deleteNav(id) {
      this.$Modal.confirm({
        title: '确认删除',
        content: '确定要删除这个导航吗？',
        onOk: () => {
          const NavList = this.$AV.Object.createWithoutData('NavList', id);
          NavList.destroy({ useMasterKey: true }).then(() => {
            this.getNavList();
            this.$Message.success('删除成功');
          }).catch((error) => {
            console.error('删除导航失败:', error);
            this.$Message.error('删除导航失败');
          });
        }
      });
    },
    
    // 分类相关方法
    getCategoryList() {
      const AppList = new this.$AV.Query('AppList');
      AppList.descending('createdAt');
      AppList.find().then((data) => {
        this.categoryList = data.map((v, k) => {
          const attrs = v.attributes;
          return {
            id: v.id,
            name: attrs.name,
            ...attrs
          };
        });
      }).catch((error) => {
        console.error('获取 AppList 失败:', error);
        this.$Message.error('获取分类列表失败');
      });
    },
    searchCategory() {
      const AppList = new this.$AV.Query('AppList');
      if (this.categorySearchForm.name) {
        AppList.contains('name', this.categorySearchForm.name);
      }
      AppList.descending('createdAt');
      AppList.find().then((data) => {
        this.categoryList = data.map((v, k) => {
          const attrs = v.attributes;
          return {
            id: v.id,
            name: attrs.name,
            ...attrs
          };
        });
      }).catch((error) => {
        console.error('搜索分类失败:', error);
        this.$Message.error('搜索分类失败');
      });
    },
    resetCategorySearch() {
      this.categorySearchForm = {
        name: ''
      };
      this.getCategoryList();
    },
    showCategoryAddModal() {
      this.modalTitle = '新增分类';
      this.form = {
        id: '',
        name: '',
        correlationIds: []
      };
      this.modalVisible = true;
    },
    showCategoryEditModal(row) {
      this.modalTitle = '编辑分类';
      this.form = { ...row };
      this.modalVisible = true;
    },
    deleteCategory(id) {
      this.$Modal.confirm({
        title: '确认删除',
        content: '确定要删除这个分类吗？',
        onOk: () => {
          const AppList = this.$AV.Object.createWithoutData('AppList', id);
          AppList.destroy({ useMasterKey: true }).then(() => {
            this.getCategoryList();
            this.$Message.success('删除成功');
          }).catch((error) => {
            console.error('删除分类失败:', error);
            this.$Message.error('删除分类失败');
          });
        }
      });
    },
    
    // 应用相关方法
    getAppList() {
      const AppClass = new this.$AV.Query('AppClass');
      AppClass.descending('createdAt');
      AppClass.find().then((data) => {
        this.appList = data.map((v, k) => {
          const attrs = v.attributes;
          return {
            id: v.id,
            name: attrs.name,
            iconFont: attrs.iconFont,
            iconImage: attrs.iconImage,
            href: attrs.href,
            linkList: attrs.linkList || [],
            description: attrs.description
          };
        });
      }).catch((error) => {
        console.error('获取 AppClass 失败:', error);
        this.$Message.error('获取应用列表失败');
      });
    },
    searchApp() {
      const AppClass = new this.$AV.Query('AppClass');
      if (this.appSearchForm.name) {
        AppClass.contains('name', this.appSearchForm.name);
      }
      AppClass.descending('createdAt');
      AppClass.find().then((data) => {
        this.appList = data.map((v, k) => {
          const attrs = v.attributes;
          return {
            id: v.id,
            name: attrs.name,
            iconFont: attrs.iconFont,
            iconImage: attrs.iconImage,
            href: attrs.href,
            linkList: attrs.linkList || [],
            description: attrs.description
          };
        });
      }).catch((error) => {
        console.error('搜索应用失败:', error);
        this.$Message.error('搜索应用失败');
      });
    },
    resetAppSearch() {
      this.appSearchForm = {
        name: ''
      };
      this.getAppList();
    },
    showAppAddModal() {
      this.modalTitle = '新增应用';
      this.form = {
        id: '',
        name: '',
        iconFont: '',
        iconImage: '',
        href: '',
        linkList: [],
        description: ''
      };
      this.modalVisible = true;
    },
    
    // 关联链接操作方法
    addLink() {
      this.form.linkList.push({ icon: '', name: '', href: '' });
    },
    removeLink(index) {
      this.form.linkList.splice(index, 1);
    },
    showAppEditModal(row) {
      this.modalTitle = '编辑应用';
      this.form = { ...row };
      this.modalVisible = true;
    },
    deleteApp(id) {
      this.$Modal.confirm({
        title: '确认删除',
        content: '确定要删除这个应用吗？',
        onOk: () => {
          const AppClass = this.$AV.Object.createWithoutData('AppClass', id);
          AppClass.destroy({ useMasterKey: true }).then(() => {
            this.getAppList();
            this.$Message.success('删除成功');
          }).catch((error) => {
            console.error('删除应用失败:', error);
            this.$Message.error('删除应用失败');
          });
        }
      });
    },
    
    // 提交表单
    submitForm() {
      this.$refs.form.validate(valid => {
        if (valid) {
          if (this.activeTab === 'nav') {
            // 导航操作
            if (this.form.id) {
              // 编辑
              const NavList = this.$AV.Object.createWithoutData('NavList', this.form.id);
              NavList.set('name', this.form.name);
              NavList.set('correlationIds', this.form.correlationIds);
              NavList.save(null, { useMasterKey: true }).then(() => {
                this.getNavList();
                this.modalVisible = false;
                this.$Message.success('编辑成功');
              }).catch((error) => {
                console.error('编辑导航失败:', error);
                this.$Message.error('编辑导航失败');
              });
            } else {
              // 新增
              const NavList = new this.$AV.Object('NavList');
              NavList.set('name', this.form.name);
              NavList.set('correlationIds', this.form.correlationIds);
              NavList.save(null, { useMasterKey: true }).then(() => {
                this.getNavList();
                this.modalVisible = false;
                this.$Message.success('新增成功');
              }).catch((error) => {
                console.error('新增导航失败:', error);
                this.$Message.error('新增导航失败');
              });
            }
          } else if (this.activeTab === 'category') {
            // 分类操作
            if (this.form.id) {
              // 编辑
              const AppList = this.$AV.Object.createWithoutData('AppList', this.form.id);
              AppList.set('name', this.form.name);
              AppList.set('correlationIds', this.form.correlationIds);
              AppList.save(null, { useMasterKey: true }).then(() => {
                this.getCategoryList();
                this.modalVisible = false;
                this.$Message.success('编辑成功');
              }).catch((error) => {
                console.error('编辑分类失败:', error);
                this.$Message.error('编辑分类失败');
              });
            } else {
              // 新增
              const AppList = new this.$AV.Object('AppList');
              AppList.set('name', this.form.name);
              AppList.set('correlationIds', this.form.correlationIds);
              AppList.save(null, { useMasterKey: true }).then(() => {
                this.getCategoryList();
                this.modalVisible = false;
                this.$Message.success('新增成功');
              }).catch((error) => {
                console.error('新增分类失败:', error);
                this.$Message.error('新增分类失败');
              });
            }
          } else if (this.activeTab === 'app') {
            // 应用操作
            if (this.form.id) {
              // 编辑
              const AppClass = this.$AV.Object.createWithoutData('AppClass', this.form.id);
              AppClass.set('name', this.form.name);
              AppClass.set('iconFont', this.form.iconFont);
              AppClass.set('iconImage', this.form.iconImage);
              AppClass.set('href', this.form.href);
              AppClass.set('linkList', this.form.linkList);
              AppClass.set('description', this.form.description);
              AppClass.save(null, { useMasterKey: true }).then(() => {
                this.getAppList();
                this.modalVisible = false;
                this.$Message.success('编辑成功');
              }).catch((error) => {
                console.error('编辑应用失败:', error);
                this.$Message.error('编辑应用失败');
              });
            } else {
              // 新增
              const AppClass = new this.$AV.Object('AppClass');
              AppClass.set('name', this.form.name);
              AppClass.set('iconFont', this.form.iconFont);
              AppClass.set('iconImage', this.form.iconImage);
              AppClass.set('href', this.form.href);
              AppClass.set('linkList', this.form.linkList);
              AppClass.set('description', this.form.description);
              AppClass.save(null, { useMasterKey: true }).then(() => {
                this.getAppList();
                this.modalVisible = false;
                this.$Message.success('新增成功');
              }).catch((error) => {
                console.error('新增应用失败:', error);
                this.$Message.error('新增应用失败');
              });
            }
          }
        } else {
          this.$Message.error('请填写必填项');
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.app-manage {
  padding: 20px;
  height: 100%;
  overflow-y: auto;
  position: relative;
  z-index: 10;
  
  .app-manage-header {
    margin-bottom: 20px;
    
    h1 {
      font-size: 24px;
      margin: 0;
      color: #fff;
    }
  }
  
  .app-manage-content {
    background: rgba(255, 255, 255, 0.1);
    padding: 20px;
    border-radius: 8px;
    
    .tab-content {
  
      .search-box {
        background: rgba(255, 255, 255, 0.05);
        padding: 15px;
        border-radius: 6px;
        margin-bottom: 20px;
      }
      .ivu-form-item{
        margin-bottom: 0;
      }
      
      // 深色主题表格样式
      :deep(.ivu-table) {
        background: transparent;
        border-color: rgba(255, 255, 255, 0.1);
        
        .ivu-table-header th {
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
          border-color: rgba(255, 255, 255, 0.1);
        }
        
        .ivu-table-body {
          color: #e0e0e0;
        }
        
        .ivu-table-row {
          background: transparent;
          border-color: rgba(255, 255, 255, 0.05);
          
          &:hover {
            background: rgba(255, 255, 255, 0.08);
          }
        }

        td {
          background-color: transparent;
          transition: background-color .2s ease-in-out;
        }
        
        .ivu-table-stripe .ivu-table-row-even {
          background: rgba(255, 255, 255, 0.03);
        }
      }
      
      // 深色主题表单样式
      :deep(.ivu-form) {
        .ivu-form-item-label {
          color: #e0e0e0;
        }
        
        .ivu-input,
        .ivu-select,
        .ivu-select-dropdown {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.2);
          color: #e0e0e0;
          
          &:focus {
            border-color: #1890ff;
          }
        }
        
        .ivu-select-dropdown {
          background: rgba(30, 30, 30, 0.95);
          border-color: rgba(255, 255, 255, 0.1);
          
          .ivu-select-item {
            color: #e0e0e0;
            
            &:hover {
              background: rgba(255, 255, 255, 0.1);
            }
            
            &.ivu-select-item-selected {
              background: rgba(24, 144, 255, 0.2);
            }
          }
        }
      }
      
      // Tab页签样式
      .app-manage-content {
        .ivu-tabs {
          .ivu-tabs-bar {
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          }
          
          .ivu-tabs-nav {
            .ivu-tabs-tab {
              color: #fff !important;
              
              &:hover {
                color: #fff !important;
              }
              
              &.ivu-tabs-tab-active {
                color: #fff !important;
              }
            }
          }
          
          .ivu-tabs-ink-bar {
            background-color: #fff !important;
          }
        }
      }
    }
  }
  
  // 深色主题弹窗样式
  :deep(.ivu-modal) {
    .ivu-modal-header {
      background: rgba(30, 30, 30, 0.95);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      
      .ivu-modal-title {
        color: #fff;
      }
    }
    
    .ivu-modal-body {
      background: rgba(20, 20, 20, 0.95);
      color: #e0e0e0;
    }
    
    .ivu-modal-footer {
      background: rgba(30, 30, 30, 0.95);
      border-top: 1px solid rgba(255, 255, 255, 0.1);
    }
  }
}
</style>