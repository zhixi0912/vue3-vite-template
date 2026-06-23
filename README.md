# 🖥️ Vue 3 + Vite PC 端开发脚手架 - 集成常用配置，统一开发范式，快速启动项目

## ⚡ 特性

- 🚀 基于 **Vue 3** + **Vite** + **TypeScript** 构建，开发体验极佳
- 🖥️ 集成 **Ant Design Vue 4** PC 端 UI 组件库，开箱即用
- 🛠️ 自动导入组件和 API，无需手动 import
- 📦 自动生成路由配置，基于文件系统的路由管理
- 🔧 集成 **ESLint** + **Prettier**，统一代码风格
- 🎨 支持 **Less** 预处理器
- 📊 使用 **Pinia** 进行状态管理
- 🌐 配置 **Axios** 拦截器和代理，简化接口请求
- 🔒 集成 **Crypto-js** 加密工具
- 📅 集成 **Day.js** 日期处理库
- 🧰 集成 **Radash** 实用工具库，提供函数式编程辅助
- 🔄 多环境配置支持（开发 / 预发布 / 生产）
- 📝 完整的 TypeScript 类型支持
- 🏗️ 内置 Header + Sidebar + 内容区经典 PC 布局
- 📅 集成 **Tailwind CSS 4** 样式处理器
## 📦 技术栈

| 类型      | 技术                              | 版本   |
| --------- | --------------------------------- | ------ |
| 框架      | Vue                               | 3.5.x  |
| 构建工具  | Vite                              | 7.0.x  |
| 语言      | TypeScript                        | 5.8.x  |
| UI 组件库 | Ant Design Vue                    | 4.x    |
| 状态管理  | Pinia                             | 3.x    |
| 路由      | Vue Router                        | 4.x    |
| HTTP 请求 | Axios                             | 1.9.x  |
| 工具库    | VueUse / Day.js / Crypto-js / Radash       | latest |
| 代码规范  | ESLint 9 (flat config) + Prettier | 9.x    |

## 🗒 项目文件结构说明

```
vue3-pc-starter/
├── .vscode/                   # VSCode 配置
│   └── settings.json          # 编辑器设置
├── public/                    # 静态资源
├── src/
│   ├── assets/                # 资源文件
│   │   └── style/             # 全局样式 & 主题变量
│   ├── components/            # 公共业务组件
│   ├── hooks/                 # 组合式函数（useAuth 等）
│   ├── layouts/               # PC 端布局组件
│   │   ├── DefaultLayout.vue  # 默认布局（Header + Sidebar + 内容区）
│   │   └── components/        # AppHeader、AppSidebar
│   ├── views/                 # 页面组件（自动生成路由）
│   │   ├── index.vue          # 首页 / 工作台
│   │   ├── users/             # 用户管理
│   │   ├── dashboard/         # 数据看板
│   │   ├── settings/          # 系统配置
│   │   └── 404.vue            # 404 页面
│   ├── router/                # 路由配置
│   ├── services/              # Axios 封装 & API 定义
│   ├── stores/                # Pinia 状态（config、user）
│   ├── utils/                 # 工具函数（config、index、local-storage）
│   ├── App.vue                # 根组件
│   └── main.ts                # 入口文件
├── types/                     # TypeScript 类型定义
│   └── auto/                  # 自动生成的类型声明文件
├── .env.development           # 开发环境变量
├── .env.staging               # 预发布环境变量
├── .env.production            # 生产环境变量
├── vite.config.ts             # Vite 配置
├── tsconfig.json              # TypeScript 配置
├── eslint.config.ts           # ESLint 配置
├── .prettierrc                # Prettier 配置
└── package.json               # 项目依赖
```

## 🚀 快速开始

### 环境要求

- Node.js >= 18.0.0
- npm >= 9.0.0

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:7789 查看项目

### 构建版本

```bash
# 构建生产环境
npm run build

# 构建预发布环境
npm run build:staging

# 构建开发环境
npm run build:dev
```

### 预览构建结果

```bash
npm run preview
```

## 📖 开发指南

### 路由管理



```
src/views/
├── index.vue              # 首页 (/)
├── 404.vue                # 404 页面
├── login.vue              # 登录页 (/login)
├── dashboard/
│   └── index.vue          # 数据看板 (/dashboard)
├── users/
│   └── index.vue          # 用户管理 (/users)
└── settings/
    └── index.vue          # 系统配置 (/settings)
```

### 组件使用

Ant Design Vue 组件会自动导入，无需手动 import，直接在模板中使用即可：

```vue
<template>
  <a-button type="primary">按钮</a-button>
  <a-table :columns="columns" :data-source="data" />
  <a-form :model="formState">
    <a-form-item label="用户名">
      <a-input v-model:value="formState.username" />
    </a-form-item>
  </a-form>
</template>
```

### API 请求

在 `src/services/axios.ts` 中配置了 Axios 实例，带有完整的请求/响应拦截器：

- ✅ 自动注入 `Authorization: Bearer <token>` 请求头
- ✅ 响应 403 自动跳转登录页并清除 Token
- ✅ HTTP 错误码（401 / 404 / 500）统一提示处理

```typescript
import request from '@/services/axios'

// GET 请求
const res = await request<UserInfo>({ url: '/api/user/info', method: 'GET' })

// POST 请求
const res = await request<LoginResult>({
  url: '/api/user/login',
  method: 'POST',
  data: { username, password },
})
```

在 `src/services/index.ts` 中统一维护 API 定义：

```typescript
import request from './axios'

export const getUserInfo = () =>
  request<UserInfo>({ url: '/api/user/info', method: 'GET' })
export const login = (data: LoginParams) =>
  request<LoginResult>({ url: '/api/user/login', method: 'POST', data })
```

### 状态管理

使用 Pinia 进行状态管理，在 `src/stores` 目录下创建 store，Vue 3 组合式 API 写法：

```typescript
// src/stores/user.ts
export default defineStore('userStore', () => {
  const userInfo = reactive({
    userId: '',
    userName: '',
    userAvatar: '',
  })

  function setUserInfo(info: UserInfo) {
    Object.assign(userInfo, info)
  }

  return { userInfo, setUserInfo }
})
```

### 环境变量

项目支持多环境配置，在不同环境文件中定义变量：

```bash
# .env.development
VITE_API_BASE_URL=http://dev.api.example.com

# .env.staging
VITE_API_BASE_URL=http://staging.api.example.com

# .env.production
VITE_API_BASE_URL=https://api.example.com
```

在代码中通过 `src/utils/config.ts` 统一读取配置，避免散落的 `import.meta.env` 调用：

```typescript
import { BASE_API, TOKEN_KEY } from '@/utils/config'
```

### 构建信息注入

生产构建时，会自动在 `index.html` 头部注入构建分支和时间注释，方便线上问题排查：

```html
<!-- Build Branch: master | Build Time: 2025/1/1 12:00:00 -->
```

## 🛠️ 代码规范

### 代码检查

```bash
npm run lint
```

### 代码格式化

```bash
npm run format
```

### 类型检查

```bash
npm run type-check
```

## 📄 License

MIT
