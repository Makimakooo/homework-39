type GreetingProps = {
  name: string;
};

export default function Greeting({ name }: GreetingProps) {
  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Stateless компонент (Greeting)</h2>
      <p>Привіт, {name}!</p>
    </div>
  );
}