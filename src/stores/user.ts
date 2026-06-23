/**
 * @file user.ts
 * @description 用户store数据管理
 */
export default defineStore('userStore', () => {
  const userInfo = reactive({
    userId: '',
    userName: '',
    userAvatar: '',
    userRole: '',
    userEmail: '',
  })

  const isLoggedIn = computed(() => !!userInfo.userId)

  function setUserInfo(info: Partial<typeof userInfo>) {
    Object.assign(userInfo, info)
  }

  function reset() {
    userInfo.userId = ''
    userInfo.userName = ''
    userInfo.userAvatar = ''
    userInfo.userRole = ''
    userInfo.userEmail = ''
  }

  return { userInfo, isLoggedIn, setUserInfo, reset }
})
