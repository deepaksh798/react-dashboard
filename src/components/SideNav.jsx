import { Button, Menu } from "antd";
import {
  DashboardOutlined,
  MailOutlined,
  BarChartOutlined,
  AntDesignOutlined,
  PlusOutlined,
  FundProjectionScreenOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";

const SideNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className="w-64 bg-[#f6f8fa] border-r border-gray-200">
      {/*logo or title */}
      <div className="h-20 flex items-center px-4 gap-3 border-b border-gray-200">
        {/* Logo */}
        <AntDesignOutlined className="text-2xl text-blue-600" />

        {/* User info */}
        <div className="flex flex-col leading-tight">
          <span className="font-semibold text-gray-900">John's Space</span>
          <span className="text-sm text-gray-500">jons.graham@example.com</span>
        </div>
      </div>
      <Button className="w-full my-2" icon={<PlusOutlined />}>
        New Project
      </Button>

      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        onClick={(e) => navigate(e.key)}
        className="bg-transparent text-gray-700"
        items={[
          {
            key: "/",
            icon: <DashboardOutlined />,
            label: "Dashboard",
          },
          {
            key: "/inbox",
            icon: <MailOutlined />,
            label: "Inbox",
          },
          {
            key: "/projects",
            icon: <FundProjectionScreenOutlined />,
            label: "Projects",
            children: [
              {
                key: "/projects/all",
                label: "All Projects",
              },
              {
                key: "/projects/active",
                label: "Active Projects",
              },
              {
                key: "/projects/archived",
                label: "Archived",
              },
            ],
          },
          {
            key: "/report",
            icon: <BarChartOutlined />,
            label: "Report",
          },
        ]}
      />
    </aside>
  );
};

export default SideNav;
