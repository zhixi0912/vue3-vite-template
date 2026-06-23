<script setup lang="ts">
import AppHeader from './components/AppHeader.vue'
import AppSidebar from './components/AppSidebar.vue'
import useConfigStore from '@/stores/config'

const configStore = useConfigStore()
const isCollapsed = ref((configStore.config as Record<string, boolean>).sidebarCollapsed ?? false)

function toggleSidebar() {
  isCollapsed.value = !isCollapsed.value
  configStore.setLocal({ ...configStore.config as Record<string, boolean>, sidebarCollapsed: isCollapsed.value })
}
</script>

<template>
  <div class="default-layout">
    <AppHeader :is-collapsed="isCollapsed" @toggle="toggleSidebar" />
    <div class="layout-body">
      <AppSidebar :collapsed="isCollapsed" />
      <main class="layout-main">
        <div class="layout-content">
          <slot></slot>
          <!-- <RouterView v-slot="{ Component  }">
            <Transition name="fade" mode="out-in">
              <component :is="Component" v-if="Component"/>
            </Transition>
          </RouterView> -->
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.default-layout {
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
  background-color: var(--ant-bg-color-page);
}

.layout-body {
  display: flex;
  flex: 1;
  overflow: hidden;
}

.layout-main {
  flex: 1;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.layout-content {
  flex: 1;
  padding: 16px;
  overflow-y: auto;
}
</style>
