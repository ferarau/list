import ButtonComponent from "./ButtonComponent";

function FooterComponent({ totalTarefas, limparTarefas }) {
    return (
        <footer className="footer">
            <p className="digitado">Total de tarefas: {totalTarefas}</p>
            <ButtonComponent 
                texto="Limpar Tarefas" 
                onClick={limparTarefas} 
            />
        </footer>
    );
}

export default FooterComponent;