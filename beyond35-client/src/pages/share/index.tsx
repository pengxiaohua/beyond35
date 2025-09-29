import { useState } from 'react'
import { View } from '@tarojs/components'
import { AtTabs, AtTabsPane } from 'taro-ui'
import PostCard, { PostCardData } from '../../components/PostCard'

import 'taro-ui/dist/style/components/tabs.scss'
import 'taro-ui/dist/style/components/list.scss'
import './index.scss'

const TAB_LIST = [
  { title: '推荐' },
  { title: '求职' },
  { title: '转型' },
  { title: '副业' }
]

const DATA: Record<string, PostCardData[]> = {
  推荐: [
    { userName: '张程序', badge: '转型', time: '2小时前', title: '35岁转前端开发，终于拿到心仪 offer！', tags: ['#职业规划', '#转型经验'], likes: 120, comments: 40 },
    { userName: '里昂', badge: '求职', time: '4小时前', title: '被裁员后如何重启职业生涯？', tags: ['#心态重建', '#求职'], likes: 66, comments: 12 }
  ],
  求职: [
    { userName: '小周', badge: '求职', time: '今天', title: '专科生如何在技术面试中脱颖而出？', tags: ['#专科学历', '#面试技巧'], likes: 32, comments: 8 }
  ],
  转型: [
    { userName: '阿Ken', badge: '转型', time: '昨天', title: '从测试到前端，我的180天转型之路', tags: ['#转型经验'], likes: 48, comments: 10 }
  ],
  副业: [
    { userName: '阿布', badge: '副业', time: '1天前', title: '小程序外包入门指南', tags: ['#小程序开发', '#接单技巧'], likes: 28, comments: 5 }
  ],
  离职: [
    { userName: 'Luna', badge: '离职', time: '3天前', title: '裸辞后的3个月，我这样规划转型', tags: ['#离职', '#规划'], likes: 22, comments: 7 }
  ]
}

function SharePage () {
  const [idx, setIdx] = useState(0)
  const keys = Object.keys(DATA) as (keyof typeof DATA)[]
  const current = keys[idx]

  return (
    <View className='share-page'>
      <AtTabs current={idx} tabList={TAB_LIST} onClick={setIdx}>
        {keys.map((k, i) => (
          <AtTabsPane key={k} current={idx} index={i}>
            <View className='share-page__list'>
              {DATA[k].map((p, j) => (
                <PostCard key={j} post={p} />
              ))}
            </View>
          </AtTabsPane>
        ))}
      </AtTabs>
    </View>
  )
}

export default SharePage

