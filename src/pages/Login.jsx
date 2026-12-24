import React, {useState, useEffect} from 'react'
import { useUser } from '../hooks/useUser'
import { useNavigate, Link } from 'react-router-dom'

const Login = () => {

    const {login} = useUser()
    const navigate = useNavigate()
    const [form, setForm] = useState({email: '', password: ''})
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false)


    const onSubmit = async(e) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        try {
            await login(form.email.trim(), form.password)
            navigate("/")
        } catch (error) {
            setError(error?.response.data?.message || 'Login Failed')
        } finally{
            setLoading(false)
        }
    }


  return (
    <div className='container'>
        <div className='card'>
            <h2>Login</h2>
            <form action="submit" onSubmit={onSubmit}>
                <div className='form-group'>
                    <label htmlFor="">Email</label>
                    <input type="email" name='email' value={form.email} onChange={(e)=> setForm({...form, email: e.target.value })} />
                </div>
                <div className='form-group'>
                    <label htmlFor="">Password</label>
                    <input type='password' name='password' value={form.password} onChange={(e)=> setForm({...form, password: e.target.value})}/>
                </div>
                <button>
                    {loading? "logging in" : "Login"}
                </button>
            </form>
            {error && <div className="error">{error}</div>}
            <div>
                <p>Do not have account? <Link to="/signup">Sign up</Link></p>
            </div>
        </div>
    </div>
  )
}

export default Login