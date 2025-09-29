import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { AtIcon } from 'taro-ui'

import 'taro-ui/dist/style/components/icon.scss'
import './index.scss'

function ProfilePage() {
  const userInfo = {
    name: '程序员小王',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20programmer%20avatar%2C%20male%2C%20friendly%20smile%2C%20clean%20background%2C%20realistic%20portrait%20style&width=80&height=80&seq=profile-avatar&orientation=squarish',
    level: 'Lv.5',
    title: '前端开发工程师',
    experience: '5年经验',
    education: '专科',
    age: '32岁',
    location: '北京',
    points: 2580,
    posts: 12,
    questions: 8,
    answers: 23,
    followers: 156,
    following: 89
  }

  const menuItems = [
    { icon: 'share', title: '我的分享', count: userInfo.posts },
    { icon: 'help', title: '我的提问', count: userInfo.questions },
    { icon: 'message', title: '我的回答', count: userInfo.answers },
    { icon: 'bookmark', title: '我的收藏', count: 45 },
    { icon: 'list', title: '投递记录', count: 16 },
    { icon: 'user', title: '关注的人', count: userInfo.following }
  ]

  const tools = [
    { emoji: '🧭', title: '职业规划', desc: 'AI帮你规划职业发展', color: 'tool-icon--blue' },
    { emoji: '📄', title: '简历优化', desc: '专业简历模板和建议', color: 'tool-icon--green' },
    { emoji: '🎥', title: '模拟面试', desc: 'AI面试官助你备战', color: 'tool-icon--purple' },
    { emoji: '📚', title: '学习路径', desc: '定制化技能提升计划', color: 'tool-icon--orange' }
  ]

  const handleMenuClick = (title: string) => {
    Taro.showToast({ title, icon: 'none' })
  }

  return (
    <View className='profile-page'>
      {/* 用户信息卡片 */}
      <View className='profile-card'>
        <View className='profile-card__info'>
          <Image src={userInfo.avatar} className='avatar' />
          <View className='profile-card__main'>
            <View className='name-row'>
              <Text className='nickname'>{userInfo.name}</Text>
              <Text className='level-badge'>{userInfo.level}</Text>
            </View>
            <View className='user-title'>{userInfo.title}</View>
            <View className='meta-row'>
              <Text>{userInfo.experience}</Text>
              <Text className='dot'>·</Text>
              <Text>{userInfo.education}</Text>
              <Text className='dot'>·</Text>
              <Text>{userInfo.age}</Text>
              <Text className='dot'>·</Text>
              <Text>{userInfo.location}</Text>
            </View>
          </View>
        </View>

        <View className='divider' />

        {/* 统计信息 */}
        <View className='stats-grid'>
          <View className='stat-item'>
            <Text className='stat-num'>{userInfo.points}</Text>
            <Text className='stat-label'>积分</Text>
          </View>
          <View className='stat-item'>
            <Text className='stat-num'>{userInfo.posts}</Text>
            <Text className='stat-label'>分享</Text>
          </View>
          <View className='stat-item'>
            <Text className='stat-num'>{userInfo.followers}</Text>
            <Text className='stat-label'>粉丝</Text>
          </View>
          <View className='stat-item'>
            <Text className='stat-num'>{userInfo.following}</Text>
            <Text className='stat-label'>关注</Text>
          </View>
        </View>
      </View>

      {/* 我的内容 */}
      <View className='section-card'>
        <View className='section-title'>我的内容</View>
        {menuItems.map((m, i) => (
          <View key={i} className='menu-item' onClick={() => handleMenuClick(m.title)}>
            <View className='menu-item__left'>
              <View className='menu-item__icon'>
                <AtIcon value={m.icon as any} size={18} color='#4B5563' />
              </View>
              <Text className='menu-item__text'>{m.title}</Text>
            </View>
            <View className='menu-item__right'>
              <Text className='menu-item__count'>{m.count}</Text>
              <AtIcon value='chevron-right' size={16} color='#9CA3AF' />
            </View>
          </View>
        ))}
      </View>

      {/* 成长工具 */}
      <View className='section-card'>
        <View className='section-title'>成长工具</View>
        <View className='tool-grid'>
          {tools.map((t, i) => (
            <View key={i} className='tool-card'>
              <View className={`tool-icon ${t.color}`}>
                <Text>{t.emoji}</Text>
              </View>
              <View className='tool-title'>{t.title}</View>
              <View className='tool-desc'>{t.desc}</View>
            </View>
          ))}
        </View>
      </View>

      {/* 其他功能 */}
      <View className='section-card'>
        <View className='menu-item'>
          <View className='menu-item__left'>
            <View className='menu-item__icon'>
              <AtIcon value='phone' size={18} color='#4B5563' />
            </View>
            <Text className='menu-item__text'>联系客服</Text>
          </View>
          <AtIcon value='chevron-right' size={16} color='#9CA3AF' />
        </View>
        <View className='menu-item'>
          <View className='menu-item__left'>
            {/* 旋转 180 度 */}
            <View className='menu-item__icon' style={{ transform: 'rotate(180deg)' }}>
              <AtIcon value='alert-circle' size={18} color='#4B5563' />
            </View>
            <Text className='menu-item__text'>关于我们</Text>
          </View>
          <AtIcon value='chevron-right' size={16} color='#9CA3AF' />
        </View>
        <View className='menu-item logout'>
          <View className='menu-item__left'>
            <View className='menu-item__icon' style={{ transform: 'rotate(-90deg)' }}>
              <AtIcon value='share-2' size={18} color='#EF4444' />
            </View>
            <Text className='menu-item__text logout-text'>退出登录</Text>
          </View>
          <AtIcon value='chevron-right' size={16} color='#F87171' />
        </View>
      </View>
    </View>
  )
}

export default ProfilePage

