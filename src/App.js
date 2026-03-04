import './App.css';
import Header from "./MyComponents/Header";
import Footer from "./MyComponents/Footer";
import Todos from "./MyComponents/Todos";
import React, { useState } from 'react';
import Addtodo from "./MyComponents/Addtodo";

function App() {

  const onDelete = (todo) => {
    setTodos(todos.filter((e) => {
      return e !== todo;
    }));
  };

  const addTodo = (title, desc) => {
    let sno;

    if (todos.length === 0) {
      sno = 1;
    } else {
      sno = todos[todos.length - 1].sno + 1;
    }

    const myTodo = {
      sno: sno,
      title: title,
      desc: desc
    };

    setTodos([...todos, myTodo]);
  };

  const [todos, setTodos] = useState([
    {
      sno: 1,
      title: "Go to Market",
      desc: "got to market to get this job done1"
    },
    {
      sno: 2,
      title: "Go to Mall",
      desc: "got to market to get this job done2"
    },
    {
      sno: 3,
      title: "Go to ghat",
      desc: "got to market to get this job done3"
    }
  ]);

  return (
    <>
      <Header title="My Todos List" searchbar={true} />
      <Addtodo addTodo={addTodo}/>
      <Todos todos={todos} onDelete={onDelete} />
      <Footer />
    </>
  );
}

export default App;