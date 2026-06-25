import { useState } from "react";

const initialItems = [
  { id: 1, description: "Passports", quantity: 2, packed: false },
  { id: 2, description: "Socks", quantity: 12, packed: false },
  { id: 3, description: "Socka", quantity: 2, packed: true },
];



export default function App(){
  const [items, setItems] = useState(initialItems);

  function handleAddItem(item){
      setItems(items => [...items,item]);
      console.log(items);
  }

  function handleDeleteItem(id){
    setItems(items => items.filter(item => item.id !== id ))
  }
  function handleToggleItems(id){
    setItems(items => items.map(item => item.id === id?{...item, packed: !item.packed}:item))
  }

    
  return(
    <div className="app">
      {/* <h1>hi</h1> */}
      <Logo/>
      <Form onAddItem={handleAddItem}/>
      <PackingList items={items} onDeleteItem = {handleDeleteItem} onToggleItems= {handleToggleItems}/>
      <Stats/>
    </div>
  )
}


function Logo(){
  return (<h1>Far away</h1>)
}


function Form({onAddItem}){

  const [description, setDescription] = useState("")
  const [quantity, setQuantity] = useState(1);



    function handleSubmit(e){
      e.preventDefault();
        if(!description)
            return;
        const newItem = {description, quantity, packed : false, id : Date.now()};
        // console.log(newItem);
        onAddItem(newItem);
        setQuantity(1);
        setDescription("");
    }

    return(<form className="add-form" onSubmit={handleSubmit}>
      <h3>
        What do you need for you trip
      </h3>
      <select value={quantity} onChange={(e)=>{
        // console.log(e.target.value);
        setQuantity(e.target.value);
      }}>
        {Array.from({length:20},(_,i) => i+1).map(
          (num) =>(<option value={num} key={num}>{num}</option>)
        )}
      </select>

      <input type="text" placeholder="Item..." value={description}
       onChange={(e)=>{
        // console.log(e.target.value); 
        setDescription(e.target.value);}}/>
      <button> Add</button>
    </form>)
}



function PackingList({items, onDeleteItem, onToggleItems}){
  return(
    <div className="list">
    <ul>
      {items.map((item) => (<Item key={item.id} item={item} onDeleteItem={onDeleteItem} onToggleItems={onToggleItems}/>))}
    </ul>
    </div>
  )
}

function Item({item, onDeleteItem,onToggleItems}){
  return(
    <li>
      <input type="checkbox" value={item.packed} onChange={()=>onToggleItems(item.id)}/>
      <span style={item.packed?{textDecoration: "line-through"}:{}}> 
      {item.quantity}
      {" "}
      {item.description}
      </span>
      <button  style={{color:"red"}} onClick={()=> onDeleteItem(item.id)}>X</button>
      </li>
  )
}


function Stats(){
  return(
    <footer className="stats">
      <em>you have x item in the list, and already packed X itemn</em>
    </footer>
  )
}