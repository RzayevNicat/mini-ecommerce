import User from "../../components/User";
import LoginRegister from "../../components/LoginRegister";

interface dataType {
    id: number
    name: string,
    surname: string,
    imgUrl: string,
    email: string

}
const UserProfile = () => {

        const userString = localStorage.getItem("user");
        const user:dataType = userString ? JSON.parse(userString) : null
  

    return (
        <div>
            {
                user ? <User /> : <LoginRegister/>
            }
            
        </div>
    )
}

export default UserProfile