import { Link } from "react-router"
import "../auth.form.scss"
import { useAuth } from "../hooks/useAuth"
import { useState } from "react"
import { useNavigate } from "react-router"
const Login = () => {
    const { loading, handleLogin } = useAuth()

    const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    if (loading) {
        return (<main><h1>Loading......</h1></main>)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        await handleLogin({ email, password })
        navigate("/")

    }
    return (
        <>
            <main>
                <div className="form-container">
                    <h1>login</h1>
                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label htmlFor="email">Email</label>
                            <input type="email" id="email" name="email" placeholder="Enter your Email"
                                onChange={(e) => {
                                    setEmail(e.target.value)
                                }} />
                        </div>
                        <div className="input-group">
                            <label htmlFor="password">Password</label>
                            <input type="password" id="password" name="password" placeholder="Enter your password"
                                onChange={(e) => {
                                    setPassword(e.target.value)
                                }} />
                        </div>
                        <button className="button primary-button">Login</button>
                    </form>
                    <p>Already have an account ? <Link to={"/register"}>Register</Link></p>
                </div>
            </main>


        </>
    )
}
export default Login;