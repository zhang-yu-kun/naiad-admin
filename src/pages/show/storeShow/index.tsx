import useGlobalStore from "@/store/globalStore";
import { useState } from "react";
import { Input, Button } from "work-boost/antd";
const StoreShow = () => {
  const example = useGlobalStore.use.example();
  const setExample = useGlobalStore.use.setExample();
  const reSetExmple = useGlobalStore.use.reSetExmple();
  const [text, setText] = useState("");
  return (
    <div>
      <p style={{ marginBottom: 12 }}>{example}</p>
      <Input
        style={{ width: "300px", marginBottom: 12 }}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div>
        <Button
          style={{ marginRight: 12 }}
          type="primary"
          onClick={() => {
            setExample(text);
            setTimeout(() => {
              setText("");
            }, 1);
          }}
        >
          确认
        </Button>
        <Button onClick={() => reSetExmple()}>重置</Button>
      </div>
    </div>
  );
};

export default StoreShow;
