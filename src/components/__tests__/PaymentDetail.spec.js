// Add 'vi' to the import list from 'vitest'
import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import PaymentDetail from '../../views/PaymentDetail.vue'
import { RouterLinkStub } from '@vue/test-utils'

const mockPayment = {
  id: 101,
  userId: 1,
  userName: 'Alice',
  amount: 150.75,
  currency: 'USD',
  status: 'Completed',
  category: 'SaaS Subscription',
  createdAt: '2025-10-10T10:00:00Z',
  updatedAt: '2025-10-10T10:00:00Z'
}

// Mock the API service
vi.mock('../../services/api', () => ({
  getPaymentById: vi.fn((id) => {
    if (id === '101') {
      return Promise.resolve(mockPayment)
    }
    return Promise.resolve(null)
  })
}))

describe('PaymentDetail.vue', () => {
  it('fetches and displays payment details for a valid ID', async () => {
    const wrapper = mount(PaymentDetail, {
      props: { id: '101' },
      global: { stubs: { RouterLink: RouterLinkStub } }
    })

    await nextTick()
    await nextTick()

    expect(wrapper.text()).toContain('Payment Details')
    expect(wrapper.text()).toContain('Payment ID: 101')
    expect(wrapper.text()).toContain('User: Alice')
    expect(wrapper.text()).toContain('Amount: 150.75 USD')
    expect(wrapper.text()).toContain('SaaS Subscription')
  })

  it('displays a "not found" error message for an invalid ID', async () => {
    const wrapper = mount(PaymentDetail, {
      props: { id: '999' }, // Invalid ID
      global: { stubs: { RouterLink: RouterLinkStub } }
    })

    await nextTick()
    await nextTick()

    expect(wrapper.find('.error').exists()).toBe(true)
    expect(wrapper.text()).toContain('Payment not found')
  })
})