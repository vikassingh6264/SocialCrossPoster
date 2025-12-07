export const decodeToken = (token) => {
  try {
    const base64Url = token.split('.')[1]
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    )
    return JSON.parse(jsonPayload)
  } catch (error) {
    return null
  }
}

export const getTokenExpirationDate = (token) => {
  const decoded = decodeToken(token)
  if (!decoded || !decoded.exp) {
    return null
  }
  return new Date(decoded.exp * 1000)
}

export const isTokenExpired = (token) => {
  const expirationDate = getTokenExpirationDate(token)
  if (!expirationDate) {
    return true
  }
  return expirationDate < new Date()
}
