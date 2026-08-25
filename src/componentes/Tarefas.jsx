import { useState, useEffect} from "react"
const Tarefas = () => {
    //HOOK - useState
    const[tarefas, setTarefas]=useState(() =>{
        //LOCALSTORAGE
        salvarTarefa = localStorage.storage.getItem("item-tarefa");
        return salvarTarefa ? JSON.parse(salvarTarefa): []; 
    });

    const [campo, setCampo]=useState("");

    //HOOK useEffect - realiza o efeito colateral, no exemplo vai, ao cadastrar a tarefa aparece automaticamente na tela 

    useEffect(()=>{
        localStorage.setItem('item-tarefa', JSON.stringify(tarefas));
    }, [tarefas]);

    //Função adicionar Tarefa

    const AdicinarTarefa=()=>{
        setTarefas("teste")
    }
  return (
    <>
    </>
  )
}

export default Tarefas
