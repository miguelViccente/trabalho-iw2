import Estilos from "../styles/Estilos";

export default function Criaturas() {
  return (
    <div style={{ ...Estilos.paginaBase, ...Estilos.fundoCriaturas }}>
      <h1 style={Estilos.titulo}>Criaturas Místicas</h1>
      <p>Dragões, goblins, trolls e outras criaturas que habitam o reino.</p>
    </div>
  );
}