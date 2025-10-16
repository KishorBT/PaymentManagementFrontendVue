import { ref } from 'vue';

// --- Mock Database ---
const users = ref([
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', createdAt: new Date().toISOString() },
  { id: 2, name: 'Bob Williams', email: 'bob@example.com', createdAt: new Date().toISOString() },
]);

const payments = ref([
  { id: 101, userId: 1, amount: 150.75, currency: 'USD', status: 'Completed', category: 'SaaS Subscription', createdAt: '2025-10-10T10:00:00Z', updatedAt: '2025-10-10T10:00:00Z' },
  { id: 102, userId: 2, amount: 899.99, currency: 'USD', status: 'Pending', category: 'Hardware Purchase', createdAt: '2025-10-11T11:30:00Z', updatedAt: '2025-10-11T11:30:00Z' },
  { id: 103, userId: 1, amount: 25.00, currency: 'EUR', status: 'Failed', category: 'Ad Campaign', createdAt: '2025-10-12T14:00:00Z', updatedAt: '2025-10-12T14:00:00Z' },
  { id: 104, userId: 2, amount: 500.00, currency: 'GBP', status: 'Completed', category: 'Consulting Fee', createdAt: '2025-10-13T09:00:00Z', updatedAt: '2025-10-13T09:00:00Z' },
]);

let nextUserId = 3;
let nextPaymentId = 105;

// --- API Functions ---
const simulateDelay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

// User Management
export const getUsers = async () => {
  await simulateDelay();
  return [...users.value];
};

export const addUser = async (userData) => {
  await simulateDelay();
  const newUser = {
    id: nextUserId++,
    ...userData,
    createdAt: new Date().toISOString()
  };
  users.value.push(newUser);
  return newUser;
};

// Payment Management
export const getPayments = async () => {
  await simulateDelay();
  // Join with user data
  return payments.value.map(payment => {
    const user = users.value.find(u => u.id === payment.userId);
    return { ...payment, userName: user ? user.name : 'Unknown User' };
  });
};

export const getPaymentById = async (id) => {
  await simulateDelay();
  const payment = payments.value.find(p => p.id === parseInt(id));
  if (payment) {
    const user = users.value.find(u => u.id === payment.userId);
    return { ...payment, userName: user ? user.name : 'Unknown User' };
  }
  return null;
};

export const addPayment = async (paymentData) => {
  await simulateDelay();
  const newPayment = {
    id: nextPaymentId++,
    ...paymentData,
    userId: parseInt(paymentData.userId),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  payments.value.push(newPayment);
  return newPayment;
};

export const updatePayment = async (id, paymentData) => {
  await simulateDelay();
  const index = payments.value.findIndex(p => p.id === parseInt(id));
  if (index !== -1) {
    payments.value[index] = {
      ...payments.value[index],
      ...paymentData,
      userId: parseInt(paymentData.userId),
      updatedAt: new Date().toISOString()
    };
    return payments.value[index];
  }
  return null;
};