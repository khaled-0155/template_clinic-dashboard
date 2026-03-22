import { Layout } from "antd";
import { useState } from "react";
import { Outlet } from "react-router-dom";

import FooterBar from "./Footer";
import HeaderBar from "./Header";
import Sidebar from "./Sidebar";

const { Content } = Layout;

const MainLayout = () => {
  const [collapsed, setCollapsed] = useState(true);
  const [pinned, setPinned] = useState(false);

  return (
    <Layout className="app-layout">
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        pinned={pinned}
        setPinned={setPinned}
      />

      <Layout className="main-layout">
        <HeaderBar
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          pinned={pinned}
          setPinned={setPinned}
        />

        <Content className="main-content">
          <Outlet />
        </Content>

        <FooterBar />
      </Layout>
    </Layout>
  );
};

export default MainLayout;
