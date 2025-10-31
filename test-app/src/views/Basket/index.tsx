import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Spin, Button } from "antd";
import { decreaseBasket, deleteBasket, getBasketForUser, useAddToBasket } from "../../services/basket";
import { Alerts } from "../../components/templates/Alert/alert";

const Basket = () => {
    const userId = '22';
    const queryClient = useQueryClient();
    const { mutate,error } = useAddToBasket();
    const { data, isLoading } = useQuery({
        queryKey: ["basket", userId],
        queryFn: () => getBasketForUser(userId),
        initialData: [],
    });

    const decreaseMutation = useMutation({
        mutationFn: (itemId: string | number) => decreaseBasket(itemId),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["basket", userId] }),
    });
    const increaseFunc = (itemId: number) => {
        mutate({ userId: 1, productId: itemId, quantity: 1 });
    }
    const deleteMutation = useMutation({
        mutationFn: (itemId: string | number) => deleteBasket(itemId),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["basket", userId] }),
    });



    if (isLoading) return <Spin />;

    const totalPrice = data?.reduce(
        (sum, item) => sum + item.Product.price * item.quantity,
        0
    );

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Your Basket</h2>
            {data && data.length > 0 ? (
                <div style={styles.list}>
                    {data.map((item) => (
                        <div key={item.id} style={styles.card}>
                            <img
                                src={item.Product.imgUrl}
                                alt={item.Product.name}
                                style={styles.image}
                            />
                            <div style={styles.info}>
                                <h3 style={styles.name}>{item.Product.name}</h3>
                                <div style={styles.quantity}>
                                    <Button
                                        size="small"
                                        onClick={() => decreaseMutation.mutate(item.id)}
                                    >
                                        -
                                    </Button>
                                    <span style={{ margin: "0 10px" }}>{item.quantity}</span>
                                    <Button
                                        size="small"
                                        onClick={() => increaseFunc(item.Product.id)}

                                    >
                                        +
                                    </Button>
                                </div>
                                <p>Price: ${item.Product.price * item.quantity}</p>
                            </div>
                            <button
                                style={styles.removeBtn}
                                onClick={() => deleteMutation.mutate(item.id)}
                            >
                                ×
                            </button>
                        </div>
                    ))}
                    <h3 style={styles.total}>Sum: ${totalPrice}</h3>
                </div>
            ) : (
                <p>Empty</p>
            )}
                  <Alerts error={error} typeMessage={"error"} />
            
        </div>
    );
};

const styles = {
    container: {
        width: "600px",
        margin: "30px auto",
        padding: "20px",
        background: "#f5f5f5",
        borderRadius: "12px",
    },
    title: {
        textAlign: "center" as const,
        marginBottom: "20px",
    },
    list: {
        display: "flex",
        flexDirection: "column" as const,
        gap: "15px",
    },
    card: {
        display: "flex",
        gap: "15px",
        padding: "15px",
        borderRadius: "10px",
        background: "#fff",
        boxShadow: "0 3px 6px rgba(0,0,0,0.1)",
        alignItems: "center",
        position: "relative" as const,
        transition: "all 0.2s",
        "&:hover": {
            transform: "scale(1.02)",
        },
    },
    image: {
        width: "80px",
        height: "80px",
        borderRadius: "10px",
        objectFit: "cover" as const,
    },
    info: {
        display: "flex",
        flexDirection: "column" as const,
        flex: 1,
    },
    name: {
        margin: "0 0 5px 0",
    },
    quantity: {
        display: "flex",
        alignItems: "center",
        marginBottom: "5px",
    },
    removeBtn: {
        position: "absolute" as const,
        top: "5px",
        right: "5px",
        background: "transparent",
        border: "none",
        fontSize: "20px",
        cursor: "pointer",
        color: "#ff4d4f",
    },
    total: {
        textAlign: "right" as const,
        marginTop: "20px",
    },
};

export default Basket;
