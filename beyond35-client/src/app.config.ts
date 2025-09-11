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
    custom: false,
    color: '#333333',
    selectedColor: '#4b5cc4',
    backgroundColor: '#ffffff',
    borderStyle: 'black',
    list: [
      { pagePath: 'pages/index/index', text: '首页',   iconPath: 'assets/images/home.png',   selectedIconPath: 'assets/images/home-active.png' },
      { pagePath: 'pages/share/index', text: '分享',   iconPath: 'assets/images/share.png',  selectedIconPath: 'assets/images/share-active.png' },
      { pagePath: 'pages/qa/index',    text: '问答',   iconPath: 'assets/images/qa.png',     selectedIconPath: 'assets/images/qa-active.png' },
      { pagePath: 'pages/jobs/index',  text: '招聘',   iconPath: 'assets/images/jobs.png',   selectedIconPath: 'assets/images/jobs-active.png' },
      { pagePath: 'pages/profile/index', text: '我的', iconPath: 'assets/images/my.png',     selectedIconPath: 'assets/images/my-active.png' }
    ]
  }
})
