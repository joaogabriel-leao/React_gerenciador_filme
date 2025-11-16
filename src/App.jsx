import { useState } from "react";
import Formulario from "./Components/Formulario";

function App() {
  const [filmes, setFilmes] = useState([]);

  function addNewFilme(filme) {
    setFilmes([...filmes, filme]);
  }
  console.log(filmes);

  function deleteFilme(filmeNome) {
    const novoArrayFilme = filmes.filter(
      (filme) => filme.nomeFilme !== filmeNome
    );
    setFilmes(novoArrayFilme);
  }

  return (
    <div className="h-screen max-w-full bg-slate-500 flex flex-col items-center">
      <h1 className="font-bold text-3xl my-4 text-white">Lista de Filmes</h1>
      <Formulario
        addNewFilme={addNewFilme}
        filmes={filmes}
        deleteFilme={deleteFilme}
      />
    </div>
  );
}

export default App;
