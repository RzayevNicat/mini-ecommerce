
import { Layout } from 'antd';

const { Footer } = Layout;
export const Foot = () => {
  return (
            <Footer style={{ textAlign: 'center' }}>
          Rzayev ©{new Date().getFullYear()} Created by Ant UED
        </Footer>
  )
}
