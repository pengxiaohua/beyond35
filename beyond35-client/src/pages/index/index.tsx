import { useState, useCallback, useMemo } from 'react'
import { View, Text, Image } from '@tarojs/components'
// import of list components removed; using custom cards instead
import Taro, { usePullDownRefresh } from '@tarojs/taro'

import 'taro-ui/dist/style/components/list.scss'
import 'taro-ui/dist/style/components/grid.scss'
import './index.scss'
import PostCard from '../../components/PostCard'
import QACard, { Question } from '../../components/QACard'
import JobCard from '../../components/JobCard'

import home01 from '../../assets/images/home-01.png'
import home02 from '../../assets/images/home-02.png'
import home03 from '../../assets/images/home-03.png'
import home04 from '../../assets/images/home-04.png'
import home05 from '../../assets/images/home-05.png'
import home06 from '../../assets/images/home-06.png'
import homeCommunity from '../../assets/images/home-community.png'

const tabList = [
  { title: '推荐' },
  { title: '分享' },
  { title: '招聘' },
  { title: '问答' }
]

const homeGrid = [
  { image: home01, value: '经验分享' },
  { image: home02, value: '求职指导' },
  { image: home03, value: '技能提升' },
  { image: home04, value: '副业机会' },
  { image: home05, value: '转型故事' },
  { image: home06, value: '职场答疑' }
]

const FAKE_POSTS = [
  {
    userName: '张程序',
    badge: '转型',
    time: '2小时前',
    title: '35岁转行前端开发，终于拿到心仪 offer！',
    excerpt: '经历了3个月的学习和求职，从传统行业转到互联网，分享一下我的经验…',
    tags: ['#前端开发', '#转行经验', '#面试技巧'],
    likes: 128,
    comments: 45
  },
  {
    userName: '匿名用户',
    badge: '求职',
    time: '5小时前',
    title: '专科学历也能进大厂？我的亲身经历',
    excerpt: '没有本科学历，通过自学和项目积累，最终成功进入知名互联网公司…',
    tags: ['#专科学历', '#大厂面试', '#自学路径'],
    likes: 89,
    comments: 32
  },
  {
    userName: '阿布',
    badge: '副业',
    time: '1天前',
    title: '副业小程序开发，月入稳定5000+',
    excerpt: '分享下我做小程序外包的流程、报价与避坑指南…',
    tags: ['#小程序开发', '#副业收入'],
    likes: 76,
    comments: 18
  }
]

const FAKE_JOBS = [
  { id: '1', title: 'React前端开发工程师', company: '北京创新科技', city: '北京', salary: '15K-25K', tags: ['React', 'TypeScript', 'Taro'], isFriendlyForJuniorCollege: true, isFriendlyFor35Plus: true, description: '负责小程序与H5前端开发，组件化与性能优化', publishTime: '2小时前' },
  { id: '2', title: 'Java后端开发（兼职）', company: '上海创新科技', city: '上海', salary: '8K-12K', tags: ['Java', 'Spring', 'MySQL'], isFriendlyFor35Plus: true, isRemote: true, isPartTime: true, description: '参与后端接口开发与维护，支持弹性时间', publishTime: '5小时前' },
  { id: '3', title: '全栈开发工程师（远程+兼职）', company: '深圳互联', city: '远程', salary: '8K-15K', tags: ['Node.js', 'React', 'Prisma'], isFriendlyForJuniorCollege: true, isRemote: true, description: '负责前后端功能开发与对接', publishTime: '昨天' }
]

const FAKE_QUESTIONS = [
  { title: '35岁程序员如何突破职业瓶颈？', tags: ['#职业发展', '#35岁困惑'] },
  { title: '专科学历想进大厂，需要补什么？', tags: ['#学历提升', '#大厂面试'] },
  { title: '转行前端开发需要学习哪些技术栈？', tags: ['#前端开发', '#学习路径'] }
]

function SectionTitle(props: { text: string }) {
  return (
    <View className='section-title'>
      <Text className='section-title__bar' />
      <Text className='section-title__text'>{props.text}</Text>
    </View>
  )
}

function Index() {
  const [tabIndex, setTabIndex] = useState(0)

  const posts = useMemo(() => FAKE_POSTS, [])
  const jobs = useMemo(() => FAKE_JOBS, [])
  const questions = useMemo(() => FAKE_QUESTIONS, [])

  usePullDownRefresh(() => {
    // 假数据，无需请求；模拟 300ms 完成
    setTimeout(() => {
      Taro.stopPullDownRefresh()
    }, 300)
  })

  const handleClick = useCallback((idx: number) => setTabIndex(idx), [])

  // 旧的列表渲染已被组件化替代

  const renderPostCards = (items: any[]) => (
    <View>
      {items.map((p, idx) => (
        <PostCard key={idx} post={p} />
      ))}
    </View>
  )

  const renderQACards = (items: Question[]) => (
    <View>
      {items.map((q) => (
        <QACard key={q.id} question={q} />
      ))}
    </View>
  )
  const renderJobCards = (items: any[]) => (
    <View>
      {items.map((j, idx) => (
        <JobCard
          key={j.id || idx}
          job={{
            id: j.id || String(idx),
            title: j.title,
            company: j.company,
            location: j.city,
            salary: j.salary,
            tags: j.tags || [],
            description: j.description || '',
            publishTime: j.publishTime || '',
            isRemote: j.isRemote,
            isPartTime: j.isPartTime,
            isFriendlyFor35Plus: j.isFriendlyFor35Plus,
            isFriendlyForJuniorCollege: j.isFriendlyForJuniorCollege
          }}
        />
      ))}
    </View>
  )

  return (
    <View className='home-page'>
      <View className='hero'>
        <View className='hero__content'>
          <View className='hero__title'>专为你而建的社区</View>
          <View className='hero__sub'>专科毕业·35岁以上·互助成长</View>
        </View>
        <View className='hero__icon'>
          <Image src={homeCommunity} className='hero__icon-image' />
        </View>
      </View>

      <View className='grid-wrapper'>
        <View className='custom-grid'>
          {homeGrid.map((item, index) => (
            <View key={index} className='grid-item'>
              <Image src={item.image} className='grid-image' />
              <Text className='grid-text'>{item.value}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* 自定义分段切换，贴合设计稿（Taro 小程序可用） */}
      <View className='seg-tabs'>
        {tabList.map((t, i) => (
          <View
            key={t.title}
            className={`seg-tabs__item ${tabIndex === i ? 'seg-tabs__item--active' : ''}`}
            onClick={() => handleClick(i)}
          >
            <Text className='seg-tabs__text'>{t.title}</Text>
          </View>
        ))}
      </View>

      <View>
        {tabIndex === 0 && (
          <View>
            <SectionTitle text='热门分享' />
            {renderPostCards(posts)}
            <SectionTitle text='精选职位' />
            {renderJobCards(jobs)}
            <SectionTitle text='热门问答' />
            {renderQACards(questions as any)}
          </View>
        )}
        {tabIndex === 1 && (
          <View>
            {renderPostCards(posts)}
          </View>
        )}
        {tabIndex === 2 && (
          <View>
            {renderJobCards(jobs)}
          </View>
        )}
        {tabIndex === 3 && (
          <View>
            {renderQACards(questions as any)}
          </View>
        )}
      </View>
    </View>
  )
}

export default Index
