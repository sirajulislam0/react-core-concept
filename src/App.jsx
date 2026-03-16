
import Counter from './Counter';
import Batsman from './Batsman';
import './App.css'

function App() {


  function clickhandeler() {
    alert("iam clicked")
  }
  return (
    <>


      <Batsman></Batsman>
      <h1>Get started</h1>
      <Counter></Counter>

      <button onClick={clickhandeler}>Click Me</button>

    </>
  )
}

export default App
