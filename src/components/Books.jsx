
const Books = () => {
  const theBooks = [
    { name: "myMother", color: "red", price: "10", huthor: "meir", corce: "3" },
    { name: "giveme", color: "blue", price: "50", huthor: "miri", corce: "5" },
    { name: "hono", color: "puple", price: "150", huthor: "dina", corce: "8" },
    { name: "toudey", color: "pink", price: "70", huthor: "michal", corce: "4" },
  ];

  return (
    <>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Color</th>
            <th>Price</th>
            <th>Huthor</th>
            <th>Corce</th>
          </tr>
        </thead>
        <tbody>
          {theBooks.map((s, i) => (
            <tr key={i}>
              <td>{s.name}</td>
              <td>{s.color}</td>
              <td>{s.price}</td>
              <td>{s.huthor}</td>
              <td>{s.corce}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default Books;
