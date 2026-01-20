import { Layout, Typography, theme, Button } from "antd";
import { useAuth } from "@/hooks/useAuth";

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { token } = theme.useToken();
  const { user, signOut } = useAuth();

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: token.colorBgContainer,
          borderBottom: `1px solid ${token.colorBorder}`,
          padding: "0 24px",
        }}
      >
        <Title level={4} style={{ margin: 0 }}>
          Dashboard
        </Title>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Text type="secondary">
            {user ? `${user.firstName} ${user.lastName}` : "Logged in"}
          </Text>
          <Button onClick={signOut}>Logout</Button>
        </div>
      </Header>

      <Content
        style={{ padding: 24, background: token.colorBgLayout, flex: 1 }}
      >
        {children}
      </Content>

      <Footer
        style={{
          textAlign: "center",
          background: token.colorBgContainer,
          borderTop: `1px solid ${token.colorBorder}`,
        }}
      >
        <Text type="secondary">© {new Date().getFullYear()} Dashboard App</Text>
      </Footer>
    </Layout>
  );
}
