// import React from 'react';

import { Layout, Space } from "antd";
import CurrentUser from "./current-user";

const Header = () => {

    const headerStyle: React.CSSProperties = {
        backgroundColor: "#fff",
        padding: "0 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        position: "sticky",
        top: 0,
        zIndex: 999,
    }
    
    return (
        <Layout.Header style={headerStyle}>
            <Space align="center" size="middle">
                <CurrentUser />
            </Space>
        </Layout.Header>
    );
}

export default Header;
