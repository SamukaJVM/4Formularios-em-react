import './App.css'
import MyForm from './components/MyForm'

function App() {

  return (
    <>
      <div className="App">
        <h1>Formulários em React</h1>
        <h2>Forms</h2>
        <MyForm user={{ name: "Josias", email: "josias@hotmail.com" }} />
      </div>
    </>
  )
}

export default App
