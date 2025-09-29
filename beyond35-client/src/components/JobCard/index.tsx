import Taro from '@tarojs/taro'
import { View, Text } from '@tarojs/components'
import { AtIcon } from 'taro-ui'

import 'taro-ui/dist/style/components/icon.scss'
import './index.scss'

export interface JobCardProps {
  job: {
    id: string
    title: string
    company: string
    location: string
    salary: string
    tags: string[]
    description: string
    publishTime: string
    isRemote?: boolean
    isPartTime?: boolean
    isFriendlyFor35Plus?: boolean
    isFriendlyForJuniorCollege?: boolean
  }
  onSave?: (id: string) => void
  onClick?: (id: string) => void
}

function buildSpecialTags (job: JobCardProps['job']) {
  const result: Array<{ text: string; colorClass: string }> = []
  if (job.isFriendlyForJuniorCollege) {
    result.push({ text: '🎓专科友好', colorClass: 'job-card__chip--blue' })
  }
  if (job.isFriendlyFor35Plus) {
    result.push({ text: '👨‍💻35+友好', colorClass: 'job-card__chip--green' })
  }
  if (job.isRemote) {
    result.push({ text: '🏠远程', colorClass: 'job-card__chip--purple' })
  }
  if (job.isPartTime) {
    result.push({ text: '🕐兼职/副业', colorClass: 'job-card__chip--orange' })
  }
  return result
}

export default function JobCard ({ job, onSave, onClick }: JobCardProps) {
  const specialTags = buildSpecialTags(job)

  const handleApply = (e: any) => {
    e.stopPropagation()
    Taro.showToast({ title: '投递成功，稍后为您安排～', icon: 'success', duration: 1500 })
  }

  const handleSave = (e: any) => {
    e.stopPropagation()
    onSave?.(job.id)
  }

  return (
    <View className='job-card' onClick={() => onClick?.(job.id)}>
      {/* 标题与公司信息 */}
      <View className='job-card__header'>
        <Text className='job-card__title'>{job.title}</Text>
        <View className='job-card__company'>
          <Text>{job.company}</Text>
          <Text className='job-card__dot'>·</Text>
          <Text>{job.location}</Text>
        </View>
      </View>

      {/* 薪资 */}
      <View className='job-card__salary'>
        <Text className='job-card__salary-text'>{job.salary}</Text>
      </View>

      {/* 特殊标签 */}
      {specialTags.length > 0 && (
        <View className='job-card__chips'>
          {specialTags.map((t, i) => (
            <Text key={i} className={`job-card__chip ${t.colorClass}`}>{t.text}</Text>
          ))}
        </View>
      )}

      {/* 技能标签 */}
      {Array.isArray(job.tags) && job.tags.length > 0 && (
        <View className='job-card__skills'>
          {job.tags.slice(0, 4).map((t, i) => (
            <Text key={i} className='job-card__skill'>{t}</Text>
          ))}
          {job.tags.length > 4 && (
            <Text className='job-card__skill job-card__skill--more'>+{job.tags.length - 4}</Text>
          )}
        </View>
      )}

      {/* 描述 */}
      <Text className='job-card__desc'>{job.description}</Text>

      {/* 底部操作 */}
      <View className='job-card__footer'>
        <Text className='job-card__time'>{job.publishTime}</Text>
        <View className='job-card__actions'>
          <View className='job-card__action' onClick={handleSave}>
            <AtIcon value='bookmark' size={18} color='#6B7280' />
            <Text className='job-card__action-text'>收藏</Text>
          </View>
          <View className='job-card__apply-btn' onClick={handleApply}>立即投递</View>
        </View>
      </View>
    </View>
  )
}


