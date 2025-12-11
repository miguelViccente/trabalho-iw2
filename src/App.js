import { useState } from "react";
import Reino from "./components/Reino";
import Classes from "./components/Classes";
import Criaturas from "./components/Criaturas";
import Itens from "./components/Itens";
import Estilos from "./styles/Estilos";

export default function App() {
  const telas = [
    { nome: "Reino", componente: <Reino />, cor: "#8B5E3C" },
    { nome: "Classes", componente: <Classes />, cor: "#A020F0" },
    { nome: "Criaturas", componente: <Criaturas />, cor: "#228B22" },
    { nome: "Itens", componente: <Itens />, cor: "#FF69B4" }
  ];

  const [indiceTela, setIndiceTela] = useState(0);

  const mudarTela = (indice) => {
    setIndiceTela(indice);
  };

  const telaAtual = telas[indiceTela];

  return (
    <div style={{ ...Estilos.paginaBase, background: telaAtual.cor }}>
      {telaAtual.componente}

      <div style={Estilos.containerBotoes}>
        {telas.map((tela, idx) => (
          <button
            key={tela.nome}
            onClick={() => mudarTela(idx)}
            style={Estilos.botaoNav}
          >
            {tela.nome}
          </button>
        ))}
      </div>
    </div>
  );
}