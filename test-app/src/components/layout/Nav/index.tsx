import { Menu } from "antd"
import { Header } from "antd/es/layout/layout"
import { Link } from "react-router-dom"
import { paths } from "../../../core/paths"


const Nav = () => {
      const items1= [
    {
      key :1,
      label:<Link to={'/'}>Home</Link>,
      
    },
    {
      key :2,
      label:<Link to={paths.products}>Products</Link>
    },
    {
      key :3,
      label:<Link to={paths.user}>User</Link>
    },
    {
      key :4,
      label:<Link to={paths.basket}>Basket</Link>
    }
  ]
  return (
    <div>
          <Header style={{ display: 'flex', alignItems: 'center' }}>
        <div className="demo-logo" />
        <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={['1']}
          items={items1}
          style={{ flex: 1, minWidth: 0 }}
        />
      </Header>
    </div>
  )
}

export default Nav