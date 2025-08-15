import { PubLoginForm } from "work-boost";
import { Form } from "work-boost/antd";
const Login = () => {
  const [form] = Form.useForm();

  const signInConent = [
    { label: "用户名", field: "name" },
    { label: "密码", field: "password" },
  ];
  const signUpContent = [
    { label: "用户名", field: "name" },
    { label: "手机号", field: "phone" },
    { label: "密码", field: "password" },
  ];
  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {" "}
      <PubLoginForm
        form={form}
        theme="techno"
        signInConent={signInConent}
        signUpContent={signUpContent}
        onSubmit={() => {}}
        onForgetPassword={() => {}}
      />
    </div>
  );
};

export default Login;
