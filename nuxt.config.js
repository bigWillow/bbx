// 先定义各平台的路径配置常量（便于维护）
const platformConfig = {
  default: {
    routerBase: '/',
    publicPath: '/_/',
    axiosBaseURL: 'http://localhost:3000',
    faviconHref: '/favicon.ico'
  },
  github: {
    // 替换为你的 GitHub 仓库名，比如仓库是 username/bbx，则填 /bbx/
    routerBase: '/bbx/',
    publicPath: '/bbx/_/',
    axiosBaseURL: 'https://username.github.io/bbx',
    faviconHref: '/bbx/favicon.ico'
  },
  gitlab: {
    routerBase: '/bbx/',
    publicPath: '/_/',
    axiosBaseURL: 'https://bigwillow.gitlab.io/bbx',
    faviconHref: '/bbx/favicon.ico'
  },
  cloudflare: {
    routerBase: '/',
    publicPath: '/_/',
    // 替换为你的 Cloudflare Pages 域名
    axiosBaseURL: 'https://423e7288.bbx-814.pages.dev',
    faviconHref: '/favicon.ico'
  }
}

// 获取当前部署平台（默认 fallback 到 default）
const currentPlatform = process.env.DEPLOY_PLATFORM || 'default';
const config = platformConfig[currentPlatform];

export default {
  target: 'static',

  // 路由配置：动态适配各平台
  router: {
    base: config.routerBase,
    trailingSlash: true
  },

  // 页面头部配置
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
      { rel: 'icon', type: 'image/x-icon', href: config.faviconHref },
    ],
    script: [
      { src: '//cdnjs.cloudflare.com/ajax/libs/jquery/3.1.1/jquery.min.js' },
    ],
    __dangerouslyDisableSanitizers: ['script'],
  },

  // 全局 CSS
  css: ['~/assets/css/main.css'],

  // 插件
  plugins: [
    '@/plugins/iview-ui',
    '@/plugins/svg-icon',
    '@/plugins/vue-awesome-swiper',
    '@/plugins/overlayscrollbars',
    '@/plugins/leantodoApi',
  ],

  components: true,
  buildModules: [],
  modules: ['@nuxtjs/axios', '@nuxtjs/pwa', '@nuxt/content'],

  // Axios 动态适配
  axios: {
    baseURL: config.axiosBaseURL,
  },

  content: {},

  // 构建配置：动态适配 publicPath
  build: {
    publicPath: config.publicPath,
    extractCSS: true,
    optimizeCSS: true,
    extend(config, { isDev, isClient }) {
      if (!isDev && isClient) {
        config.optimization.splitChunks.maxSize = 300000;
      }
    }
  },

  // 生成配置
  generate: {
    dir: 'dist', // 所有平台默认输出到 dist（GitLab 后续手动 mv 到 public）
    fallback: '404.html',
    interval: 100,
  },

  static: {
    prefix: false
  }
}