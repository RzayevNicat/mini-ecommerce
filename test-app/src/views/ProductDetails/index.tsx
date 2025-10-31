import { Button, Card, Spin } from "antd";
import { useParams } from "react-router-dom";
import { getProduct } from "../../services/get-products";
import { useQuery } from "@tanstack/react-query";
import { Container } from "../../components/templates/Container";
import { useAddToBasket } from "../../services/basket";
import { Alerts } from "../../components/templates/Alert/alert";
import { handleAdd } from "../../functions/add-basket-functions/add-basket";



const Detail = () => {
  const { id } = useParams();
  const { data, isLoading } = useQuery({
    queryKey: ["product"],
    queryFn: () => getProduct(id),
  });
  const { mutate } = useAddToBasket();
  if (isLoading) return <Spin />;
  // if (error instanceof Error) return <p>   </p>;

  return (
    <div>
      <Container>
        <div style={{ width: '100%', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <Card
            hoverable
            style={{ width: '35%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', textAlign: 'start' }}
            key={data?.id}
            cover={<img alt="example" src={`${data?.imgUrl}`} />}

          >

          </Card>
          <div style={{ width: '55%', display: 'flex', flexDirection: 'column', justifyContent: 'space-around' }}>
            <h1><span style={{ fontWeight: 'bold' }}>Name:</span> {data?.name}</h1>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Facilis, odit. Et ratione veritatis, similique aut voluptates aperiam saepe exercitationem eius repellendus alias! Magni voluptatum perspiciatis, fuga saepe quia at dolorum. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nesciunt ab nobis aliquid esse reiciendis impedit possimus! Officia accusamus, dolore voluptatem, pariatur ea omnis qui sed nesciunt nemo ullam inventore est.</p>
            <div style={{ fontWeight: 'bold' }}>Price: <span style={{ color: 'green' }}>{data?.price}$</span></div>
            <div style={{ color: data?.stock !== 0 ? 'green' : 'red', fontWeight: 'bold' }}>{data?.stock !== 0 ? 'In Stock' : 'No Stock'}</div>
            {
              data?.stock !== 0 && <Button type="primary" ghost style={{ width: '30%' }} onClick={() => handleAdd(mutate,data!.id)} disabled={false}>
                Add
              </Button>
            }
          </div>
        </div>
      </Container>

    </div>
  )
}

export default Detail