import { useState, useCallback, useMemo } from 'react'
import { View, Text, ScrollView, Image } from '@tarojs/components'
import { AtList, AtListItem } from 'taro-ui'
import Taro, { usePullDownRefresh } from '@tarojs/taro'

import 'taro-ui/dist/style/components/list.scss'
import 'taro-ui/dist/style/components/grid.scss'
import './index.scss'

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
  { title: '35岁转行前端开发，终于拿到心仪 offer！', tags: ['#前端开发', '#转行经验', '#面试技巧'] },
  { title: '专科生如何在技术面试中脱颖而出？', tags: ['#专科学历', '#面试技巧'] },
  { title: '副业小程序开发，月入稳定5000+', tags: ['#小程序开发', '#副业收入'] }
]

const FAKE_JOBS = [
  { title: 'React前端开发工程师', company: '北京创新科技', city: '北京', salary: '15K-25K', tags: ['专科友好', '35+友好'] },
  { title: 'Java后端开发（兼职）', company: '上海创新科技', city: '上海', salary: '8K-12K', tags: ['35+友好', '远程', '兼职/副业'] },
  { title: '全栈开发工程师（远程+兼职）', company: '深圳互联', city: '远程', salary: '8K-15K', tags: ['专科友好', '远程'] }
]

const FAKE_QUESTIONS = [
  { title: '35岁程序员如何突破职业瓶颈？', tags: ['#职业发展', '#35岁困惑'] },
  { title: '专科学历想进大厂，需要补什么？', tags: ['#学历提升', '#大厂面试'] },
  { title: '转行前端开发需要学习哪些技术栈？', tags: ['#前端开发', '#学习路径'] }
]

function SectionTitle (props: { text: string }) {
  return (
    <View className='section-title'>
      <Text className='section-title__bar' />
      <Text className='section-title__text'>{props.text}</Text>
    </View>
  )
}

function Index () {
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

  const renderListItems = (items: any[], noteBuilder?: (item: any) => string) => (
    <AtList>
      {items.map((item, idx) => (
        <AtListItem key={idx} title={item.title} note={noteBuilder ? noteBuilder(item) : (item.tags || []).join(' ')} />
      ))}
    </AtList>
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

      <ScrollView scrollY style={{ height: '100vh' }}>
        {tabIndex === 0 && (
          <View>
            <SectionTitle text='热门分享' />
            {renderListItems(posts)}
            <SectionTitle text='精选职位' />
            {renderListItems(jobs, (j) => `${j.company} | ${j.city} | ${j.salary} | ${(j.tags || []).join(' / ')}`)}
            <SectionTitle text='热门问答' />
            {renderListItems(questions)}
          </View>
        )}
        {tabIndex === 1 && (
          <View>
            {renderListItems(posts)}
          </View>
        )}
        {tabIndex === 2 && (
          <View>
            {renderListItems(jobs, (j) => `${j.company} | ${j.city} | ${j.salary} | ${(j.tags || []).join(' / ')}`)}
          </View>
        )}
        {tabIndex === 3 && (
          <View>
            {renderListItems(questions)}
          </View>
        )}
      </ScrollView>
    </View>
  )
}

export default Index
