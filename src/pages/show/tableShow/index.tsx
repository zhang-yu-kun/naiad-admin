import { useState } from "react";
import { PubSearch, PubTable } from "work-boost";
import { Form, Input } from "work-boost/antd";

const TableShow = () => {
  const [form] = Form.useForm();
  const [data] = useState<any[]>([
    { name: "林沐晴", age: "19" },
    { name: "陈逸飞", age: "22" },
    { name: "苏婉清", age: "24" },
    { name: "顾承泽", age: "20" },
    { name: "叶思琪", age: "18" },
    { name: "江昊然", age: "21" },
    { name: "白语嫣", age: "23" },
    { name: "韩子墨", age: "25" },
    { name: "唐若雪", age: "19" },
    { name: "程景行", age: "26" },
    { name: "许星澜", age: "18" },
    { name: "沈知意", age: "27" },
    { name: "陆景琛", age: "22" },
    { name: "贺婉宁", age: "20" },
    { name: "宋云深", age: "24" },
    { name: "乔欣怡", age: "19" },
    { name: "傅斯年", age: "21" },
    { name: "温若楠", age: "23" },
    { name: "谢言希", age: "18" },
    { name: "梁晨曦", age: "25" },
    { name: "周子睿", age: "20" },
    { name: "郑雨桐", age: "22" },
    { name: "何亦辰", age: "24" },
    { name: "吕婧瑶", age: "19" },
    { name: "彭昊然", age: "21" },
  ]);

  const options = [
    { label: "姓名", field: "name", component: <Input /> },
    { label: "年龄", field: "name", component: <Input /> },
    { label: "条件1", field: "name", component: <Input /> },
    { label: "条件2", field: "name", component: <Input /> },
    { label: "条件3", field: "name", component: <Input /> },
    { label: "条件4", field: "name", component: <Input /> },
    { label: "条件5", field: "name", component: <Input /> },
    { label: "条件6", field: "name", component: <Input /> },
  ];

  const colums = [
    { title: "姓名", dataIndex: "name" },
    { title: "年龄", dataIndex: "age" },
  ];
  return (
    <div>
      <PubSearch
        form={form}
        options={options}
        onFinish={() => {}}
        collapse={true}
      />
      <PubTable data={data} columns={colums} pageOption={{ isAuto: true }} />
    </div>
  );
};

export default TableShow;
