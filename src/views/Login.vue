<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'

const router = useRouter()

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)
const showPassword = ref(false)

const togglePassword = () => {
  showPassword.value = !showPassword.value
}

const login = async () => {
  error.value = ''

  if (!email.value || !password.value) {
    error.value = 'Please fill in all fields'
    return
  }

  loading.value = true

  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email.value,
        password: password.value
      })
    })

    if (!response.ok) {
      error.value = 'Invalid credentials'
      loading.value = false
      return
    }

    const user = await response.json()

    const userData = {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role
    }
    if (user.designation) {
      userData.designation = user.designation
    }
    if (user.classId !== undefined) {
      userData.classId = user.classId
    }
    if (user.sectionId !== undefined) {
      userData.sectionId = user.sectionId
    }
    if (user.subject) {
      userData.subject = user.subject
    }
    localStorage.setItem('user', JSON.stringify(userData))

    if (user.role === 'Admin') router.push('/admin')
    else if (user.role === 'Teacher') router.push('/teacher')
    else if (user.role === 'Student') router.push('/student')
    else if (user.role === 'Staff' && user.designation === 'Librarian') router.push('/staff/librarian')
    else if (user.role === 'Staff' && user.designation === 'Department Head') router.push('/staff/department-head')
  } catch (err) {
    error.value = 'Could not connect to server'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-layout">
    <Header />
    <div class="login-container">
      <div class="login-box">
        <div class="crest">SMS</div>
        <h2>Login</h2>

        <div class="form-group">
          <input
            type="email"
            v-model="email"
            placeholder=" "
            @keyup.enter="login"
          />
          <label>Email</label>
          <div class="underline"></div>
        </div>

        <div class="form-group">
          <input
            :type="showPassword ? 'text' : 'password'"
            v-model="password"
            placeholder=" "
            @keyup.enter="login"
          />
          <label>Password</label>
          <button type="button" class="toggle-pass" @click="togglePassword">
            {{ showPassword ? 'HIDE' : 'SHOW' }}
          </button>
          <div class="underline"></div>
        </div>

        <button @click="login" class="login-btn" :class="{ loading: loading }" :disabled="loading">
          <span class="spinner"></span>
          <span class="btn-label">{{ loading ? 'Logging in...' : 'Login' }}</span>
        </button>
        <p v-if="error" class="error">{{ error }}</p>
      </div>
    </div>
    <Footer />
  </div>
</template>

<style scoped>
.login-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  flex: 1;
  background-color: var(--bg-light);
  background-image:
    linear-gradient(rgba(106, 90, 205, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(106, 90, 205, 0.05) 1px, transparent 1px);
  background-size: 28px 28px;
}

.login-box {
  background: white;
  padding: 38px 36px 34px;
  border-radius: 14px;
  box-shadow: 0 20px 50px -18px rgba(42, 38, 64, 0.28), 0 2px 8px rgba(42, 38, 64, 0.06);
  width: 340px;
  opacity: 0;
  transform: translateY(14px);
  animation: rise 0.55s cubic-bezier(.2, .8, .2, 1) forwards;
}

@keyframes rise {
  to { opacity: 1; transform: translateY(0); }
}

.crest {
  width: 56px;
  height: 56px;
  margin: 0 auto 14px;
  border-radius: 50%;
  background: linear-gradient(155deg, var(--sidebar-bg), var(--sidebar-hover));
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: 700;
  font-size: 19px;
  position: relative;
  box-shadow: 0 6px 16px -6px rgba(42, 38, 64, 0.5);
}

.crest::after {
  content: '';
  position: absolute;
  inset: -5px;
  border-radius: 50%;
  border: 1px dashed rgba(106, 90, 205, 0.4);
}

.login-box h2 {
  text-align: center;
  margin-bottom: 26px;
  color: var(--text-dark);
}

.form-group {
  position: relative;
  margin-bottom: 20px;
}

.form-group input {
  width: 100%;
  padding: 18px 14px 8px;
  background: #eef0fb;
  border: 1.5px solid #dcdcee;
  border-radius: 9px;
  font-size: 15px;
  box-sizing: border-box;
  outline: none;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.form-group input:focus {
  border-color: #b7b3e0;
  background: #fff;
  box-shadow: 0 0 0 3px rgba(106, 90, 205, 0.1);
}

.form-group label {
  position: absolute;
  left: 14px;
  top: 16px;
  font-size: 14px;
  color: #7a7690;
  pointer-events: none;
  transform-origin: left top;
  transition: transform 0.15s ease, top 0.15s ease, color 0.15s ease;
}

.form-group input:focus + label,
.form-group input:not(:placeholder-shown) + label {
  top: 7px;
  transform: scale(0.72);
  color: var(--sidebar-active);
}

.underline {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 0;
  height: 2px;
  background: linear-gradient(90deg, #d98fae, #a79ad9);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.25s ease;
  border-radius: 2px;
}

.form-group input:focus ~ .underline {
  transform: scaleX(1);
}

.toggle-pass {
  position: absolute;
  right: 12px;
  top: 15px;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 12px;
  color: #7a7690;
  font-weight: 600;
  letter-spacing: 0.4px;
  padding: 4px 6px;
}

.toggle-pass:hover {
  color: var(--sidebar-active);
}

.login-btn {
  width: 100%;
  padding: 14px;
  background-color: var(--sidebar-bg);
  color: white;
  border: none;
  border-radius: 9px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  position: relative;
  transition: background-color 0.15s ease, transform 0.1s ease;
  box-shadow: 0 10px 20px -10px rgba(42, 38, 64, 0.6);
}

.login-btn:hover:not(:disabled) {
  background-color: var(--sidebar-hover);
}

.login-btn:active:not(:disabled) {
  transform: scale(0.98);
}

.login-btn:disabled {
  background-color: var(--sidebar-hover);
  opacity: 0.75;
  cursor: not-allowed;
}



@keyframes spin {
  to { transform: rotate(360deg); }
}



.error {
  color: #dc2626;
  text-align: center;
  margin-top: 16px;
  font-size: 14px;
  animation: shake 0.32s ease;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-6px); }
  75% { transform: translateX(6px); }
}
</style>