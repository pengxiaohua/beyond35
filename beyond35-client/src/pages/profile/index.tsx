import { View, Text, Image } from '@tarojs/components'
import { AtGrid, AtList, AtListItem, AtButton } from 'taro-ui'

import 'taro-ui/dist/style/components/grid.scss'
import 'taro-ui/dist/style/components/list.scss'
import 'taro-ui/dist/style/components/button.scss'
import './index.scss'

function ProfilePage () {
  const profile = {
    name: '程序员小王',
    level: 'Lv.5',
    meta: '前端开发工程师  ·  5年经验  ·  专科  ·  32岁  ·  北京'
  }

  return (
    <View className='profile-page page-padding'>
      <View className='profile-card card'>
        <Image src='https://placehold.co/64x64' className='avatar' />
        <View className='profile-card__main'>
          <Text className='nickname'>{profile.name}</Text>
          <Text className='level'>{profile.level}</Text>
          <View className='profile-meta'>{profile.meta}</View>
        </View>
      </View>

      <View style={{ marginTop: '12px' }}>
        <AtGrid columnNum={3} hasBorder={false} data={[
          { value: '2580', image: 'https://placehold.co/24x24?text=PT' },
          { value: '12 分享', image: 'https://placehold.co/24x24?text=S' },
          { value: '156 粉丝', image: 'https://placehold.co/24x24?text=F' }
        ]} />
      </View>

      <View style={{ marginTop: '12px' }}>
        <AtList>
          <AtListItem title='我的分享' extraText='12' arrow='right' />
          <AtListItem title='我的提问' extraText='8' arrow='right' />
          <AtListItem title='我的回答' extraText='23' arrow='right' />
          <AtListItem title='我的收藏' extraText='45' arrow='right' />
          <AtListItem title='投递记录' extraText='16' arrow='right' />
          <AtListItem title='关注的人' extraText='89' arrow='right' />
        </AtList>
      </View>

      <View style={{ marginTop: '12px' }}>
        <AtList>
          <AtListItem title='职业规划' note='AI 指导规划职业发展' arrow='right' />
          <AtListItem title='简历优化' note='专业简历模板和建议' arrow='right' />
          <AtListItem title='模拟面试' note='AI 面试官陪练' arrow='right' />
          <AtListItem title='学习路径' note='定制化技能提升计划' arrow='right' />
        </AtList>
      </View>

      <View style={{ marginTop: '12px' }}>
        <AtList>
          <AtListItem title='联系客服' arrow='right' />
          <AtListItem title='关于我们' arrow='right' />
        </AtList>
      </View>

      <View style={{ marginTop: '12px' }}>
        <AtButton type='secondary'>退出登录</AtButton>
      </View>
    </View>
  )
}

export default ProfilePage

