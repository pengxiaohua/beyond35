import { useState, useCallback } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import { AtTabs, AtTabsPane, AtActivityIndicator, AtList, AtListItem } from 'taro-ui'
import Taro, { useDidShow, usePullDownRefresh } from '@tarojs/taro'
import { apiGet } from '../../utils/api'

import 'taro-ui/dist/style/components/tabs.scss'
import 'taro-ui/dist/style/components/list.scss'
import 'taro-ui/dist/style/components/activity-indicator.scss'
import './index.scss'
import { isArray } from '@tarojs/shared'

const tabList = [
  { title: '推荐' },
  { title: '分享' },
  { title: '问答' },
  { title: '招聘' }
]

function Index () {
  const [tabIndex, setTabIndex] = useState(0)
  const [loading, setLoading] = useState(false)
  const [posts, setPosts] = useState<any[]>([])
  const [questions, setQuestions] = useState<any[]>([])
  const [jobs, setJobs] = useState<any[]>([])

  const loadRecommend = useCallback(async () => {
    setLoading(true)
    try {
      const [postsRes, questionsRes, jobsRes] = await Promise.all([
        apiGet<any[]>('/api/posts'),
        apiGet<any[]>('/api/questions'),
        apiGet<any[]>('/api/jobs', { status: 'APPROVED' })
      ])
      setPosts(postsRes)
      setQuestions(questionsRes)
      setJobs(jobsRes)
    } finally {
      setLoading(false)
    }
  }, [])

  const loadPosts = useCallback(async () => {
    setLoading(true)
    try {
      const res = await apiGet<any[]>('/api/posts')
      setPosts(res)
    } finally {
      setLoading(false)
    }
  }, [])

  const loadQuestions = useCallback(async () => {
    setLoading(true)
    try {
      const res = await apiGet<any[]>('/api/questions')
      setQuestions(res)
    } finally {
      setLoading(false)
    }
  }, [])

  const loadJobs = useCallback(async () => {
    setLoading(true)
    try {
      const res = await apiGet<any[]>('/api/jobs', { status: 'APPROVED' })
      setJobs(res)
    } finally {
      setLoading(false)
    }
  }, [])

  const loadByTab = useCallback(async (idx: number) => {
    if (idx === 0) return loadRecommend()
    if (idx === 1) return loadPosts()
    if (idx === 2) return loadQuestions()
    if (idx === 3) return loadJobs()
  }, [loadRecommend, loadPosts, loadQuestions, loadJobs])

  useDidShow(() => {
    if (tabIndex === 0) {
      loadRecommend()
    }
  })

  usePullDownRefresh(async () => {
    await loadByTab(tabIndex)
    Taro.stopPullDownRefresh()
  })

  const handleClick = useCallback(async (idx: number) => {
    setTabIndex(idx)
    await loadByTab(idx)
  }, [loadByTab])

  const itemTitle = (item: any, type: 'post' | 'question' | 'job') => {
    if (type === 'job') return item.title
    if (type === 'question') return item.title
    return item.title || (item.content ? String(item.content).slice(0, 20) : '帖子')
  }

  const itemNote = (item: any, type: 'post' | 'question' | 'job') => {
    if (type === 'job') return `${item.company}${item.city ? ' | ' + item.city : ''}`
    if (type === 'question') return (item.tags || []).join(' ')
    return (item.tags || []).join(' ')
  }

  const renderListItems = (items: any[], type: 'post' | 'question' | 'job') => {
    console.log({items})
    if (!items || items.length === 0 || !isArray(items)) {
      return <Text style={{ color: '#999' }}>暂无内容</Text>
    }
    return (
      <AtList>
        {items.map((item, idx) => (
          <AtListItem key={idx} title={itemTitle(item, type)} note={itemNote(item, type)} />
        ))}
      </AtList>
    )
  }

  return (
    <View className='home-page'>
      <AtTabs current={tabIndex} tabList={tabList} onClick={handleClick}>
        <AtTabsPane current={tabIndex} index={0}>
          <ScrollView scrollY style={{ height: '100vh' }}>
            {loading ? <AtActivityIndicator mode='center' content='加载中' /> : (
              <View>
                <Text style={{ fontWeight: 'bold' }}>最新分享</Text>
                {renderListItems(posts.slice(0, 5), 'post')}
                <Text style={{ fontWeight: 'bold' }}>热门问答</Text>
                {renderListItems(questions.slice(0, 5), 'question')}
                <Text style={{ fontWeight: 'bold' }}>精选职位</Text>
                {renderListItems(jobs.slice(0, 5), 'job')}
              </View>
            )}
          </ScrollView>
        </AtTabsPane>
        {/* 其余 TabPane 如需启用时可仿照下方写法 */}
        {/* <AtTabsPane current={tabIndex} index={1}>
          <ScrollView scrollY style={{ height: '100vh' }}>
            {loading ? <AtActivityIndicator mode='center' content='加载中' /> : renderListItems(posts, 'post')}
          </ScrollView>
        </AtTabsPane>
        <AtTabsPane current={tabIndex} index={2}>
          <ScrollView scrollY style={{ height: '100vh' }}>
            {loading ? <AtActivityIndicator mode='center' content='加载中' /> : renderListItems(questions, 'question')}
          </ScrollView>
        </AtTabsPane>
        <AtTabsPane current={tabIndex} index={3}>
          <ScrollView scrollY style={{ height: '100vh' }}>
            {loading ? <AtActivityIndicator mode='center' content='加载中' /> : renderListItems(jobs, 'job')}
          </ScrollView>
        </AtTabsPane> */}
      </AtTabs>
    </View>
  )
}

export default Index
