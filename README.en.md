# 🖥️ Vue 3 + Vite PC Starter - Integrated Common Configurations, Unified Development Paradigm

## ⚡ Features

- 🚀 Built with **Vue 3** + **Vite** + **TypeScript** for an excellent development experience
- 🖥️ Integrated **Ant Design Vue 4** PC UI component library, ready to use out of the box
- 🛠️ Auto-import components and APIs, no manual import required
- 📦 Auto-generated route configuration, file-system based routing
- 🔧 Integrated **ESLint** + **Prettier**, unified code style
- 🎨 Support for **Less** preprocessor
- 📊 State management with **Pinia**
- 🌐 Configured **Axios** interceptors and proxy, simplified API requests
- 🔒 Integrated **Crypto-js** encryption utility
- 📅 Integrated **Day.js** date handling library
- 🧰 Integrated **Radash** utility library for functional programming helpers
- 🔄 Multi-environment configuration support (dev / staging / prod)
- 📝 Complete TypeScript type support
- 🏗️ Built-in classic PC layout with Header + Sidebar + Content area

## 📦 Tech Stack

| Type        | Technology                       | Version |
| ----------- | --------------------------------- | ------- |
| Framework   | Vue                               | 3.5.x   |
| Build Tool  | Vite                              | 7.0.x   |
| Language    | TypeScript                        | 5.8.x   |
| UI Library  | Ant Design Vue                    | 4.x     |
| State Mgmt  | Pinia                             | 3.x     |
| Router      | Vue Router                        | 4.x     |
| HTTP Client | Axios                             | 1.9.x   |
| Utils       | VueUse / Day.js / Crypto-js / Radash       | latest  |
| Linting     | ESLint 9 (flat config) + Prettier | 9.x     |

## 🗒️ Project Structure

```
vue3-pc-starter/
├── .vscode/                   # VSCode configuration
│   └── settings.json          # Editor settings
├── public/                    # Static assets
├── src/
│   ├── assets/                # Resource files
│   │   └── style/             # Global styles & theme variables
│   ├── components/            # Public business components
│   ├── hooks/                 # Composition functions (useAuth, etc.)
│   ├── layouts/               # PC layout components
│   │   ├── DefaultLayout.vue  # Default layout (Header + Sidebar + Content)
│   │   └── components/        # AppHeader, AppSidebar
│   ├── views/                 # Page components (auto-generated routes)
│   │   ├── index.vue          # Home page
│   │   ├── users/             # User management
│   │   ├── dashboard/         # Dashboard
│   │   ├── settings/          # System settings
│   │   └── 404.vue            # 404 page
│   ├── router/                # Route configuration
│   ├── services/              # Axios封装 & API definitions
│   ├── stores/                # Pinia stores (config, user)
│   ├── utils/                 # Utilities (config, index, local-storage)
│   ├── App.vue                # Root component
│   └── main.ts                # Entry file
├── types/                     # TypeScript type definitions
│   └── auto/                  # Auto-generated type declaration files
├── .env.development           # Development environment variables
├── .env.staging               # Staging environment variables
├── .env.production            # Production environment variables
├── vite.config.ts             # Vite configuration
├── tsconfig.json              # TypeScript configuration
├── eslint.config.ts           # ESLint configuration
├── .prettierrc                # Prettier configuration
└── package.json               # Project dependencies
```

## 🚀 Quick Start

### Requirements

- Node.js >= 18.0.0
- npm >= 9.0.0

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Visit http://localhost:7789 to view the project

### Build

```bash
# Build for production
npm run build

# Build for staging
npm run build:staging

# Build for development
npm run build:dev
```

### Preview Build

```bash
npm run preview
```

## 📖 Development Guide

### Routing



```
src/views/
├── index.vue              # Home page (/)
├── 404.vue                # 404 page
├── login.vue              # Login page (/login)
├── dashboard/
│   └── index.vue          # Dashboard (/dashboard)
├── users/
│   └── index.vue          # User management (/users)
└── settings/
    └── index.vue          # System settings (/settings)
```

### Components

Ant Design Vue components are auto-imported, no manual import needed. Use them directly in templates:

```vue
<template>
  <a-button type="primary">Button</a-button>
  <a-table :columns="columns" :data-source="data" />
  <a-form :model="formState">
    <a-form-item label="Username">
      <a-input v-model:value="formState.username" />
    </a-form-item>
  </a-form>
</template>
```

### API Requests

Axios instance is configured in `src/services/axios.ts` with complete request/response interceptors:

- ✅ Auto-inject `Authorization: Bearer <token>` header
- ✅ Response 403 automatically redirects to login and clears token
- ✅ HTTP error codes (401 / 404 / 500) unified error handling

```typescript
import request from '@/services/axios'

// GET request
const res = await request<UserInfo>({ url: '/api/user/info', method: 'GET' })

// POST request
const res = await request<LoginResult>({
  url: '/api/user/login',
  method: 'POST',
  data: { username, password },
})
```

Maintain API definitions in `src/services/index.ts`:

```typescript
import request from './axios'

export const getUserInfo = () =>
  request<UserInfo>({ url: '/api/user/info', method: 'GET' })
export const login = (data: LoginParams) =>
  request<LoginResult>({ url: '/api/user/login', method: 'POST', data })
```

### State Management

Use Pinia for state management. Create stores in `src/stores` directory with Vue 3 Composition API:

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

### Environment Variables

Project supports multi-environment configuration. Define variables in different environment files:

```bash
# .env.development
VITE_API_BASE_URL=http://dev.api.example.com

# .env.staging
VITE_API_BASE_URL=http://staging.api.example.com

# .env.production
VITE_API_BASE_URL=https://api.example.com
```

Read configurations through `src/utils/config.ts` to avoid scattered `import.meta.env` calls:

```typescript
import { BASE_API, TOKEN_KEY } from '@/utils/config'
```

### Build Info Injection

During production build, build branch and time comments are automatically injected into the `<head>` of `index.html` for easy troubleshooting:

```html
<!-- Build Branch: master | Build Time: 2025/1/1 12:00:00 -->
```

## 🛠️ Code Standards

### Lint

```bash
npm run lint
```

### Format

```bash
npm run format
```

### Type Check

```bash
npm run type-check
```

## 📄 License

MIT
