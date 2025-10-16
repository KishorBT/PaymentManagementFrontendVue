import { createRouter, createWebHistory } from 'vue-router'
import UserList from '../views/UserList.vue'
import UserForm from '../views/UserForm.vue'
import PaymentList from '../views/PaymentList.vue'
import PaymentForm from '../views/PaymentForm.vue'
import PaymentDetail from '../views/PaymentDetail.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/payments',
    },
    {
      path: '/users',
      name: 'UserList',
      component: UserList,
    },
    {
      path: '/users/new',
      name: 'UserCreate',
      component: UserForm,
    },
    {
      path: '/payments',
      name: 'PaymentList',
      component: PaymentList,
    },
    {
      path: '/payments/new',
      name: 'PaymentCreate',
      component: PaymentForm,
    },
    {
      path: '/payments/:id',
      name: 'PaymentDetail',
      component: PaymentDetail,
      props: true, // This passes the route param 'id' as a component prop
    },
    {
      path: '/payments/:id/edit',
      name: 'PaymentEdit',
      component: PaymentForm,
      props: true,
    },
  ],
})

export default router
