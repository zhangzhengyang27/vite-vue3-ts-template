import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { describe, expect, it } from 'vitest'

import CounterPanel from './CounterPanel.vue'

describe('CounterPanel.vue', () => {
  it('渲染初始 count=0', () => {
    const wrapper = mount(CounterPanel, {
      global: { plugins: [createPinia()] },
    })
    expect(wrapper.text()).toContain('0')
  })

  it('点击 +1 后 count 自增为 1', async () => {
    const wrapper = mount(CounterPanel, {
      global: { plugins: [createPinia()] },
    })
    await wrapper.find('button').trigger('click')
    expect(wrapper.text()).toContain('1')
  })

  it('doubleCount 随 count 联动', async () => {
    const wrapper = mount(CounterPanel, {
      global: { plugins: [createPinia()] },
    })
    await wrapper.find('button').trigger('click')
    await wrapper.find('button').trigger('click')
    expect(wrapper.text()).toContain('double: 4')
  })
})
