import { View, Text } from '@tarojs/components'
import { AtIcon } from 'taro-ui'

import 'taro-ui/dist/style/components/icon.scss'
import './index.scss'

export type PostCardData = {
  userName?: string
  badge?: string
  time?: string
  title: string
  excerpt?: string
  tags?: string[]
  likes?: number
  comments?: number
}

function getBadgeClass (badge?: string): string {
  if (!badge) return ''
  switch (badge) {
    case '转型':
      return 'post-card__badge--green'
    case '求职':
      return 'post-card__badge--blue'
    case '副业':
      return 'post-card__badge--purple'
    case '离职':
      return 'post-card__badge--red'
    default:
      return ''
  }
}

export default function PostCard (props: { post: PostCardData }) {
  const post = {
    userName: '用户',
    time: '',
    tags: [],
    likes: 0,
    comments: 0,
    ...props.post
  }

  return (
    <View className='post-card'>
      <View className='post-card__header'>
        <View className='post-card__avatar'>
          <AtIcon value='user' size={20} color='#ffffff' />
        </View>
        <View className='post-card__meta'>
          <View className='post-card__row'>
            <Text className='post-card__name'>{post.userName}</Text>
            {post.badge && (
              <Text className={`post-card__badge ${getBadgeClass(post.badge)}`}>{post.badge}</Text>
            )}
          </View>
          {post.time && <Text className='post-card__time'>{post.time}</Text>}
        </View>
      </View>

      <View className='post-card__title'>{post.title}</View>
      {post.excerpt && <View className='post-card__excerpt'>{post.excerpt}</View>}

      {Array.isArray(post.tags) && post.tags.length > 0 && (
        <View className='post-card__tags'>
          {post.tags.map((t: string, i: number) => (
            <Text key={i} className='post-card__tag'>{t}</Text>
          ))}
        </View>
      )}

      <View className='post-card__actions'>
        <View className='post-card__actions-left'>
          <View className='post-card__action'>
            <AtIcon value='heart-2' size={18} color='#6B7280' />
            <Text className='post-card__action-text'>{post.likes || 0}</Text>
          </View>
          <View className='post-card__action'>
            <AtIcon value='message' size={18} color='#6B7280' />
            <Text className='post-card__action-text'>{post.comments || 0}</Text>
          </View>
        </View>
        <View className='post-card__actions-right'>
          <View className='post-card__action'>
            <AtIcon value='bookmark' size={18} color='#6B7280' />
          </View>
          <View className='post-card__action'>
            <AtIcon value='share-2' size={18} color='#6B7280' />
          </View>
        </View>
      </View>
    </View>
  )
}


