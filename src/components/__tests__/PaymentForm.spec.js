import { describe, it, expect, vi } from 'vitest'
// Import flushPromises from vue-test-utils
import { mount, flushPromises } from '@vue/test-utils'
import PaymentForm from '../../views/PaymentForm.vue'

// --- Mocks (No changes here) ---
const mockUsers = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }]
const mockPayment = { id: 101, userId: 1, amount: 150, currency: 'USD', status: 'Completed', category: 'SaaS' }

vi.mock('../../services/api', () => ({
  getUsers: vi.fn(() => Promise.resolve(mockUsers)),
  getPaymentById: vi.fn(() => Promise.resolve(mockPayment)),
  addPayment: vi.fn(() => Promise.resolve({})),
  updatePayment: vi.fn(() => Promise.resolve({}))
}))

const mockRouter = {
  push: vi.fn()
}
vi.mock('vue-router', () => ({
  useRouter: () => mockRouter
}))


// --- Tests ---
describe('PaymentForm.vue', () => {

  it('renders correctly in "Create New Payment" mode', async () => {
    const wrapper = mount(PaymentForm, {
      props: { id: null }
    })

    // THE FIX IS HERE TOO: Wait for the async `getUsers` call to finish
    await flushPromises()

    expect(wrapper.find('h1').text()).toBe('Create New Payment')

    const amountInput = wrapper.find('#amount')
    expect(amountInput.element.value).toBe('0')
  })

  // This was the failing test
  it('fetches and populates form data in "Edit Payment" mode', async () => {
    const wrapper = mount(PaymentForm, {
      props: { id: '101' }
    })

    // THE FIX IS HERE: Wait for all promises in onMounted to resolve
    // This ensures `isLoading` is false and the form is rendered before we check it.
    await flushPromises()

    expect(wrapper.find('h1').text()).toBe('Edit Payment')

    const amountInput = wrapper.find('#amount')
    expect(amountInput.element.value).toBe('150')

    const categoryInput = wrapper.find('#category')
    expect(categoryInput.element.value).toBe('SaaS')

    const statusSelect = wrapper.find('#status')
    expect(statusSelect.element.value).toBe('Completed')
  })
})
