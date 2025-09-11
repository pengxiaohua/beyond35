import { PropsWithChildren } from 'react'
import { View, Text } from '@tarojs/components'
import { AtButton } from 'taro-ui'

import 'taro-ui/dist/style/components/button.scss'

function ProfilePage (props: PropsWithChildren) {
  return (
    <View className='profile-page'>
      <Text>我的（占位）</Text>
      <View style={{ marginTop: '12px' }}>
        <AtButton type='primary'>微信登录</AtButton>
      </View>
    </View>
  )
}

export default ProfilePage

