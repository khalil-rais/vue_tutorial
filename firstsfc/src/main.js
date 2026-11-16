import { createApp } from 'vue'

import App from './App.vue'
import InfoBox from './components/InfoBox.vue'
import GrandChild from './components/GrandChild.vue'

const app = createApp(App)
app.component('info-box', InfoBox)
app.component('grand-child', GrandChild)
app.mount('#app')