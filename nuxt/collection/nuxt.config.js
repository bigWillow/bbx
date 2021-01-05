export default {
  // Global page headers (https://go.nuxtjs.dev/config-head)
  head: {
    title: 'collection',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: '' },
      { name: 'apple-mobile-web-app-capable', content: 'yes' },
      { name: 'full-screen', content: 'true' },
      { name: 'x5-fullscreen', content: 'true' },
      { name: '360-fullscreen', content: 'true' },
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
    ],
    script: [
      { src: 'https://cdnjs.cloudflare.com/ajax/libs/jquery/3.1.1/jquery.min.js' },
      // { src: 'http://at.alicdn.com/t/font_2275192_fq93fpmt5za.js' },
    ]
  },

  // Global CSS (https://go.nuxtjs.dev/config-css)
  css: [

    // 'ant-design-vue/dist/antd.css',
    '~/assets/fonts/iconfont.css',
    '~/assets/css/main.css'
  ],

  // Plugins to run before rendering page (https://go.nuxtjs.dev/config-plugins)
  plugins: [
    // '@/plugins/antd-ui'
    { src: '~assets/fonts/iconfont.js',ssr:false },
   '@/plugins/svg-icon',
   '@/plugins/vue-awesome-swiper',
   '@/plugins/overlayscrollbars'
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
