import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import '../css/Auth.css';

function Auth(){
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const {login, register} = useAuth();
    const navigate = useNavigate();

    const handleSubmit = e => {
        e.preventDefault();

        const result = isLogin? login(email, password): register(email,password);

        if(!result.success) setError(result.message);
        else navigate("/");
    };

    return(
        <div className="auth">
            <h2 className="auth-header">{isLogin? "Login" : "Register"}</h2>

            <form onSubmit={handleSubmit} className="auth-form">
                <p className="email-header">Email</p>
                <input type="email" placeholder="Enter your email" className="email" value={email} onChange={e=>setEmail(e.target.value)}/>
                <p className="password-header">Password</p>
                <input type="password" placeholder="Enter your password" className="password" value={password} onChange={e=>setPassword(e.target.value)}/>

                <button type="submit" className="auth-button">
                    {isLogin?"Login":"Register"}
                </button>
      
                <div className="auth-errorbox">
                    {error && <p className="auth-error">{error}</p>}
                </div>
            </form>

            <p className="account" onClick={()=>{
                setIsLogin(!isLogin);
                setError("");}}>
                {isLogin? "Create new account":"Already have account?"}
            </p>
        </div>
    );   
};

export default Auth;