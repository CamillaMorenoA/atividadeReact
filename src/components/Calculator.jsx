import { useState } from "react";

const Calculator = () => {
  const [n1, setN1] = useState(0);
  const [n2, setN2] = useState(0);
  const [resultado, setResultado] = useState(null);

  function soma() {
    setResultado(Number(n1) + Number(n2));
  }

  function divisao() {
      setResultado(Number(n1) / Number(n2));
    
  }

  return (
    <div>
      <form onSubmit={(e) => e.preventDefault()}>
        <label>Primeiro Número: </label>
        <input
          type="number"
          value={n1}
          onChange={(e) => setN1(e.target.value)}
        />
        <br />

        <label>Segundo Número: </label>
        <input
          type="number"
          value={n2}
          onChange={(e) => setN2(e.target.value)}
        />
        <br />

        <button type="button" onClick={soma}>Somar</button>
        <button type="button" onClick={divisao}>Dividir</button>

        <p>Resultado: {resultado}</p>
      </form>
    </div>
  );
};

export default Calculator;
