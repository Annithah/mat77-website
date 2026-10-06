export function isAdminHost() {
  return window.location.hostname.toLowerCase().startsWith('admin.')
}

export function adminBasename() {
  return isAdminHost() ? '/' : '/admin'
}

export function adminLoginPath() {
  return isAdminHost() ? '/login' : '/admin/login'
}
