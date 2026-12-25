import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/login': {
       target: 'http://127.0.0.1:5001',
        changeOrigin: true,
      },
      '/check-session': {
        target: 'http://127.0.0.1:5001',
        changeOrigin: true,
      },
       '/logout': {
       target: 'http://127.0.0.1:5001',
        changeOrigin: true,
      },
      '/signup': {
  target: 'http://127.0.0.1:5001',
  changeOrigin: true,
},
      '/add_transaction': {
  target: 'http://127.0.0.1:5001',
  changeOrigin: true,
},"/get_transaction": {
  target: "http://127.0.0.1:5001",
  changeOrigin: true
},    "/total-income": {
      target: "http://127.0.0.1:5001",
      changeOrigin: true
    },
    "/total-expense": {
      target: "http://127.0.0.1:5001",
      changeOrigin: true
    },
    "/available_balance": {
      target: "http://127.0.0.1:5001",
      changeOrigin: true
    },"/delete": {
  target: "http://127.0.0.1:5001",
  changeOrigin: true,
},"/update_transaction": {
  target: "http://127.0.0.1:5001",
  changeOrigin: true,
},"/allocate": {
      target: "http://127.0.0.1:5001",
      changeOrigin: true,
    },"/get_allocate": {
  target: "http://127.0.0.1:5001",
  changeOrigin: true,
},"/envelope": {
  target: "http://127.0.0.1:5001",
  changeOrigin: true,
},"/get_envelope": {
  target: "http://127.0.0.1:5001",
  changeOrigin: true,
},"/user": {
  target: "http://127.0.0.1:5001",
  changeOrigin: true,
},"/chat": {
  target: "http://127.0.0.1:5001",
  changeOrigin: true,
},"/chat-history": {
    target: "http://127.0.0.1:5001",
    changeOrigin: true
},
    },
  },
})