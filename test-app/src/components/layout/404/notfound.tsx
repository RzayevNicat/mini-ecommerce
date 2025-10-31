
import { Button, Result } from "antd";
import { useNavigate } from "react-router-dom";
import { paths } from "../../../core/paths";

function NotFound() {
  const navigate = useNavigate();
  return (
    <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <Result
        status="404"
        title="404"
        subTitle={"Xəta baş verdi."}
        extra={
          <Button type="primary" onClick={() => navigate(paths.home)}>
            Geri qayıt
          </Button>
        }
      />
    </div>
  );
}

export default NotFound;