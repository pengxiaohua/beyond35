export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/share/index',
    'pages/qa/index',
    'pages/jobs/index',
    'pages/profile/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: 'Beyond35',
    navigationBarTextStyle: 'black'
  },
  tabBar: {
    list: [
      { pagePath: 'pages/index/index', text: '首页' },
      { pagePath: 'pages/share/index', text: '分享' },
      { pagePath: 'pages/qa/index', text: '问答' },
      { pagePath: 'pages/jobs/index', text: '招聘' },
      { pagePath: 'pages/profile/index', text: '我的' }
    ]
  }
})
