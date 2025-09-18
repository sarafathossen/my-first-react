
import './App.css'
import Counter from './Counter'
import Batsman from './Batsman'


function App() {
  

  function handelClicked(){
    alert("I am clicked")
  }
  const handleClick3 =()=>{
    alert("Clicked Button 3")
  }

  return (
    <>
      <h1>Lets Do first React</h1>
      <Batsman></Batsman>
      <Counter></Counter>


      <button onClick={handelClicked} >Clicked</button>
      
      <button onClick={function handelClicked2(){
        alert("Click button 2")
      }} >Clicked 2</button>
     <button onClick={handleClick3} >Clicked 3</button>
     <button onClick={()=>{alert("Clicked 4")}} >Clicked 4</button>
      
      
    </>
  )
}

function Student ({name,dept}){
  // console.log(props)
  return(
    <div className='student'>
      <p>Name: {name} </p>
      <p>Dept: {dept} </p>
    </div>
  )
}

 

function Player (){
  return(
    <div className="div">
      <h2>Shakib Al Hasan</h2>
      <h2>Marshafi Bin Murtaja</h2>
      <h2>Tamim Iqbal</h2>
      <h2>Mehedi Hasan Meraz</h2>
      <h2>Shariar Shanto</h2>
      <h2>Mushfiqur Rahim</h2>
    </div>
  )
}

function Person (){
  const age = 17
  const name = "Sarafat"
  return(
    <h2>Hi I am a Person: {name} Age: {age}</h2>
  )
}
function Pet (){
  return(
    <div>
      <ul>
        <li>Cat</li>
        <li>Dog</li>
        <li>Monkey</li>
      </ul>
    </div>
  )
}

export default App
