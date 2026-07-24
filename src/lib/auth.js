const ADMIN_USERNAME = 'misa.bloomstudio'
const ADMIN_PASSWORD = 'Bl00m@shariq'

export const AUTH_SESSION_KEY = 'misabloom-admin-auth'

export function verifyCredentials(username, password) {
  return username === ADMIN_USERNAME && password === ADMIN_PASSWORD
}
