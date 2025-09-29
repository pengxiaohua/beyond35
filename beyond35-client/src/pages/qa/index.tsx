import { useState } from 'react'
import { View } from '@tarojs/components'
import { AtTabs, AtTabsPane } from 'taro-ui'
import QACard, { Question } from '../../components/QACard'

import 'taro-ui/dist/style/components/tabs.scss'
import 'taro-ui/dist/style/components/list.scss'
import './index.scss'

const tabs = [
  { title: '最新' },
  { title: '最热' },
  { title: '未解决' },
  { title: '已解决' }
]

const QUESTIONS: Record<string, Question[]> = {
  最新: [
    {
      id: '1',
      title: '35岁程序员如何突破职业瓶颈？',
      content: '工作了10多年，感觉技术进步缓慢，职位也没有太大提升，想请教各位前辈如何突破现状？',
      author: '匿名用户',
      avatar: '',
      tags: ['职业发展', '35岁困惑', '技术提升'],
      answers: 23,
      views: 156,
      publishTime: '2小时前',
      isAnonymous: true,
      isResolved: false,
      bounty: 50
    },
    {
      id: '2',
      title: '专科学历想进大厂，需要补什么？',
      content: '目前专科毕业，有3年开发经验，想进大厂但总是卡在学历这一关，请问有什么办法可以提升竞争力？',
      author: '小码农',
      avatar: 'https://readdy.ai/api/search-image?query=young%20programmer%20avatar%2C%20male%2C%20curious%20expression%2C%20clean%20background%2C%20realistic%20portrait%20style&width=40&height=40&seq=user-avatar-6&orientation=squarish',
      tags: ['专科学历', '大厂面试', '学历提升'],
      answers: 18,
      views: 234,
      publishTime: '4小时前',
      isAnonymous: false,
      isResolved: true,
      bounty: 0
    }
  ],
  最热: [
    {
      id: '3',
      title: '被裁员后如何快速找到新工作？',
      content: '刚被裁员，房贷压力很大，请问有什么渠道可以快速找到工作？需要降薪求职吗？',
      author: '匿名用户',
      avatar: '',
      tags: ['被裁员', '求职技巧', '薪资谈判'],
      answers: 31,
      views: 445,
      publishTime: '1天前',
      isAnonymous: true,
      isResolved: false,
      bounty: 100
    }
  ],
  未解决: [
    {
      id: '5',
      title: '副业接外包项目有哪些注意事项？',
      content: '想在工作之余接一些外包项目增加收入，请问有哪些平台比较靠谱？需要注意什么法律风险？',
      author: '匿名用户',
      avatar: '',
      tags: ['副业外包', '法律风险', '接单平台'],
      answers: 12,
      views: 167,
      publishTime: '2天前',
      isAnonymous: true,
      isResolved: false,
      bounty: 30
    }
  ],
  已解决: [
    {
      id: '4',
      title: '转行前端开发需要学习哪些技术栈？',
      content: '目前做后端开发，想转前端，请问现在主流的前端技术栈是什么？学习路径怎么安排？',
      author: '转型中',
      avatar: 'https://readdy.ai/api/search-image?query=developer%20avatar%2C%20female%2C%20thoughtful%20expression%2C%20clean%20background%2C%20realistic%20portrait%20style&width=40&height=40&seq=user-avatar-7&orientation=squarish',
      tags: ['前端开发', '技术转型', '学习路径'],
      answers: 15,
      views: 189,
      publishTime: '1天前',
      isAnonymous: false,
      isResolved: true,
      bounty: 0
    }
  ]
}

function QaPage () {
  const [idx, setIdx] = useState(0)
  const keys = Object.keys(QUESTIONS) as (keyof typeof QUESTIONS)[]
  return (
    <View className='qa-page'>
      <AtTabs current={idx} tabList={tabs} onClick={setIdx}>
        {keys.map((k, i) => (
          <AtTabsPane key={k} current={idx} index={i}>
            <View className='qa-page__list'>
              {QUESTIONS[k].map((q) => (
                <QACard key={q.id} question={q} />
              ))}
            </View>
          </AtTabsPane>
        ))}
      </AtTabs>
    </View>
  )
}

export default QaPage

