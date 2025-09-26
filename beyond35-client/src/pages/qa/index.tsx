import { useState } from 'react'
import { View } from '@tarojs/components'
import { AtTabs, AtTabsPane, AtList, AtListItem } from 'taro-ui'

import 'taro-ui/dist/style/components/tabs.scss'
import 'taro-ui/dist/style/components/list.scss'
import './index.scss'

const tabs = [
  { title: '最新' },
  { title: '最热' },
  { title: '未解决' },
  { title: '已解决' }
]

const QUESTIONS = {
  最新: [
    { title: '35岁程序员如何突破职业瓶颈？', tags: ['#职业发展', '#技术提升'] },
    { title: '被裁员后如何快速找到新工作？', tags: ['#求职', '#资源渠道'] }
  ],
  最热: [
    { title: '专科如何进大厂，需要补什么？', tags: ['#学历提升', '#面试'] }
  ],
  未解决: [
    { title: '转行前端需要学习哪些技术栈？', tags: ['#学习路径', '#前端开发'] }
  ],
  已解决: [
    { title: '副业技术外包项目要注意什么？', tags: ['#副业变现', '#法律风险'] }
  ]
} as const

function QaPage () {
  const [idx, setIdx] = useState(0)
  const keys = Object.keys(QUESTIONS) as (keyof typeof QUESTIONS)[]
  return (
    <View className='qa-page page-padding'>
      <AtTabs current={idx} tabList={tabs} onClick={setIdx}>
        {keys.map((k, i) => (
          <AtTabsPane key={k} current={idx} index={i}>
            <AtList>
              {QUESTIONS[k].map((q, j) => (
                <AtListItem key={j} title={q.title} note={(q as any).tags?.join(' ')} className='list-item' />
              ))}
            </AtList>
          </AtTabsPane>
        ))}
      </AtTabs>
    </View>
  )
}

export default QaPage

