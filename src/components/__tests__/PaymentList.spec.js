// Add 'vi' to the import list from 'vitest'
import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import PaymentList from '../../views/PaymentList.vue'
import { RouterLinkStub } from '@vue/test-utils'

// Mock the API service
vi.mock('../../services/api', () => ({
  getPayments: vi.fn(() => Promise.resolve([
    { id: 101, userName: 'Alice', amount: 150.75, currency: 'USD', status: 'Completed', category: 'SaaS' },
    { id: 102, userName: 'Bob', amount: 899.99, currency: 'USD', status: 'Pending', category: 'Hardware' },
  ]))
}))

describe('PaymentList.vue', () => {
  it('renders a list of payments on mount', async () => {
    const wrapper = mount(PaymentList, {
      global: { stubs: { RouterLink: RouterLinkStub } }
    })
    
    // Wait for the async onMounted hook to complete
    await nextTick()
    await nextTick() // Sometimes need extra ticks for promises

    // Check that loading text is gone
    expect(wrapper.find('.loading').exists()).toBe(false)
    
    // Check that payment rows are rendered
    const rows = wrapper.findAll('tbody tr')
    expect(rows.length).toBe(2)
    expect(wrapper.text()).toContain('Alice')
    expect(wrapper.text()).toContain('Bob')
  })

  it('filters payments by status when the filter is changed', async () => {
    const wrapper = mount(PaymentList, {
      global: { stubs: { RouterLink: RouterLinkStub } }
    })
    
    // Wait for initial data load
    await nextTick()
    await nextTick()

    // Find the select dropdown and set its value
    const select = wrapper.find('#status-filter')
    await select.setValue('Pending')

    // Wait for the computed property to update the DOM
    await nextTick()

    const rows = wrapper.findAll('tbody tr')
    expect(rows.length).toBe(1)
    expect(wrapper.text()).toContain('Bob') // Only Bob's pending payment should show
    expect(wrapper.text()).not.toContain('Alice')
  })
})