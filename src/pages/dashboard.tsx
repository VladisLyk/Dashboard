import React, { useMemo, useState } from "react";
import {
  Alert,
  Avatar,
  Badge,
  Card,
  Descriptions,
  Divider,
  Input,
  Progress,
  Space,
  Spin,
  Statistic,
  Table,
  Tag,
  Typography,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import { IdcardOutlined, MailOutlined, UserOutlined } from "@ant-design/icons";

import DashboardLayout from "@/components/DashboardLayout";
import Protected from "@/components/Protected";
import { useAuth } from "@/hooks/useAuth";
import { useFetchUsers } from "@/hooks/useFetchUsers";
import type { User } from "@/api/dummyApi";

import styles from "@/styles/Dashboard.module.scss";

const { Title, Text } = Typography;

export default function DashboardPage() {
  const { user } = useAuth();
  const { users, loading, error, refetch } = useFetchUsers();

  const [query, setQuery] = useState("");

  const filteredUsers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) =>
      `${u.firstName} ${u.lastName}`.toLowerCase().includes(q)
    );
  }, [users, query]);

  const columns: ColumnsType<User> = [
    {
      title: "First name",
      dataIndex: "firstName",
      key: "firstName",
      sorter: (a, b) => a.firstName.localeCompare(b.firstName),
    },
    {
      title: "Last name",
      dataIndex: "lastName",
      key: "lastName",
      sorter: (a, b) => a.lastName.localeCompare(b.lastName),
    },
    {
      title: "Age",
      dataIndex: "age",
      key: "age",
      width: 120,
      sorter: (a, b) => a.age - b.age,
    },
  ];

  return (
    <Protected>
      <DashboardLayout>
        <div className={styles.page}>
          <div className={styles.grid}>
            <Card className={styles.card} title="Personal profile">
              {user ? (
                <>
                  <div
                    style={{
                      display: "flex",
                      gap: 16,
                      alignItems: "center",
                    }}
                  >
                    <Avatar
                      size={72}
                      src={user.image}
                      icon={<UserOutlined />}
                    />

                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 6,
                      }}
                    >
                      <Title level={4} style={{ margin: 0 }}>
                        {user.firstName} {user.lastName}
                      </Title>

                      <Space size={8} wrap>
                        <Tag icon={<IdcardOutlined />}>ID: {user.id}</Tag>
                        <Tag>@{user.username}</Tag>
                        {user.gender && <Tag>{user.gender}</Tag>}
                        <Tag color="blue">{user.age} y.o.</Tag>
                      </Space>

                      <Space size={10} wrap>
                        <Text type="secondary">
                          <MailOutlined /> {user.email}
                        </Text>
                        {user.phone && (
                          <Text type="secondary">• {user.phone}</Text>
                        )}
                      </Space>
                    </div>
                  </div>

                  <Divider style={{ margin: "16px 0" }} />

                  <Descriptions bordered size="small" column={1}>
                    <Descriptions.Item label="Full name">
                      {user.firstName} {user.lastName}
                    </Descriptions.Item>
                    <Descriptions.Item label="Email">
                      {user.email}
                    </Descriptions.Item>
                    <Descriptions.Item label="Username">
                      @{user.username}
                    </Descriptions.Item>
                    <Descriptions.Item label="Age">
                      {user.age}
                    </Descriptions.Item>

                    {user.birthDate && (
                      <Descriptions.Item label="Birth date">
                        {user.birthDate}
                      </Descriptions.Item>
                    )}

                    {user.company?.name && (
                      <Descriptions.Item label="Company">
                        {user.company.name}
                        {user.company.title ? ` • ${user.company.title}` : ""}
                        {user.company.department
                          ? ` • ${user.company.department}`
                          : ""}
                      </Descriptions.Item>
                    )}

                    {(user.address?.city || user.address?.address) && (
                      <Descriptions.Item label="Address">
                        {[
                          user.address?.address,
                          user.address?.city,
                          user.address?.state,
                          user.address?.postalCode,
                          user.address?.country,
                        ]
                          .filter(Boolean)
                          .join(", ")}
                      </Descriptions.Item>
                    )}
                  </Descriptions>
                </>
              ) : (
                <Alert
                  type="warning"
                  message="No user data in store"
                  showIcon
                />
              )}
            </Card>

            <Card className={styles.card} title="Quick stats">
              <Space direction="vertical" size={14} style={{ width: "100%" }}>
                <Space
                  align="center"
                  style={{ justifyContent: "space-between", width: "100%" }}
                >
                  <Text type="secondary">Overview</Text>

                  <Badge
                    status={query.trim() ? "processing" : "default"}
                    text={query.trim() ? "Filtered" : "All users"}
                  />
                </Space>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                    gap: 12,
                  }}
                >
                  <Card size="small">
                    <Statistic title="Total users" value={users.length} />
                  </Card>

                  <Card size="small">
                    <Statistic
                      title="Showing now"
                      value={filteredUsers.length}
                    />
                  </Card>

                  <Card size="small">
                    <Statistic
                      title="Hidden"
                      value={Math.max(0, users.length - filteredUsers.length)}
                    />
                  </Card>
                </div>
              </Space>
            </Card>
          </div>

          <Card className={styles.card} title="Users">
            <Space direction="vertical" style={{ width: "100%" }} size={12}>
              <Input
                placeholder="Search by name..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                allowClear
              />

              {error && (
                <Alert
                  type="error"
                  message="Failed to load users"
                  description={error}
                  showIcon
                />
              )}

              {loading ? (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    padding: 24,
                  }}
                >
                  <Spin />
                </div>
              ) : (
                <div className={styles.tableWrap}>
                  <Table<User>
                    rowKey="id"
                    columns={columns}
                    dataSource={filteredUsers}
                    pagination={{ pageSize: 10, showSizeChanger: true }}
                  />
                </div>
              )}
            </Space>
          </Card>
        </div>
      </DashboardLayout>
    </Protected>
  );
}
