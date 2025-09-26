import { useState } from 'react'
import { View } from '@tarojs/components'
import { AtTabs, AtTabsPane, AtList, AtListItem } from 'taro-ui'

import 'taro-ui/dist/style/components/tabs.scss'
import 'taro-ui/dist/style/components/list.scss'
import './index.scss'

const TAB_LIST = [
  { title: '推荐' },
  { title: '求职' },
  { title: '转型' },
  { title: '副业' }
]

const DATA = {
  推荐: [
    { title: '35岁转前端开发，终于拿到心仪 offer！', tags: ['#职业规划', '#转型经验'] },
    { title: '被裁员后如何重启职业生涯？', tags: ['#心态重建', '#求职'] }
  ],
  求职: [
    { title: '专科生如何在技术面试中脱颖而出？', tags: ['#专科学历', '#面试技巧'] }
  ],
  转型: [
    { title: '从测试到前端，我的180天转型之路', tags: ['#转型经验'] }
  ],
  副业: [
    { title: '小程序外包入门指南', tags: ['#小程序开发', '#接单技巧'] }
  ]
} as const

function SharePage () {
  const [idx, setIdx] = useState(0)
  const keys = Object.keys(DATA) as (keyof typeof DATA)[]
  const current = keys[idx]

  return (
    <View className='share-page page-padding'>
      <AtTabs current={idx} tabList={TAB_LIST} onClick={setIdx}>
        {keys.map((k, i) => (
          <AtTabsPane key={k} current={idx} index={i}>
            <AtList>
              {DATA[k].map((p, j) => (
                <AtListItem key={j} title={p.title} note={(p as any).tags?.join(' ')} className='list-item' />
              ))}
            </AtList>
          </AtTabsPane>
        ))}
      </AtTabs>
    </View>
  )
}

export default SharePage

