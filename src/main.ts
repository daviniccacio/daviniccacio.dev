import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

// Garante que ao dar F5 a página sempre comece no topo e sem hash residual na URL
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual'
}
if (window.location.hash) {
  history.replaceState(null, '', window.location.pathname + window.location.search)
}
window.scrollTo(0, 0)

createApp(App).mount('#app')
