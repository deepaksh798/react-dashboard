import { Card, Row, Col, Statistic, Progress, Table, Button, Tag } from "antd";
import {
  UserOutlined,
  DollarOutlined,
  FileDoneOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { Space } from "antd";

const Dashboard = () => {
  const columns = [
    {
      title: "Project",
      dataIndex: "project",
      key: "project",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag color={status === "Active" ? "green" : "default"}>{status}</Tag>
      ),
    },
    {
      title: "Budget",
      dataIndex: "budget",
      key: "budget",
    },
  ];

  const data = [
    {
      key: "1",
      project: "Accounting SaaS",
      status: "Active",
      budget: "$12,000",
    },
    {
      key: "2",
      project: "HR Management",
      status: "Pending",
      budget: "$8,500",
    },
    {
      key: "3",
      project: "Analytics Dashboard",
      status: "Active",
      budget: "$15,200",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">
          Dashboard Overview
        </h1>
        <Button type="primary" icon={<PlusOutlined />}>
          New Project
        </Button>
      </div>

      {/* Stats Cards */}
      <Row gutter={16}>
        <Col span={8}>
          <Card className="rounded-xl">
            <Statistic
              title="Total Projects"
              value={24}
              prefix={<FileDoneOutlined />}
            />
          </Card>
        </Col>

        <Col span={8}>
          <Card className="rounded-xl">
            <Statistic
              title="Active Users"
              value={1_248}
              prefix={<UserOutlined />}
            />
          </Card>
        </Col>

        <Col span={8}>
          <Card className="rounded-xl">
            <Statistic
              title="Monthly Revenue"
              value={54230}
              prefix={<DollarOutlined />}
              precision={2}
            />
          </Card>
        </Col>
      </Row>

      {/* Progress Section */}
      <Row gutter={16}>
        <Col span={12}>
          <Card title="Project Completion" className="rounded-xl">
            <Progress percent={70} status="active" />
            <p className="mt-2 text-sm text-gray-500">
              Overall project completion rate
            </p>
          </Card>
        </Col>

        <Col span={12}>
          <Card title="Team Utilization" className="rounded-xl">
            <Progress percent={82} strokeColor="#111827" />
            <p className="mt-2 text-sm text-gray-500">
              Team workload efficiency
            </p>
          </Card>
        </Col>
      </Row>

      {/* Table Section */}

      <Col>
        <Space orientation="vertical" size="large" className="w-full">
          <Card title="Recent Projects" className="rounded-xl">
            <Table columns={columns} dataSource={data} pagination={false} />
          </Card>

          <Card title="Previous Projects" className="rounded-xl">
            <Table columns={columns} dataSource={data} pagination={false} />
          </Card>
        </Space>
      </Col>
    </div>
  );
};

export default Dashboard;
