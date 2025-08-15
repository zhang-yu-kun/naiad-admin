import { PubForm } from "work-boost";
import { Form, Input, Button } from "work-boost/antd";

const FormShow = () => {
  const [form] = Form.useForm();
  const options = [
    {
      label: "姓名",
      field: "name",
      component: <Input />,
      rules: [{ required: true, message: "请输入姓名" }],
    },
    { label: "年龄", field: "age", component: <Input /> },
    { label: "邮箱", field: "emile", component: <Input /> },
  ];
  return (
    <div>
      <div style={{ width: "40%" }}>
        <PubForm
          form={form}
          name="formShow"
          onFinish={() => {}}
          options={options}
          column={1}
        />
      </div>
      <Button htmlType="submit" type="primary">
        提交
      </Button>
    </div>
  );
};

export default FormShow;
