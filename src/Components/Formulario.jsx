import { useState } from "react";
import Button from "./Button";
import CampoTexto from "./CampoTexto";


export default function Formulario({ addNewFilme, filmes, deleteFilme }) {
  const [nomeFilme, setNomeFilme] = useState("");
  const [anoLancamento, setAnoLancamento] = useState("");
  const [generoFilme, setGeneroFilme] = useState("");
  const [atorFilme, setAtorFilme] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    addNewFilme({
      nomeFilme,
      anoLancamento,
      generoFilme,
      atorFilme,
    });
    setNomeFilme("");
    setAnoLancamento("");
    setGeneroFilme("");
    setAtorFilme("");
  }

  return (
    <>
      <div className=" bg-slate-100 flex flex-col px-8 py-4 rounded-2xl">
        <form onSubmit={handleSubmit} className="flex flex-col  gap-4">
          <CampoTexto
            label="Nome do Filme"
            placeholder="Digite o nome do filme"
            obrigatorio={true}
            valor={nomeFilme}
            aoAlterado={(valor) => setNomeFilme(valor)}
          />
          <CampoTexto
            label="Ano de Lançamento"
            placeholder=" Digite o ano de lançamento"
            obrigatorio={true}
            valor={anoLancamento}
            aoAlterado={(valor) => setAnoLancamento(valor)}
          />
          <CampoTexto
            label="Gênero"
            placeholder=" Digite o gênero do filme"
            obrigatorio={true}
            valor={generoFilme}
            aoAlterado={(valor) => setGeneroFilme(valor)}
          />
          <CampoTexto
            label="Ator do Filme"
            placeholder=" Digite o ator do filme"
            obrigatorio={true}
            valor={atorFilme}
            aoAlterado={(valor) => setAtorFilme(valor)}
          />
          <Button>Adicionar Filme</Button>
        </form>
      </div>
      <div className="mt-4">
        <ul>
          {filmes.map((filme, index) => (
            <li
              key={index}
              className="font-normal mt-2 flex flex-rox gap-2 items-center bg-slate-300 px-8 py-2 rounded-2xl"
            >
              {filme.nomeFilme} - {filme.anoLancamento} - {filme.generoFilme} -{" "}
              {filme.atorFilme}
              <div className="ml-auto flex  gap-2">
                <button
                  onClick={() => deleteFilme(filme.nomeFilme)}
                  className="bg-red-600 py-2 px-2 rounded-xl cursor-pointer"
                >
                  Excluir
                </button>

                <button className="bg-blue-500 py-2 px-2 rounded-xl cursor-pointer text-white">
                  Editar
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
