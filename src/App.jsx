import { useState } from "react"
import Perfil from "./components/Perfil"
import Formulario from "./components/Formulario"
import ReposList from "./components/ReposList"

function App() {

  const [formularioVisivel, setFormularioVisivel] = useState(true)
  const [nomeUsuario, setNomeusuario] = useState('')

  return (
    <>
      <input type="text" onBlur={(e) => setNomeusuario(e.target.value)} />


      {nomeUsuario.length > 4 && (
        <>
          <Perfil nomeUsuario={nomeUsuario} />
          <ReposList nomeUsuario={nomeUsuario}></ReposList>
        </>
      )}

      {/* {formularioVisivel &&(
      <Formulario/>
    )}
    <button onClick={() => setFormularioVisivel(!formularioVisivel)} type='button'>toggle <form action=""></form></button> */}
    </>

  )
}

export default App
