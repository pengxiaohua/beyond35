import { Component, PropsWithChildren } from 'react'
import { View, Text } from '@tarojs/components'
import { AtList, AtListItem } from 'taro-ui'

import 'taro-ui/dist/style/components/list.scss'

export default class SharePage extends Component<PropsWithChildren> {
  render () {
    return (
      <View className='share-page'>
        <Text>分享区（占位）</Text>
        <AtList>
          <AtListItem title='如何跨专业转型前端？' note='#转型 #学习提升' />
          <AtListItem title='从外包到甲方的经历' note='#求职' />
        </AtList>
      </View>
    )
  }
}

