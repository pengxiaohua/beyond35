import { Component, PropsWithChildren } from 'react'
import { View, Text } from '@tarojs/components'
import { AtList, AtListItem } from 'taro-ui'

import 'taro-ui/dist/style/components/list.scss'

export default class QaPage extends Component<PropsWithChildren> {
  render () {
    return (
      <View className='qa-page'>
        <Text>问答区（占位）</Text>
        <AtList>
          <AtListItem title='35+ 如何准备转管理？' note='#35+ #转型' />
          <AtListItem title='专科如何突破校招学历限制？' note='#专科友好' />
        </AtList>
      </View>
    )
  }
}

