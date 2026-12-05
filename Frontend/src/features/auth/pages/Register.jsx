import { useState } from 'react'
import { Link } from 'react-router'

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((currentData) => ({ ...currentData, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#1a0b10] px-4 py-12 text-white">
      <section className="relative w-full max-w-md rounded-3xl border border-white/10 bg-[#120d14]/90 p-8 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-10">
        <div className="mb-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#d89aaa]">Get started</p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Create your account</h1>
          <p className="mt-3 text-sm leading-6 text-zinc-400">Sign up to get started.</p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="register-username" className="mb-2 block text-sm font-medium text-zinc-200">Username</label>
            <input
              autoComplete="username"
              className="w-full rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-[#a63d58] focus:ring-2 focus:ring-[#800020]/20"
              id="register-username"
              name="username"
              onChange={handleChange}
              placeholder="Choose a username"
              required
              type="text"
              value={formData.username}
            />
          </div>

          <div>
            <label htmlFor="register-email" className="mb-2 block text-sm font-medium text-zinc-200">Email address</label>
            <input
              autoComplete="email"
              className="w-full rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-[#a63d58] focus:ring-2 focus:ring-[#800020]/20"
              id="register-email"
              name="email"
              onChange={handleChange}
              placeholder="you@example.com"
              required
              type="email"
              value={formData.email}
            />
          </div>

          <div>
            <label htmlFor="register-password" className="mb-2 block text-sm font-medium text-zinc-200">Password</label>
            <input
              autoComplete="new-password"
              className="w-full rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-[#a63d58] focus:ring-2 focus:ring-[#800020]/20"
              id="register-password"
              name="password"
              onChange={handleChange}
              placeholder="Create a password"
              required
              type="password"
              value={formData.password}
            />
          </div>

          <button
            className="w-full rounded-xl bg-[#800020] px-4 py-3 font-semibold shadow-lg shadow-rose-950/40 transition hover:bg-[#660019] focus:outline-none focus:ring-2 focus:ring-[#d89aaa] focus:ring-offset-2 focus:ring-offset-[#120d14]"
            type="submit"
          >
            Create account
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-zinc-400">
          Already have an account?{' '}
          <Link className="font-medium text-[#d89aaa] transition hover:text-[#efc2ce]" to="/login">Sign in</Link>
        </p>
      </section>
    </main>
  )
}

export default Register
