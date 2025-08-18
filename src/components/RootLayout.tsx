import { Outlet, TabsRouter, useNavigate } from "naiad-router";
import { PubLayout, WorkThemeProvider } from "work-boost";
import Wave from "../../public/水波_1755485704.svg";

const RootLayout = () => {
  const navigate = useNavigate();
  const menus = [
    {
      key: "/home",
      label: "首页",
    },
    {
      key: "show",
      label: "组件展示",
      children: [
        {
          key: "/show/tableShow",
          label: "列表展示",
        },
        {
          key: "/show/formShow",
          label: "表单展示",
        },
        {
          key: "/show/storeShow",
          label: "状态库展示",
        },
        {
          key: "/show/dragDropShow",
          label: "拖拽库展示",
        },
      ],
    },
  ];
  return (
    <WorkThemeProvider>
      <PubLayout
        menus={menus}
        LogoContent={
          <div
            style={{
              fontSize: 22,
              display: "flex",
              justifyContent: "center",
              alignItems: "end",
              marginTop: 10,
              fontWeight: "bold",
              color: "#1f1F1F",
            }}
          >
            <img width={40} src={Wave} alt="logo"></img>Naiad
          </div>
        }
        TabsContent={<TabsRouter />}
        HeaderContent={
          <p
            style={{
              width: "auto",
              height: "100%",
              margin: "0",
              fontSize: "22px",
              fontWeight: "bold",
              color: "#1f1F1F",
              display: "flex",
              alignItems: "center",
            }}
          >
            Naiad 中后台管理系统
          </p>
        }
        navigate={navigate}
      >
        <div
          style={{
            background: "#fff",
            width: "100%",
            height: "auto",
            padding: "5px 12px 20px",
          }}
        >
          <Outlet />
        </div>
      </PubLayout>
    </WorkThemeProvider>
  );
};

export default RootLayout;
