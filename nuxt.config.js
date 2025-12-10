export default {
  // GitLab Pages 部署相关配置
  target: 'static', // 静态站点模式
  
  // 路由基础路径配置
  router: {
    base: process.env.NODE_ENV === 'production' ? '/projectPortfolio/' : '/',
    trailingSlash: true, // 添加尾部斜杠，避免路径问题
  },
  
  // 全局页面头部
  head: {
    title: '百宝箱',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: '百宝箱，这一个页面收集宝箱' },
      { hid: 'keywords', name: 'keywords', content: '百宝箱，一丝心情，bigWill,szx36962' },
      { hid: 'robots', name: 'robots', content: 'all' },
      { hid: 'author', name: 'author', content: 'szx36962@163.com' },
      { name: 'apple-mobile-web-app-capable', content: 'yes' },
      { name: 'full-screen', content: 'true' },
      { name: 'x5-fullscreen', content: 'true' },
      { name: '360-fullscreen', content: 'true' },
    ],
    link: [
      { 
        rel: 'icon', 
        type: 'image/x-icon', 
        href: process.env.NODE_ENV === 'production' ? '/projectPortfolio/favicon.ico' : '/favicon.ico' 
      },
    ],
    script: [
      { src: '//cdnjs.cloudflare.com/ajax/libs/jquery/3.1.1/jquery.min.js' },
    ],
    
    // 添加 GitLab Pages 兼容的 meta
    __dangerouslyDisableSanitizers: ['script'],
  },

  // 全局 CSS
  css: [
    '~/assets/css/main.css'
  ],

  // 插件
  plugins: [
    '@/plugins/iview-ui',
    '@/plugins/svg-icon',
    '@/plugins/vue-awesome-swiper',
    '@/plugins/overlayscrollbars',
    '@/plugins/leantodoApi',
  ],

  // 自动导入组件
  components: true,

  // 构建模块
  buildModules: [],

  // 模块
  modules: [
    '@nuxtjs/axios',
    '@nuxtjs/pwa',
    '@nuxt/content',
  ],

  // Axios 配置
  axios: {
    // 可以添加基础URL
    baseURL: process.env.NODE_ENV === 'production' ? 'https://bigwillow.gitlab.io/projectPortfolio' : 'http://localhost:3000',
  },

  // Content 模块配置
  content: {},

  // 构建配置
  build: {
    publicPath: '/_/',
    extractCSS: true,
    optimizeCSS: true,
    
    // 优化构建
    extend(config, { isDev, isClient }) {
      if (!isDev && isClient) {
        // 生产环境优化
        config.optimization.splitChunks.maxSize = 300000; // 300KB
      }
    }
  },
  
  // 生成配置
  generate: {
    dir: 'dist', // 输出目录
    fallback: '404.html', // 404页面
    interval: 100, // 页面生成间隔
  },
  
  // 静态资源配置
  static: {
    prefix: false
  }
}