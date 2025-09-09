import React from "react";
import Header from './components/Header';
import Todoitem from './components/Todoitem';
import Button from './components/Button';
import './style.css';

const App = ()=>{
  return (
    <div className = "todo-container">
      <Header text="todo"/>
      <Todoitem completed= {true}tex= "eat"/>
      <Todoitem tex= " code"/>
      <Todoitem tex= "jhgf"/>
      <Todoitem tex =  "linkein"/>
      <Todoitem/>
      <Todoitem/>
      <Button/>
    </div>
  )
}

export default App;