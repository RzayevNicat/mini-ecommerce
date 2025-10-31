import { useState } from 'react'
import Login from '../Login'
import RegisterForm from '../Register'

const LoginRegister = () => {
    const [logOrReg, setLogOrReg] = useState(false)
    return (
        <div>
            {
                logOrReg ? <RegisterForm setLogOrReg={setLogOrReg}/> : <Login setLogOrReg={setLogOrReg}/>
            }

        </div>
    )
}

export default LoginRegister