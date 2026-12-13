module.exports = {
  publicPath: process.env.NODE_ENV === 'production'
    ? '/iot-aws-llc-website/'
    : '/',
  chainWebpack: config => {
    config
      .plugin('html')
      .tap(args => {
        args[0].title = 'NimbusCore IoT - AWS IoT Solutions';
        return args;
      });
  }
}

module.exports = {
  css: {
    loaderOptions: {
      sass: {
        additionalData: `@import "@/assets/scss/variables.scss";`
      }
    }
  }
}