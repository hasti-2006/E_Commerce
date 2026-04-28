import type { User } from '@/types/user'

interface StoredAccount {
  _id: string
  name: string
  email: string
  passwordHash: string
  isAdmin: boolean
}

const STORAGE_KEY = 'fashion_accounts'

const hashPassword = (password: string): string => {
  let hash = 0
  for (let i = 0; i < password.length; i++) {
    hash = (Math.imul(31, hash) + password.charCodeAt(i)) | 0
  }
  return btoa(`fashion:${hash}:${password.length}`)
}

const loadAccounts = (): StoredAccount[] => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
  } catch {
    return []
  }
}

const saveAccounts = (accounts: StoredAccount[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts))
}

export const authStore = {
  register(name: string, email: string, password: string): User {
    const accounts = loadAccounts()
    const normalised = email.trim().toLowerCase()

    if (accounts.find((a) => a.email === normalised)) {
      throw new Error('An account with this email already exists.')
    }

    const newAccount: StoredAccount = {
      _id: `u_${Date.now()}`,
      name: name.trim(),
      email: normalised,
      passwordHash: hashPassword(password),
      isAdmin: false,
    }

    saveAccounts([...accounts, newAccount])

    return {
      _id: newAccount._id,
      name: newAccount.name,
      email: newAccount.email,
      token: btoa(`${newAccount._id}:${Date.now()}`),
      isAdmin: false,
    }
  },

  login(email: string, password: string): User {
    const accounts = loadAccounts()
    const normalised = email.trim().toLowerCase()

    const account = accounts.find((a) => a.email === normalised)

    if (!account || account.passwordHash !== hashPassword(password)) {
      throw new Error('Incorrect email or password.')
    }

    return {
      _id: account._id,
      name: account.name,
      email: account.email,
      token: btoa(`${account._id}:${Date.now()}`),
      isAdmin: account.isAdmin,
    }
  },
}