const express = require('express')
const router = express.Router()
const User = require('../models/User')

// GET all users
router.get('/', async (req, res) => {
  try {
    const users = await User.find()
    res.json(users)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// POST create new user
router.post('/', async (req, res) => {
  try {
    const lastUser = await User.findOne().sort({ id: -1 })
    const nextId = lastUser ? lastUser.id + 1 : 1

    const newUser = new User({
      id: nextId,
      ...req.body
    })

    const savedUser = await newUser.save()
    res.status(201).json(savedUser)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// POST login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email, password })
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }
    res.json(user)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})
// PUT update user
router.put('/:id', async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(updatedUser)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// DELETE user
router.delete('/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id)
    res.json({ message: 'User deleted' })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// POST login
router.post('/login', async (req, res) => {
  try {
    const { email, password, role } = req.body
    const user = await User.findOne({ email, password, role })
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }
    res.json(user)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router