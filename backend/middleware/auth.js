import jwt from 'jsonwebtoken'

// Checks if the user is logged in (token is valid)
export const verifyToken = (req, res, next) => {
  // The frontend sends the token like this: "Bearer <token>"
  const header = req.headers.authorization

  if (!header) {
    return res.status(401).json({ message: 'Please login first' })
  }

  const token = header.split(' ')[1]

  try {
    // Open the token using JWT_SECRET
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded // now req.user.id and req.user.role are available
    next()
  } catch (err) {
    res.status(401).json({ message: 'Invalid token, please login again' })
  }
}

// Checks if the user is an admin
export const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Only admin can do this' })
  }
  next()
}
