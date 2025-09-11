import { PropsWithChildren } from 'react'
import { View, Text } from '@tarojs/components'
import { AtTag, AtList, AtListItem } from 'taro-ui'

import 'taro-ui/dist/style/components/tag.scss'
import 'taro-ui/dist/style/components/list.scss'

function JobsPage (props: PropsWithChildren) {
  return (
    <View className='jobs-page'>
      <Text>招聘区（占位）</Text>
      <View style={{ marginTop: '8px', marginBottom: '8px' }}>
        <AtTag type='primary' circle>专科友好</AtTag>
        <AtTag type='primary' circle>35+ 友好</AtTag>
        <AtTag type='primary' circle>远程</AtTag>
        <AtTag type='primary' circle>兼职/副业</AtTag>
      </View>
      <AtList>
        <AtListItem title='前端工程师' note='某互联网 | 上海 | 25-35k | 远程' />
        <AtListItem title='后端 Go 工程师' note='外企 | 北京 | 30-45k | 35+ 友好' />
      </AtList>
    </View>
  )
}

export default JobsPage

