import "./app.css";
import myLogo from "../../assets/gray-user-profile-icon-png-fP8Q1P.png";
interface dataType {
    id:number
    name:string,
    surname:string,
    imgUrl:string,
    email:string

}
const User = () => {

      const userString = localStorage.getItem("user");
    const user: dataType | null = userString ? JSON.parse(userString) : null;
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <img
          src={user?.imgUrl===null? myLogo:user?.imgUrl}
          alt={`${user?.name} ${user?.surname}`}
          style={styles.image}
        />
        <div style={styles.info}>
          <h2 style={styles.name}>
            {user?.name} {user?.surname}
          </h2>
          <p style={styles.email}>{user?.email}</p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    marginTop: "40px",
  },
  card: {
    display: "flex",
    alignItems: "center",
    gap: "30px",
    width: "500px",
    padding: "25px",
    borderRadius: "16px",
    background: "#ffffff",
    boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
  },
  image: {
    width: "150px",
    height: "150px",
    borderRadius: "50%",
    objectFit: "cover" as const,
    border: "4px solid #f0f0f0",
  },
  info: {
    flex: 1,
  },
  name: {
    margin: "0 0 10px",
    fontSize: "26px",
    fontWeight: "bold",
    color: "#333",
  },
  email: {
    margin: "0",
    fontSize: "18px",
    color: "#666",
  },
};

export default User;
