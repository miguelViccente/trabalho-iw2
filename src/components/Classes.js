import Estilos from "../styles/Estilos";

export default function Classes() {
  return (
    <div style={{ ...Estilos.paginaBase, ...Estilos.fundoClasses }}>
      <h1 style={Estilos.titulo}>Classes do RPG</h1>
      <ul>
        <li>Guerreiro – forte e valente.</li>
        <li>Mago – sábio e poderoso.</li>
        <li>Arqueiro – veloz e preciso.</li>
        <li>Bárbaro – brutal e resistente.</li>
      </ul>
    </div>
  );
}