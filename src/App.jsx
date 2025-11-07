const Reuse = ({ name }) => {
  return (
    <div
      style={{
        border: "1px solid gray",
        backgroundColor: "#1f3b52ff",
        padding: "1rem",
        borderRadius: "10px",
      }}
    >
      <h2>Hello {name}</h2>
      <p>I was Being Reused </p>
    </div>
  );
};

const App = () => {
  return (
    <div className="container-r">
      <h1 id="ex">Hello World</h1>
      <Reuse name={"Elon"} isCool={true} />
      <Reuse name={"Mali"} soloArray={[{ name: "Mali Ali", age: "17" }]} />
    </div>
  );
};

export default App;
