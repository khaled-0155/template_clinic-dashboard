import { UploadOutlined } from "@ant-design/icons";
import { Button, Upload } from "antd";
import { useState } from "react";

const SingleImageUpload = () => {
  const [fileList, setFileList] = useState([]);

  const handleChange = ({ fileList: newFileList }) => {
    // keep only last file
    setFileList(newFileList.slice(-1));
  };

  return (
    <Upload
      listType="picture-circle"
      fileList={fileList}
      onChange={handleChange}
      beforeUpload={() => false}
      maxCount={1}
    >
      {fileList.length < 1 && <Button icon={<UploadOutlined />} />}
    </Upload>
  );
};

export default SingleImageUpload;
