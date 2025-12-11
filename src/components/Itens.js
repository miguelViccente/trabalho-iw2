import Estilos from "../styles/Estilos";

export default function Itens() {
  return (
    <div style={{ ...Estilos.paginaBase, ...Estilos.fundoItens }}>
      <h1 style={Estilos.titulo}>Itens e Armas</h1>
      <p>Espadas, escudos, poções e artefatos mágicos usados pelos heróis do reino.</p>
    </div>
  );
}