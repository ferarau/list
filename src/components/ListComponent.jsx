import ItemComponent from "./ItemComponent";

function ListComponent({
    tarefas,
    concluirTarefa,
    removerTarefa
}) {
    return (
        <ul className="lista">
            {tarefas.map((tarefa, indice) => (
                <ItemComponent
                    key={indice}
                    tarefa={tarefa}
                    concluirTarefa={concluirTarefa}
                    removerTarefa={removerTarefa}
                    indice={indice}
                />
            ))}
        </ul>
    );
}

export default ListComponent;