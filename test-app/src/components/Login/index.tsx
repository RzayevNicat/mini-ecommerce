import { useState } from "react";
import { Form, Input, Button, Checkbox, Card, Typography, message } from "antd";
import { EyeInvisibleOutlined, EyeTwoTone, LockOutlined, UserOutlined } from "@ant-design/icons";
import axios from "axios";
import { saveToken } from "../../authService";

const { Text, Title } = Typography;

export default function Login({setLogOrReg}:any) {
  const [loading, setLoading] = useState(false);
  const onFinish = async (values:any) => {
    setLoading(true);
    try {
      // POST to your backend login endpoint
      const res = await axios.post("http://localhost:3000/login", {
        email: values.email,
        password: values.password,
      });
      // window.location.reload()
      history.back()

      // Example: save token and show success
      const token = res.data.access_token;
      console.log(res.data);
      
      if (token) saveToken(token);
      localStorage.setItem("user", JSON.stringify(res.data.data));
      message.success("Login successful");

   
      // redirect after login if needed:
      // window.location.href = "/dashboard";
    } catch (err:any) {
      console.error(err);
      const msg = err.response?.data?.message || "Login failed";
      message.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "94.6vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#f0f2f5",
      padding: 24
    }}>
      <Card style={{ width: 420, borderRadius: 8, boxShadow: "0 6px 18px rgba(0,0,0,0.06)" }}>
        <div style={{ textAlign: "center", marginBottom: 22 }}>
          <Title level={3} style={{ margin: 0 }}>Welcome Back</Title>
          <Text type="secondary">Sign in to your account</Text>
        </div>

        <Form
          name="login"
          layout="vertical"
          initialValues={{ remember: true }}
          onFinish={onFinish}
        >
          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: "Please input your email!" },
              { type: "email", message: "Enter a valid email" }
            ]}
          >
            <Input prefix={<UserOutlined />} placeholder="email@example.com" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Your password"
              iconRender={visible => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
            />
          </Form.Item>

          <Form.Item>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox>Remember me</Checkbox>
              </Form.Item>

              <a href="/forgot-password" style={{ fontSize: 14 }}>
                Forgot password?
              </a>
            </div>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              Sign in
            </Button>
          </Form.Item>

          <div style={{ textAlign: "center", display:'flex'}}>
            <Text type="secondary">Don't have an account? </Text>
            <p style={{ marginLeft: 6,color:'blue',cursor:"pointer" }} onClick={()=> setLogOrReg(true)}>Register</p>
          </div>
        </Form>
      </Card>
    </div>
  );
}