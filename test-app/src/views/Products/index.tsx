import { Button, Card, Spin } from "antd";
import { useNavigate } from "react-router-dom";
import { paths } from "../../core/paths";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../../services/get-products";
import { useEffect, useState } from "react";
import { Container } from "../../components/templates/Container";
import './products.css'
import { Alerts } from "../../components/templates/Alert/alert";
import { useAddToBasket } from "../../services/basket";
const { Meta } = Card;
function Products() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('')
  const [searchDebounce, setSearchDebounce] = useState('')
  const [state, setState] = useState({
    page: 1,
    brand: '',
    sort: ''
  })

  const toggleSort = (field: "name" | "price") => {
    let newSort = "";

    if (state.sort === "") {
      newSort = `${field}_asc`;
    } else if (state.sort === `${field}_asc`) {
      newSort = `${field}_desc`;
    }
    else {
      newSort = `${field}_asc`;
    }

    setState({ ...state, sort: newSort });

  };
  const { data, isLoading } = useQuery({
    queryKey: ["products", state, searchDebounce],
    queryFn: () => getProducts(state, searchDebounce),
    placeholderData: (prev) => prev,
  });
    const { mutate, isPending,error } = useAddToBasket();
    const handleAdd = (product_id: number) => {
      mutate({ userId: 1, productId: product_id, quantity: 1 }); // user_id-ni login olanda backend-dən alarsan
    }
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setSearchDebounce(search);
    }, 1000);
    return () => clearTimeout(timeoutId);
  }, [search]);

  if (isLoading) return <Spin />;


  return (
    <div style={{ textAlign: 'center', display: 'flex', justifyContent: 'space-evenly' }}>
      <div className="list-filter">
        <ul>
          <li onClick={() => setState({ ...state, brand: '' })}>All</li>
          <li onClick={() => setState({ ...state, brand: 'Apple' })}>Apple</li>
          <li onClick={() => setState({ ...state, brand: 'Samsung' })}>Samsung</li>
          <li onClick={() => setState({ ...state, brand: 'Xiomi' })}>Xiomi</li>
          <li onClick={() => setState({ ...state, brand: 'Honor' })}>Honor</li>
          <li onClick={() => setState({ ...state, brand: 'Oppo' })}>Oppo</li>
        </ul>
      </div>

      <Container>
        <div style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div className="search-container">
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  e.preventDefault()
                  setSearch(e.target.value)
                }}
                placeholder="Search..."
              />
              {/* <button onClick={() => setState({...state, searchDebounce: search})}>Search</button> */}

            </div>
            <div className="sort-container">
              <span>Sort by:</span>
              <button
                onClick={() => toggleSort("name")}
                className={state.sort.startsWith("name") ? "active" : ""}
              >
                Name {state.sort === "name_asc" ? "↑" : state.sort === "name_desc" ? "↓" : ""}
              </button>
              <button
                onClick={() => toggleSort("price")}
                className={state.sort.startsWith("price") ? "active" : ""}
              >
                Price {state.sort === "price_asc" ? "↑" : state.sort === "price_desc" ? "↓" : ""}
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {
              data?.data.map((element) => (
                <Card
                  
                  style={{ width: 200, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', textAlign: 'start' }}
                  key={element.id}
                  cover={<img alt="example" src={`${element.imgUrl}`} onClick={() => navigate(`${paths.products}/${element.id}`)} style={{cursor:"pointer"}}/>}
                  
                >
                  <Meta title={`${element.name}`} description={`${element.price}$`} />
                <Button type="primary"  style={{ marginTop: 10 }} size="small" block onClick={() => handleAdd(element!.id)} disabled={element?.stock===0}>
                   {element?.stock !== 0 ?'Add to Cart': 'No stock'}
                </Button>
                </Card>
              ))
            }

          </div>
          {
            (state.page) < (data?.totalPages ?? 0) && <Button type="primary" onClick={() => setState({ ...state, page: state.page + 1 })} style={{ marginTop: '5%' }}>Load More</Button>
          }
        </div>
      </Container>
      <Alerts error={error} typeMessage={"error"} />

    </div>

  )
}

export default Products