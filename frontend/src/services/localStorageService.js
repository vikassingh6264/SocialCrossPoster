// LocalStorage-based backend simulation for demo purposes

const USERS_KEY = 'crossposter_users'
const PLATFORMS_KEY = 'crossposter_platforms'

// Helper to get all users
const getUsers = () => {
  const users = localStorage.getItem(USERS_KEY)
  return users ? JSON.parse(users) : []
}

// Helper to save users
const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

// Helper to get all platform connections
const getPlatformConnections = () => {
  const platforms = localStorage.getItem(PLATFORMS_KEY)
  return platforms ? JSON.parse(platforms) : []
}

// Helper to save platform connections
const savePlatformConnections = (platforms) => {
  localStorage.setItem(PLATFORMS_KEY, JSON.stringify(platforms))
}

// Simple JWT token generation (not secure, just for demo)
const generateToken = (userId, email) => {
  const payload = {
    userId,
    email,
    exp: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
  }
  return btoa(JSON.stringify(payload))
}

// Simple password hashing (not secure, just for demo)
const hashPassword = (password) => {
  return btoa(password + '_hashed')
}

const verifyPassword = (password, hash) => {
  return hashPassword(password) === hash
}

const localStorageService = {
  // Register user
  register(name, email, password) {
    const users = getUsers()
    
    // Check if email exists
    if (users.find(u => u.email === email)) {
      throw new Error('Email already exists')
    }
    
    // Create new user
    const newUser = {
      id: Date.now(),
      name,
      email,
      password: hashPassword(password),
      createdAt: new Date().toISOString()
    }
    
    users.push(newUser)
    saveUsers(users)
    
    // Generate token
    const token = generateToken(newUser.id, newUser.email)
    
    return {
      token,
      userId: newUser.id,
      name: newUser.name,
      email: newUser.email
    }
  },

  // Login user
  login(email, password) {
    const users = getUsers()
    const user = users.find(u => u.email === email)
    
    if (!user) {
      throw new Error('Invalid email or password')
    }
    
    if (!verifyPassword(password, user.password)) {
      throw new Error('Invalid email or password')
    }
    
    // Generate token
    const token = generateToken(user.id, user.email)
    
    return {
      token,
      userId: user.id,
      name: user.name,
      email: user.email
    }
  },

  // Get connected platforms for user
  getPlatforms(userId) {
    const connections = getPlatformConnections()
    const userConnections = connections.filter(c => c.userId === userId)
    
    // All supported platforms
    const allPlatforms = [
      'TWITTER', 
      'LINKEDIN', 
      'INSTAGRAM', 
      'FACEBOOK', 
      'TIKTOK', 
      'YOUTUBE', 
      'PINTEREST', 
      'THREADS'
    ]
    
    return allPlatforms.map(platform => {
      const connection = userConnections.find(c => c.platform === platform)
      return {
        platform,
        connected: !!connection,
        connectedAt: connection ? connection.connectedAt : null
      }
    })
  },

  // Connect platform
  connectPlatform(userId, platform) {
    const connections = getPlatformConnections()
    
    // Check if already connected
    if (connections.find(c => c.userId === userId && c.platform === platform)) {
      throw new Error('Platform already connected')
    }
    
    // Create connection
    const newConnection = {
      id: Date.now(),
      userId,
      platform,
      accessToken: 'dummy_access_token_' + Math.random().toString(36).substr(2, 9),
      refreshToken: 'dummy_refresh_token_' + Math.random().toString(36).substr(2, 9),
      connectedAt: new Date().toISOString()
    }
    
    connections.push(newConnection)
    savePlatformConnections(connections)
    
    return {
      platform,
      connected: true,
      connectedAt: newConnection.connectedAt
    }
  },

  // Disconnect platform
  disconnectPlatform(userId, platform) {
    const connections = getPlatformConnections()
    
    // Check if connected
    const index = connections.findIndex(c => c.userId === userId && c.platform === platform)
    if (index === -1) {
      throw new Error('Platform not connected')
    }
    
    // Remove connection
    connections.splice(index, 1)
    savePlatformConnections(connections)
    
    return {
      platform,
      connected: false,
      connectedAt: null
    }
  }
}

export default localStorageService
