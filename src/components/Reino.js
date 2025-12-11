import Estilos from "../styles/Estilos";

export default function Reino() {
  return (
    <div style={{ ...Estilos.paginaBase, ...Estilos.fundoReino }}>
      <h1 style={Estilos.titulo}>O Grande Reino</h1>
      <p>Bem-vindo ao vasto reino onde vivem cavaleiros, magos e criaturas místicas.</p>
    </div>
  );
}