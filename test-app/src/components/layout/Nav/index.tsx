import { Menu } from "antd"
import { Header } from "antd/es/layout/layout"
import { Link, useSearchParams } from "react-router-dom"
import { paths } from "../../../core/paths"
import { useQuery } from "@tanstack/react-query"
import { getBasketForUser } from "../../../services/basket"
import { useEffect, useState } from "react"

interface dataType {
    id: number
    name: string,
    surname: string,
    imgUrl: string,
    email: string

}
const Nav = () => {
  const userId = '22';
  const { data } = useQuery({
    queryKey: ["basket", userId],
    queryFn: () => getBasketForUser(userId),
    initialData: [],
  });
  const [count, setCount] = useState(0);
        const userString = localStorage.getItem("user");
        const user:dataType = userString ? JSON.parse(userString) : null
  useEffect(() => {
    if (data) {
      const total = data.reduce((sum, element) => sum + element.quantity, 0);
      setCount(total);
    }
  }, [data]);

  const items1 = [
    {
      key: 1,
      label: <Link to={'/'}>Home</Link>,

    },
    {
      key: 2,
      label: <Link to={paths.products}>Products</Link>
    },
    {
      key: 3,
      label: <Link to={paths.user_profile}>{user ? 'User': 'Register'}</Link>
    },
    {
      key: 4,
      label: <Link to={paths.basket}>Basket <span style={{color:'red'}}>{count}</span></Link>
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