const ProductsApiFetch = async () => {
  // 1
  const userRes = fetch("https://jsonplaceholder.typicode.com/users").then((res) => res.json());
  const user = use(userRes);
  console.log(user);

  // 2
  const todoRes = await fetch(`https://jsonplaceholder.typicode.com/todos`);
  const todo = await todoRes.json();
  console.log(todo);
  return <div>Products</div>;
};

export default ProductsApiFetch;
