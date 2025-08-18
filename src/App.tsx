import { NaiadRouter } from "naiad-router";
import RootLayout from "@components/RootLayout";

const App = () => {
  const routerConfig = {
    enter: "/home",
    notFound: "/404",
    page: {
      "/login": {
        path: "/login",
        label: "登录",
        loader: () => import("../src/components/Login"),
      },
      "/notFound": {
        path: "/notFound",
        label: "404页面",
        loader: () => import("../src/components/NotFound"),
      },
    },
    content: {
      "/404": {
        path: "/404",
        label: "404页面",
        loader: () => import("./components/NotFound"),
      },
      "/home": {
        path: "/home",
        label: "首页",
        loader: () => import("../src/pages/home"),
      },
      "/show/formShow": {
        path: "/show/formShow",
        label: "表单展示",
        loader: () => import("../src/pages/show/formShow"),
      },
      "/show/tableShow": {
        path: "/show/tableShow",
        label: "表格展示",
        loader: () => import("../src/pages/show/tableShow"),
      },
      "/show/storeShow": {
        path: "/show/storeShow",
        label: "状态库展示",
        loader: () => import("../src/pages/show/storeShow"),
      },
      "/show/dragDropShow": {
        path: "/show/dragDropShow",
        label: "拖拽库展示",
        loader: () => import("../src/pages/show/dragDropShow"),
      },
    },
  };
  return (
    <NaiadRouter
      mode="tabs"
      layout={<RootLayout />}
      routerConfig={routerConfig}
    />
  );
};

export default App;
