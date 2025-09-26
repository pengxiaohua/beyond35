import { useState } from 'react'
import { View, Text } from '@tarojs/components'
import { AtTag, AtList, AtListItem } from 'taro-ui'

import 'taro-ui/dist/style/components/tag.scss'
import 'taro-ui/dist/style/components/list.scss'
import './index.scss'

const JOBS = [
  { title: 'React前端开发工程师', company: '北京创新科技', city: '北京', salary: '15K-25K', tags: ['专科友好', '35+友好'] },
  { title: 'Java高级开发（35+友好）', company: '上海金融科技', city: '上海', salary: '25K-40K', tags: ['35+友好', '远程'] },
  { title: '全栈开发（远程+兼职）', company: '深圳互联', city: '远程', salary: '8K-15K', tags: ['远程', '兼职/副业'] },
  { title: 'PHP开发（学历不限）', company: '广州传统企业', city: '广州', salary: '12K-20K', tags: ['专科友好'] },
  { title: '小程序开发（副业项目）', company: '杭州电商公司', city: '杭州', salary: '5K-10K', tags: ['兼职/副业'] }
]

const TAGS = ['全部', '专科友好', '35+友好', '远程', '兼职/副业'] as const

function JobsPage () {
  const [activeTag, setActiveTag] = useState<typeof TAGS[number]>('全部')
  const filtered = JOBS.filter(j => activeTag === '全部' || j.tags.includes(activeTag))

  return (
    <View className='jobs-page page-padding'>
      <View className='tag-row'>
        {TAGS.map(t => (
          <AtTag key={t} type='primary' circle active={activeTag === t} onClick={() => setActiveTag(t)}>{t}</AtTag>
        ))}
      </View>

      {filtered.map((j, i) => (
        <View key={i} className='job-card card'>
          <View className='job-card__title'>
            <Text className='job-card__name'>{j.title}</Text>
            <Text className='job-card__salary'>{j.salary}</Text>
          </View>
          <View className='job-card__meta'>{j.company} · {j.city}</View>
          <View className='job-card__tags'>
            {j.tags.map((t, k) => (
              <Text key={k} className='chip'>{t}</Text>
            ))}
          </View>
        </View>
      ))}
    </View>
  )
}

export default JobsPage

