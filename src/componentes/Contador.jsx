import {useState} from 'react'

const Contador = () => {
    //Hook - useState - Manipula o estado da variável
    const [contador, setContador]=useState(0);

  return (
    <div>
        <h2>Contagem inicial: {contador}</h2>
        <button onClick={()=>setContador(contador + 1)}>Aumentar</button>
        {/* Uma função que chama outra função se chama callback */}
        <button onClick={()=>setContador(contador - 1)}>Diminuir</button>
    </div>
  )
}

export default Contador
