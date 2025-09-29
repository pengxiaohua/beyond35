import { View, Text, Image } from '@tarojs/components'
import { AtIcon } from 'taro-ui'

import 'taro-ui/dist/style/components/icon.scss'
import './index.scss'

export type Question = {
  id: string
  title: string
  content: string
  author: string
  avatar: string
  tags: string[]
  answers: number
  views: number
  publishTime: string
  isAnonymous: boolean
  isResolved: boolean
  bounty: number
}

export default function QACard (props: { question: Question; onClick?: (id: string) => void }) {
  const { question, onClick } = props

  const statusClass = question.isResolved ? 'qa-card__status--green' : 'qa-card__status--orange'
  const avatarSrc = question.isAnonymous
    ? 'https://readdy.ai/api/search-image?query=anonymous%20user%20avatar%2C%20simple%20minimalist%20design%2C%20gray%20silhouette%2C%20clean%20background%2C%20professional%20icon%20style&width=32&height=32&seq=anonymous-avatar-small&orientation=squarish'
    : question.avatar

  return (
    <View className='qa-card' onClick={() => onClick?.(question.id)}>
      {/* 状态与悬赏 */}
      <View className='qa-card__top'>
        <View className='qa-card__left'>
          <Text className={`qa-card__status ${statusClass}`}>{question.isResolved ? '已解决' : '待解决'}</Text>
          {question.bounty > 0 && (
            <Text className='qa-card__bounty'>悬赏 {question.bounty}积分</Text>
          )}
        </View>
      </View>

      {/* 标题与内容 */}
      <View className='qa-card__title'>{question.title}</View>
      <View className='qa-card__content'>{question.content}</View>

      {/* 标签 */}
      {Array.isArray(question.tags) && question.tags.length > 0 && (
        <View className='qa-card__tags'>
          {question.tags.map((t, i) => (
            <Text key={i} className='qa-card__tag'>#{t}</Text>
          ))}
        </View>
      )}

      {/* 作者与统计 */}
      <View className='qa-card__footer'>
        <View className='qa-card__author'>
          <Image src={avatarSrc} className='qa-card__avatar' />
          <Text className='qa-card__author-text'>
            {question.isAnonymous ? '匿名用户' : question.author} · {question.publishTime}
          </Text>
        </View>
        <View className='qa-card__stats'>
          <View className='qa-card__stat'>
            <AtIcon value='message' size={14} color='#6B7280' />
            <Text className='qa-card__stat-text'>{question.answers}</Text>
          </View>
          <View className='qa-card__stat'>
            <AtIcon value='eye' size={18} color='#6B7280' />
            <Text className='qa-card__stat-text'>{question.views}</Text>
          </View>
        </View>
      </View>
    </View>
  )
}


