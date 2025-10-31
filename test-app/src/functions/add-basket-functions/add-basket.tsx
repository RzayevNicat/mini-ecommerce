
interface dataType {
    id:number
    name:string,
    surname:string,
    imgUrl:string,
    email:string

}
// const { mutate, isPending, error } = useAddToBasket();

export const handleAdd = (mutate:any,product_id:number) => {
    const userString = localStorage.getItem("user");
  const user: dataType | null = userString ? JSON.parse(userString) : null;
  if (!user) {
    return window.location.href='/user-profile'
  }
    mutate({ userId: user.id, productId: product_id, quantity: 1 }); // user_id-ni login olanda backend-dən alarsan
  }