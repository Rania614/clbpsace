const TOKEN_KEY = 'collabspace.token'

export const tokenStorage = {
  get(): string | null {
    return localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY)
  },

  set(token: string, persist: boolean) {
    this.clear()
    const storage = persist ? localStorage : sessionStorage
    storage.setItem(TOKEN_KEY, token)
  },

  clear() {
    localStorage.removeItem(TOKEN_KEY)
    sessionStorage.removeItem(TOKEN_KEY)
  },
}
