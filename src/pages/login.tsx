import { Alert, Button, Card, Form, Input, Typography, Space } from "antd";
import { useAuth } from "@/hooks/useAuth";
import styles from "@/styles/Login.module.scss";
import { useEffect } from "react";
import { useRouter } from "next/router";

const { Title, Text } = Typography;

type LoginFormValues = {
  username: string;
  password: string;
};

export default function LoginPage() {
  const router = useRouter();
  const { login, loading, error, isAuth } = useAuth();
  const [form] = Form.useForm<LoginFormValues>();

  useEffect(() => {
    if (isAuth) router.replace("/dashboard");
  }, [isAuth, router]);

  const fillDemo = () => {
    form.setFieldsValue({ username: "sophiab", password: "sophiabpass" });
  };

  const onFinish = (values: LoginFormValues) => {
    login(values.username, values.password);
  };

  return (
    <div className={styles.page}>
      <Card className={styles.card}>
        <Title level={3} style={{ marginTop: 0 }}>
          Login
        </Title>

        <div style={{ height: 12 }} />

        {error && (
          <Alert
            type="error"
            message="Login failed"
            description={error}
            showIcon
            style={{ marginBottom: 12 }}
          />
        )}

        <Form<LoginFormValues>
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{ username: "", password: "" }}
        >
          <Form.Item
            label="Username"
            name="username"
            rules={[
              { required: true, message: "Enter username" },
              { min: 3, message: "At least 3 characters" },
            ]}
          >
            <Input placeholder="sophiab" autoComplete="username" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Enter password" }]}
          >
            <Input.Password
              placeholder="sophiabpass"
              autoComplete="current-password"
            />
          </Form.Item>

          <Space direction="vertical" style={{ width: "100%" }} size={10}>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              disabled={loading}
            >
              Sign in
            </Button>

            <Button onClick={fillDemo} block disabled={loading}>
              Fill demo credentials
            </Button>
          </Space>
        </Form>
      </Card>
    </div>
  );
}
