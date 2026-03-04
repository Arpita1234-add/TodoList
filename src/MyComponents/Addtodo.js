import React, { useState } from "react";

const Addtodo = (props) => {
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");

    const submit= (e) => {
        e.preventdefault();   //page wont reload 
        if(!title || !desc){
            alert("title or desc cannot be blank")
        }
        props.addTodo(title.desc)
    }
  return (
    <div classNameName="container">
        <h3>ADD A TODO</h3>
      <form onSubmit = {submit}>
        <div className="mb-3">
          <label htmlFor="Title" className="form-label">
            Title
          </label>
          <input
            type="text" value ={title} onChange={(e)=>setTitle(e.target.value)}
            className="form-control"
            id="title"
            aria-describedby="emailHelp"
          />
          
        </div>
        <div className="mb-3">
          <label htmlFor="desc" className="form-label">
            Todo Description
          </label>
          <input
            type="text" value ={desc} onChange={(e)=>setDesc(e.target.value)}
            className="form-control"
            id="desc"
          />
        </div>
       
        <button type="submit" className="btn btn-primary">
          Add todo
        </button>
      </form>
    </div>
  );
};

export default Addtodo;
