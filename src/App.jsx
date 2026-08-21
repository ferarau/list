import { useState, useEffect } from "react";
import "./App.css";
import HeaderComponent from "./components/HeaderComponent";
import FormComponent from "./components/FormComponent";
import ListComponent from "./components/ListComponent";
import FooterComponent from "./components/FooterComponent";

function App() {
    const [texto, setTexto] = useState("");

    const [tarefas, setTarefas] = useState(() => {
        const tarefasSalvas = localStorage.getItem("tarefas");
        return tarefasSalvas ? JSON.parse(tarefasSalvas) : [];
    });

    useEffect(() => {
        localStorage.setItem("tarefas", JSON.stringify(tarefas));
    }, [tarefas]);

    function adicionarTarefa() {
        if (texto.trim() !== "") {
            const tarefaJaExiste = tarefas.find(
                (tarefa) => tarefa.texto === texto
            );

            if (tarefaJaExiste) {
                alert("Essa tarefa já foi adicionada!");
                return;
            }

            const tarefa = {
                texto: texto,
                concluida: false
            };

            setTarefas([...tarefas, tarefa]);
            setTexto("");
        }
    }

    function limparTarefas() {
        setTarefas([]);
    }

    function removerTarefa(indiceRemover) {
        const listaAtualizada = tarefas.filter(
            (tarefa, indice) => indice !== indiceRemover
        );

        setTarefas(listaAtualizada);
    }

    function concluirTarefa(indiceSelecionado) {
        const listaAtualizada = tarefas.map((tarefa, indice) => {
            if (indice === indiceSelecionado) {
                return {
                    ...tarefa,
                    concluida: !tarefa.concluida
                };
            }
            return tarefa;
        });

        setTarefas(listaAtualizada);
    }

    return (
        <div className="container">
            <HeaderComponent />

            <p className="digitado">Você digitou: {texto}</p>

            {tarefas.length === 0 && (
                <p className="vazio">Nenhuma tarefa cadastrada</p>
            )}

            <FormComponent
                texto={texto}
                adicionarTarefa={adicionarTarefa}
                setTexto={setTexto}
            />

            <ListComponent
                tarefas={tarefas}
                removerTarefa={removerTarefa}
                concluirTarefa={concluirTarefa}
            />

            <FooterComponent
                totalTarefas={tarefas.length}
                limparTarefas={limparTarefas}
            />
        </div>
    );
}

export default App;