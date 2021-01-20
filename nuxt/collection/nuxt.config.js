export default {
  // Global page headers (https://go.nuxtjs.dev/config-head)
  head: {
    title: '百宝箱',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: '百宝箱，这一个页面收集宝箱' },
      { hid: 'keywords', name: 'keywords', content: '百宝箱，一丝心情，bigWillow,szx36962' },
      { hid: 'robots', name: 'robots', content: 'all' },
      { hid: 'author', name: 'author', content: 'szx36962@163.com' },
      { name: 'apple-mobile-web-app-capable', content: 'yes' },
      { name: 'full-screen', content: 'true' },
      { name: 'x5-fullscreen', content: 'true' },
      { name: '360-fullscreen', content: 'true' },
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      // { rel: 'stylesheet', type: 'text/css', href: '//unpkg.com/view-design/dist/styles/iview.css' }
    ],
    script: [
      { src: '//cdnjs.cloudflare.com/ajax/libs/jquery/3.1.1/jquery.min.js' },
      // { src: '//cdnjs.cloudflare.com/ajax/libs/jquery/3.1.1/jquery.slim.min.js' },
      // { src: '//at.alicdn.com/t/font_2275192_dg98ghvkpc.js' },
    ]
  },

  // Global CSS (https://go.nuxtjs.dev/config-css)
  css: [

    // 'ant-design-vue/dist/antd.css',
    // '~/assets/fonts/iconfont.css',
    // '~/assets/fonts/iconfontLink.css',
    '~/assets/css/main.css'
  ],


  // Plugins to run before rendering page (https://go.nuxtjs.dev/config-plugins)
  plugins: [
    // '@/plugins/antd-ui'
    // { src: '~assets/fonts/iconfont.js',ssr:false },
   '@/plugins/iview-ui',
   '@/plugins/svg-icon',
   '@/plugins/vue-awesome-swiper',
   '@/plugins/overlayscrollbars',
   '@/plugins/leantodoApi',
  //  { src: '~assets/js/leantodoApi',ssr:false },
  //  { src: '@/plugins/vue-awesome-swiper', mode: 'client' },

  ],

  // Auto import components (https://go.nuxtjs.dev/config-components)
  components: true,

  // Modules for dev and build (recommended) (https://go.nuxtjs.dev/config-modules)
  buildModules: [
  ],

  // Modules (https://go.nuxtjs.dev/config-modules)
  modules: [
    // https://go.nuxtjs.dev/axios
    '@nuxtjs/axios',
    // https://go.nuxtjs.dev/pwa
    '@nuxtjs/pwa',
    // https://go.nuxtjs.dev/content
    '@nuxt/content',
  ],

  // Axios module configuration (https://go.nuxtjs.dev/config-axios)
  axios: {},

  // Content module configuration (https://go.nuxtjs.dev/config-content)
  content: {},

  // Build Configuration (https://go.nuxtjs.dev/config-build)
  build: {
  }
}
