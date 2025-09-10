import { Component, PropsWithChildren } from 'react'
import { View, Text } from '@tarojs/components'
import { AtButton } from 'taro-ui'

import 'taro-ui/dist/style/components/button.scss'

export default class ProfilePage extends Component<PropsWithChildren> {
  render () {
    return (
      <View className='profile-page'>
        <Text>我的（占位）</Text>
        <View style={{ marginTop: '12px' }}>
          <AtButton type='primary'>微信登录</AtButton>
        </View>
      </View>
    )
  }
}

