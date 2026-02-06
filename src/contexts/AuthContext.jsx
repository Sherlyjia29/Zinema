import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const saved = localStorage.getItem("currentUser");
        if (saved) setUser(JSON.parse(saved));
    }, []);

    const register = (email,password) => {
        if(!email.toLowerCase().endsWith("@gmail.com"))
            return { success:false, message:"Email must use @gmail.com"}

        if((password.length < 6 || password.length > 8))
            return { success:false, message:"Password must be 6-8 characters"}

        const users = JSON.parse(localStorage.getItem("users")) || [];

        if(users.find(u => u.email === email))
            return { success:false, message:"Email already registered"}
        
        users.push({email, password});
        localStorage.setItem("users", JSON.stringify(users));

        return {success:true}
    };

    const login = (email,password) => {
        if(!email.toLowerCase().endsWith("@gmail.com"))
            return { success:false, message:"Email must use @gmail.com"}
        
        const users = JSON.parse(localStorage.getItem("users")) || [];
        const found = users.find(u => u.email === email && u.password === password);

        if(!found) return {success:false, message:"Invalid email or password"};

        localStorage.setItem("currentUser", JSON.stringify(found));
        setUser(found);

        return{success:true};
    }

    const logout = () => {
        localStorage.removeItem("currentUser");
        setUser(null);
    };

    return(
        <AuthContext.Provider value={{user, register, login, logout}}>
            {children}
        </AuthContext.Provider>
    );
};