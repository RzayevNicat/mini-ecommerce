import React from "react";
import "./app.css";
import { useQuery } from "@tanstack/react-query";
import { Spin } from "antd";
import { getUser } from "../../services/get-products";

const User = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["user"],
    queryFn: () => getUser(1),
  });

  if (isLoading) return <Spin />;
  if (error instanceof Error) return <p>Error: {error.message}</p>;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <img
          src={data?.imgUrl}
          alt={`${data?.name} ${data?.surname}`}
          style={styles.image}
        />
        <div style={styles.info}>
          <h2 style={styles.name}>
            {data?.name} {data?.surname}
          </h2>
          <p style={styles.email}>{data?.email}</p>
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
