import { useState } from 'react'
import { View } from '@tarojs/components'
import { AtTabs, AtTabsPane } from 'taro-ui'
import JobCard from '../../components/JobCard'

import 'taro-ui/dist/style/components/tabs.scss'
import 'taro-ui/dist/style/components/list.scss'
import './index.scss'

const JOBS = [
  { id: '1', title: 'React前端开发工程师', company: '北京创新科技', city: '北京', salary: '15K-25K', tags: ['React', 'TypeScript', 'Taro'], description: '负责小程序与H5前端开发，组件化与性能优化', publishTime: '2小时前', isFriendlyForJuniorCollege: true, isFriendlyFor35Plus: true },
  { id: '2', title: 'Java高级开发（35+友好）', company: '上海金融科技', city: '上海', salary: '25K-40K', tags: ['Java', 'Spring', 'Redis'], description: '核心交易系统开发与优化', publishTime: '今天', isFriendlyFor35Plus: true },
  { id: '3', title: '全栈开发（远程+兼职）', company: '深圳互联', city: '远程', salary: '8K-15K', tags: ['Node.js', 'React'], description: '参与远程项目的前后端开发', publishTime: '昨天', isRemote: true, isPartTime: true },
  { id: '4', title: 'PHP开发（学历不限）', company: '广州传统企业', city: '广州', salary: '12K-20K', tags: ['PHP', 'Laravel'], description: '内部信息化系统开发', publishTime: '1天前', isFriendlyForJuniorCollege: true },
  { id: '5', title: '小程序开发（副业项目）', company: '杭州电商公司', city: '杭州', salary: '5K-10K', tags: ['小程序', '云开发'], description: '活动小程序短期外包', publishTime: '3天前', isPartTime: true }
]

const TAGS = ['全部', '专科友好', '35+友好', '兼职/副业'] as const
const TAB_LIST = TAGS.map(t => ({ title: t }))

function JobsPage () {
  const [tabIdx, setTabIdx] = useState(0)

  return (
    <View className='jobs-page'>
      <AtTabs current={tabIdx} tabList={TAB_LIST} onClick={setTabIdx}>
        {TAGS.map((t, i) => (
          <AtTabsPane key={t} current={tabIdx} index={i}>
            <View className='jobs-page__list'>
              {JOBS.filter(j => {
                if (t === '全部') return true
                if (t === '专科友好') return !!j.isFriendlyForJuniorCollege
                if (t === '35+友好') return !!j.isFriendlyFor35Plus
                if (t === '远程') return !!j.isRemote
                if (t === '兼职/副业') return !!j.isPartTime
                return true
              }).map((j) => (
                <JobCard
                  key={j.id}
                  job={{
                    id: j.id,
                    title: j.title,
                    company: j.company,
                    location: j.city,
                    salary: j.salary,
                    tags: j.tags,
                    description: j.description,
                    publishTime: j.publishTime,
                    isRemote: j.isRemote,
                    isPartTime: j.isPartTime,
                    isFriendlyFor35Plus: j.isFriendlyFor35Plus,
                    isFriendlyForJuniorCollege: j.isFriendlyForJuniorCollege
                  }}
                />
              ))}
            </View>
          </AtTabsPane>
        ))}
      </AtTabs>
    </View>
  )
}

export default JobsPage

