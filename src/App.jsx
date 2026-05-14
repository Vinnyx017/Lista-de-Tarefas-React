// Importa o React
import React, { useState, useEffect } from 'react';

// Importa o arquivo de estilo CSS
// Esse arquivo deixa a aplicação mais bonita
import './App.css';

// Função principal da aplicação
function App() {

  // useState serve para guardar informações

  // "tasks" guarda todas as tarefas
  // Começa vazio []
  const [tasks, setTasks] = useState([]);

  // "input" guarda o texto digitado no campo
  const [input, setInput] = useState('');



  // useEffect executa algo automaticamente

  // Esse useEffect roda apenas UMA vez
  // quando a aplicação abre
  useEffect(() => {

    // Pega as tarefas salvas no navegador
    const savedTasks = JSON.parse(
      localStorage.getItem('tasks')
    );

    // Verifica se existem tarefas salvas
    if (savedTasks) {

      // Coloca as tarefas salvas dentro do estado
      setTasks(savedTasks);
    }

  }, []);



  // Esse useEffect roda sempre que "tasks" mudar
  // Ou seja:
  // adicionar tarefa
  // remover tarefa
  // concluir tarefa
  useEffect(() => {

    // Salva as tarefas no navegador
    // JSON.stringify transforma em texto
    localStorage.setItem(
      'tasks',
      JSON.stringify(tasks)
    );

  }, [tasks]);



  // Função para adicionar tarefa
  const addTask = () => {

    // trim() remove espaços vazios

    // Se o input estiver vazio
    // não adiciona tarefa
    if (input.trim() === '') return;

    // Cria uma nova tarefa
    const newTask = {

      // Texto digitado
      text: input,

      // Tarefa começa como NÃO concluída
      completed: false
    };

    // Adiciona a nova tarefa na lista

    // ...tasks pega todas as tarefas antigas
    // newTask adiciona a nova no final
    setTasks([...tasks, newTask]);

    // Limpa o campo depois de adicionar
    setInput('');
  };



  // Função para concluir tarefa
  const toggleComplete = (index) => {

    // map percorre todas as tarefas
    const newTasks = tasks.map((task, i) =>

      // Verifica se é a tarefa clicada
      i === index

        // Se for:
        // troca completed true/false
        ? {
            ...task,
            completed: !task.completed
          }

        // Se não for:
        // mantém igual
        : task
    );

    // Atualiza a lista de tarefas
    setTasks(newTasks);
  };



  // Função para remover tarefa
  const removeTask = (index) => {

    // filter cria uma nova lista

    // Mantém somente tarefas
    // diferentes da clicada
    const newTasks = tasks.filter(
      (_, i) => i !== index
    );

    // Atualiza a lista
    setTasks(newTasks);
  };



  // Parte visual da aplicação
  return (

    // Div principal
    <div className="App">

      {/* Título */}
      <h1>Lista de Tarefas Vinny</h1>



      {/* Campo para escrever tarefa */}
      <input
        type="text"

        // Valor do input
        value={input}

        // Atualiza o input enquanto digita
        onChange={(e) =>
          setInput(e.target.value)
        }

        // Texto de ajuda
        placeholder="Nova tarefa"
      />



      {/* Botão adicionar */}
      <button onClick={addTask}>

        {/* Quando clicar chama addTask */}
        Adicionar
      </button>



      {/* Lista de tarefas */}
      <ul>

        {/* map percorre todas as tarefas */}
        {tasks.map((task, index) => (

          // Cada tarefa vira um <li>
          <li
            key={index}
            className="todo-item"
          >

            {/* Texto da tarefa */}
            <span

              // Se completed for true
              // adiciona classe completed
              className={
                task.completed
                  ? 'completed'
                  : ''
              }

              // Quando clicar conclui tarefa
              onClick={() =>
                toggleComplete(index)
              }
            >

              {/* Mostra o texto */}
              {task.text}
            </span>



            {/* Botão remover */}
            <button
              onClick={() =>
                removeTask(index)
              }
            >
              Remover
            </button>

          </li>
        ))}

      </ul>

    </div>
  );
}



// Exporta o componente App
// para ele aparecer no site
export default App;