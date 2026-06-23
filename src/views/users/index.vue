<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import {
  SearchOutlined,
  ReloadOutlined,
  PlusOutlined,
  DeleteOutlined,
} from '@ant-design/icons-vue'
import { Modal, message } from 'ant-design-vue'
import type { TableColumnsType, TableProps } from 'ant-design-vue'

interface User {
  id: number
  name: string
  email: string
  role: string
  status: number
  createTime: string
}

const searchForm = reactive({
  name: '',
  role: '',
  status: '',
})

const tableData = ref<User[]>([
  { id: 1, name: '张三', email: 'zhangsan@example.com', role: '管理员', status: 1, createTime: '2025-01-15 10:30:00' },
  { id: 2, name: '李四', email: 'lisi@example.com', role: '编辑员', status: 1, createTime: '2025-02-20 14:22:00' },
  { id: 3, name: '王五', email: 'wangwu@example.com', role: '普通用户', status: 0, createTime: '2025-03-05 09:15:00' },
  { id: 4, name: '赵六', email: 'zhaoliu@example.com', role: '运营人员', status: 1, createTime: '2025-03-10 16:45:00' },
  { id: 5, name: '孙七', email: 'sunqi@example.com', role: '普通用户', status: 1, createTime: '2025-03-18 11:20:00' },
  { id: 6, name: '周八', email: 'zhouba@example.com', role: '编辑员', status: 0, createTime: '2025-04-01 08:30:00' },
])

const pagination = reactive({
  current: 1,
  pageSize: 10,
  total: 6,
})

const dialogVisible = ref(false)
const dialogTitle = ref('新增用户')
const formData = reactive<Partial<User>>({
  name: '',
  email: '',
  role: '',
  status: 1,
})

const selectedRowKeys = ref<number[]>([])

const rowSelection: TableProps<User>['rowSelection'] = {
  selectedRowKeys,
  onChange: (keys: number[]) => {
    selectedRowKeys.value = keys
  },
}

const columns: TableColumnsType<User> = [
  { title: 'ID', dataIndex: 'id', width: 80 },
  {
    title: '用户名',
    dataIndex: 'name',
    width: 150,
    customRender: ({ text }) => ({
      children: h('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } }, [
        h('a-avatar', { size: 28, style: { background: 'linear-gradient(135deg, #1890ff, #52c41a)', color: '#fff', fontSize: '12px', fontWeight: 600 } }, text.charAt(0)),
        h('span', text),
      ]),
    }),
  },
  { title: '邮箱', dataIndex: 'email', minWidth: 200 },
  {
    title: '角色',
    dataIndex: 'role',
    width: 120,
    customRender: ({ text }) => ({
      children: h('a-tag', { color: text === '管理员' ? 'red' : 'default' }, text),
    }),
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 100,
    customRender: ({ text }) => ({
      children: h('a-tag', { color: text === 1 ? 'success' : 'default' }, text === 1 ? '启用' : '禁用'),
    }),
  },
  { title: '创建时间', dataIndex: 'createTime', minWidth: 180 },
  {
    title: '操作',
    key: 'action',
    width: 150,
    fixed: 'right',
    customRender: ({ record }) => ({
      children: h('div', { style: { display: 'flex', gap: '8px' } }, [
        h('a-button', { type: 'link', size: 'small', onClick: () => handleEdit(record) }, '编辑'),
        h('a-button', { type: 'link', size: 'small', danger: true, onClick: () => handleDelete(record) }, '删除'),
      ]),
    }),
  },
]

function handleAdd() {
  dialogTitle.value = '新增用户'
  Object.assign(formData, { name: '', email: '', role: '', status: 1 })
  dialogVisible.value = true
}

function handleEdit(row: User) {
  dialogTitle.value = '编辑用户'
  Object.assign(formData, row)
  dialogVisible.value = true
}

function handleDelete(row: User) {
  Modal.confirm({
    title: '删除确认',
    content: `确定要删除用户 "${row.name}" 吗？`,
    okText: '确定删除',
    okType: 'danger',
    cancelText: '取消',
    onOk: () => {
      tableData.value = tableData.value.filter((u) => u.id !== row.id)
      message.success('删除成功')
    },
  })
}

function handleConfirm() {
  if (!formData.name || !formData.email) {
    message.warning('请填写完整信息')
    return
  }
  if (formData.id) {
    const idx = tableData.value.findIndex((u) => u.id === formData.id)
    if (idx !== -1) Object.assign(tableData.value[idx], formData)
    message.success('编辑成功')
  } else {
    tableData.value.unshift({
      id: Date.now(),
      name: formData.name!,
      email: formData.email!,
      role: formData.role || '普通用户',
      status: formData.status ?? 1,
      createTime: new Date().toLocaleString(),
    })
    message.success('新增成功')
  }
  dialogVisible.value = false
}

function handleSearch() {
  message.info('搜索功能可对接后端接口')
}

function handleReset() {
  searchForm.name = ''
  searchForm.role = ''
  searchForm.status = ''
}
</script>

<template>
  <DefaultLayout>
    <div class="users-page">
      <!-- 搜索区域 -->
      <a-card class="search-card" :bordered="false">
        <a-form :model="searchForm" layout="inline">
          <a-form-item label="用户名">
            <a-input v-model:value="searchForm.name" placeholder="请输入用户名" allow-clear style="width: 180px" />
          </a-form-item>
          <a-form-item label="角色">
            <a-select v-model:value="searchForm.role" placeholder="请选择角色" allow-clear style="width: 150px">
              <a-select-option value="管理员">管理员</a-select-option>
              <a-select-option value="编辑员">编辑员</a-select-option>
              <a-select-option value="普通用户">普通用户</a-select-option>
              <a-select-option value="运营人员">运营人员</a-select-option>
            </a-select>
          </a-form-item>
          <a-form-item label="状态">
            <a-select v-model:value="searchForm.status" placeholder="请选择状态" allow-clear style="width: 120px">
              <a-select-option value="1">启用</a-select-option>
              <a-select-option value="0">禁用</a-select-option>
            </a-select>
          </a-form-item>
          <a-form-item>
            <a-button type="primary" @click="handleSearch">
              <SearchOutlined /> 查询
            </a-button>
            <a-button style="margin-left: 8px" @click="handleReset">
              <ReloadOutlined /> 重置
            </a-button>
          </a-form-item>
        </a-form>
      </a-card>

      <!-- 表格区域 -->
      <a-card class="table-card" :bordered="false">
        <template #title>
          <div class="table-header">
            <span class="table-title">用户列表</span>
            <div class="table-actions">
              <a-button
                v-if="selectedRowKeys.length"
                danger
                size="small"
              >
                <DeleteOutlined /> 批量删除 ({{ selectedRowKeys.length }})
              </a-button>
              <a-button type="primary" @click="handleAdd">
                <PlusOutlined /> 新增用户
              </a-button>
            </div>
          </div>
        </template>

        <a-table
          :data-source="tableData"
          :columns="columns"
          :row-selection="rowSelection"
          :pagination="pagination"
          row-key="id"
        />
      </a-card>

      <!-- 新增/编辑弹窗 -->
      <a-modal v-model:open="dialogVisible" :title="dialogTitle" width="500px" :destroy-on-close="true">
        <a-form :model="formData" :label-col="{ span: 5 }" :wrapper-col="{ span: 19 }">
          <a-form-item label="用户名" required>
            <a-input v-model:value="formData.name" placeholder="请输入用户名" />
          </a-form-item>
          <a-form-item label="邮箱" required>
            <a-input v-model:value="formData.email" placeholder="请输入邮箱" />
          </a-form-item>
          <a-form-item label="角色">
            <a-select v-model:value="formData.role" placeholder="请选择角色" style="width: 100%">
              <a-select-option value="管理员">管理员</a-select-option>
              <a-select-option value="编辑员">编辑员</a-select-option>
              <a-select-option value="普通用户">普通用户</a-select-option>
              <a-select-option value="运营人员">运营人员</a-select-option>
            </a-select>
          </a-form-item>
          <a-form-item label="状态">
            <a-radio-group v-model:value="formData.status">
              <a-radio :value="1">启用</a-radio>
              <a-radio :value="0">禁用</a-radio>
            </a-radio-group>
          </a-form-item>
        </a-form>
        <template #footer>
          <a-button @click="dialogVisible = false">取 消</a-button>
          <a-button type="primary" @click="handleConfirm">确 定</a-button>
        </template>
      </a-modal>
    </div>
  </DefaultLayout>
</template>

<style scoped>
.users-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.search-card,
.table-card {
  border-radius: 12px;
}

.table-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.table-title {
  font-size: 16px;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.85);
}

.table-actions {
  display: flex;
  gap: 8px;
}
</style>
