//IMPORTAÇÃO DAS BIBLIOTCAS NECESSÁRIAS PARA RODAR A APLICAÇÃO
import { useState, useEffect } from 'react'
import axios from 'axios'

//IMPORTAÇÃO DOS COMPONENTES
import Menu from "./components/Menu"
import Loading from './components/Loading'

//IMPORTAÇÃO DOS ÍCONES
import { IoMdClose, IoMdAdd } from "react-icons/io";
import { MdCatchingPokemon } from "react-icons/md";

export default function App() {
  
  //VARIÁVEÍS GLOBAIS
  const [theme, setTheme] = useState(localStorage.getItem("theme__pokedex") != null ? localStorage.getItem("theme__pokedex") : 'light')
  const [loading, setLoading] = useState(true)
  const [inputText, setInputText] = useState<string>("")
  const [pkmSelected, setPkmSelected] = useState<any>()
  const [pkmToggled, setPkmToggled] = useState(0)
  const [time, setTime] = useState([
    {id: 85},
    {id: 130},
    {id: 142},
    {id: 144},
    {id: 145},
    {id: 146},
  ])

  //VARIÁVEL DE CORES DOS TIPOS DO POKÉMON
  const colorTypes: any = {
    normal: '#A8A77A',
    fire: '#EE8130',
    water: '#6390F0',
    electric: '#F7D02C',
    grass: '#7AC74C',
    ice: '#96D9D6',
    fighting: '#C22E28',
    poison: '#A33EA1',
    ground: '#E2BF65',
    flying: '#A98FF3',
    psychic: '#F95587',
    bug: '#A6B91A',
    rock: '#B6A136',
    ghost: '#735797',
    dragon: '#6F35FC',
    dark: '#70574C',
    steel: '#B7B7CE',
    fairy: '#D685AD',
  }

  //FUNÇÃO RESPONSÁVEL POR SELECIONAR O POKÉMON PARA VER MAIS DETALHES
  function selectPokemon(pokemon:any) {
    setPkmSelected(pokemon)
  }

  //FUNÇÃO RESPONSÁVEL POR PEGAR A COR DE FUNDO DE CADA TIPO DO POKÉMON 
  function getBackgroundColor(pokemon:any, ind:number = 0) {
    if(ind == 0) {
      const typeName:string = pokemon.types[0].type.name
      return colorTypes[typeName] ?? "#ccc"
    }else {
      const typeName = pokemon.types[1].type.name
      return colorTypes[typeName] ?? "#ccc"
    }
  }
  
  //VARIÁVEL GLOBAL PARA GERENCIAR O ESTADO DO MENU
  const [openMenu, setOpenMenu] = useState<boolean>(false)
  
  //VARIÁVEL GLOBAL RESPONSÁVEL POR GERENCIAR O ESTADO
  const [pkmon, setPkmon] = useState<any[]>([])

  //FUNÇÃO RESPONSÁVEL POR PEGAR OS POKEMONS DA API
  async function searchPkmons(inicio:any = 1, limit:any = 649) {
    try {
      //ARRAY DE REQUISIÇÕES PARA FAZER
      const requests = []

      //FAZ UM LOOP ATÉ O NÚMERO 500 ADICIONANDO NO ARRAY DE REQUISIÇÕES REQUISIÇÃO POR REQUISIÇÃO
      for (let i = Number(inicio); i <= limit; i++) {
        requests.push(
          axios.get(`https://pokeapi.co/api/v2/pokemon/${i}`)
        )
      }

      //FAZ AS REQUISIÇÕES UMA POR UMA TENTANDO PEGAR TODOS OS DADO POKÉMON
      const responses = await Promise.all(requests)

      //RESOLVE TODAS AS REQUISIÇÕES PEGANDO OS DADOS COMPLETOS DE TODOS OS POKÉMONS
      const pokemons = responses.map(res => res.data)
      
      //COLOCA OS POKÉMONS NO ARRAY DE POKÉMONS
      setPkmon(pokemons)
      
      //MUDA O ESTADO DE CARREGAMENTO PARA false
      setLoading(false)
      
    } catch(error) {
      //ESCREVE O ERRO NO CONSOLE
      console.log(error)
    }
  }

  //FUNÇÃO RESPONSÁVEL POR PEGAR AS GERAÇÕES POKÉMONS
  function gen(gen:number[]) {
    searchPkmons(gen[0], gen[1])
  }

  //FUNÇÃO RESPONSÁVEL POR PESQUISAR POKÉMON ÚNICO
  async function searchPKM(pkm:string | number) {
    //MUDA O ESTADO DE CARREGAMENTO PARA true
    setLoading(true)
    
    //VERIFICA SE O CAMPO FOI PASSADO UM NÚMERO MAIOR QUE O LIMITE DA API
    if(Number(pkm) > 649 || String(pkm) == "" || Number(pkm) == 0){
      //MUDA O ESTADO DE CARREGAMENTO PARA false
      setLoading(false)

      //LIMPA O CAMPO DE PESQUISA
      setInputText("")

      //COLOCA MENSAGEM DE ERRO NA TELA
      return alert("SOMENTE ATÉ A QUINTA GERAÇÃO, VALOR INVÁLIDO")
    }

    //FAZ A REQUISIÇÃO PARA A API
    axios.get(`https://pokeapi.co/api/v2/pokemon/${pkm}`)
    .then((response) => {

      //COLOCA OS POKÉMONS NO ARRAY DE POKÉMONS
      setPkmon([response.data])

      //LIMPA O CAMPO DE PESQUISA
      setInputText("")

      //VERIFICA SE O TECLADO DO CELULAR ESTÁ ATIVO
      if(document.activeElement instanceof HTMLElement) {
        //REMOVE O TECLADO DA TELA DO CELULAR AO PESQUISAR
        document.activeElement.blur()
      }

      //MUDA O ESTADO DE CARREGAMENTO PARA false
      setLoading(false)
    })

    //ESCREVE O ERRO NO CONSOLE
    .catch(error => console.log(error))
  }

  //FUNÇÃO REPONSÁVEL POR TROCAR O TEMA ATUAL DA PÁGINA
  function toggleTheme() {
    //VERIFICA SE O TEMA ESTÁ NO MODO CLARO
    if(theme == "light"){
      //TROCA O TEMA PARA O MODO ESCURO
      setTheme("dark")
      //SALVA NO LOCALSTORAGE O TEMA ATUAL
      localStorage.setItem("theme__pokedex", "dark")
      return
    }else{
      //TROCA O TEMA PARA O MODO CLARO
      setTheme("light")
      //SALVA NO LOCALSTORAGE O TEMA ATUAL
      localStorage.setItem("theme__pokedex", "light")
      return
    }
  }

  //FUNÇÃO RESPONSÁVEL POR CARREGAR O TIME
  function loadingTime(ind:number = 0, pkm:any, id:number) {
    return pkmSelected != null
      ? (
          <div
            className={`flex items-center justify-center`}
            onClick={() => setPkmToggled(id)}
          >
            <MdCatchingPokemon className={`absolute text-my-white transition-all duration-100 ${id == pkmToggled ? 'text-[58px] -translate-y-3.5' : 'text-[44px]'} ${ind == 0 && `rotate-180`}`} />
            <img className={`z-2 w-auto max-w-18 grow delay-300 transition-all duration-100 ${id == pkmToggled && 'scale-[1.5] -translate-y-3.5'}`} src={pkmSelected['sprites']['versions']['generation-viii']['icons']['front_default']} />
          </div>
      ) : (
          <div
            className={`flex items-center justify-center`}
            onClick={() => setPkmToggled(id)}
          >
            <MdCatchingPokemon className={`absolute text-my-white transition-all duration-100 ${id == pkmToggled ? 'text-[58px] -translate-y-3.5' : 'text-[44px]'} ${ind == 0 && `rotate-180`}`} />
            <img className={`z-2 min-w-13 max-w-18 grow delay-300 transition-all duration-100 ${id == pkmToggled && 'scale-[1.5] -translate-y-3.5'}`} src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-vii/icons/${pkm.id}.png`}/>
        </div>
      )
  }

  //FUNÇÃO RESPONSÁVEL PARA TROCAR O ESTADO DO MENU
  function toggleMenu() {
    //TROCA O ESTADO DA VARIÁVEL
    setOpenMenu(!openMenu)
  }

  //FUNÇÃO CHAMADA TODA VEZ QUE A PÁGINA É RECARREGADA
  useEffect(() => {
    //CHAMA A FUNÇÃO QUE PROCURA OS POKÉMONS
    searchPkmons()
  },[])

  //FUNÇÃO RESPONSÁVEL POR SETAR O VALOR DO INPUT DE TEXTO NA VARIÁVEL
  function handleTextInput(e:any) {
    //SETA O VALOR DO INPUT NA VARIÁVEL
    setInputText(e.target.value)
  }

  //FUNÇÃO RESPONSÁVEL POR TROCAR O POKÉMON SELECIONADO DO SEU TIME PELO POKÉMON ESCOLHIDO
  function togglePKM(pkmID:number){
    //FAZ UM FILTRO PARA TROCAR O POKÉMON DO TIME PELO SELECIONADO
    setTime(prev =>
      prev.map((pkm, ind) =>
      ind === pkmToggled
        ? { ...pkm, id: pkmID }
        : pkm
      )
    )
  }

  return (
    <>
      <div className={`w-dvw h-dvh pb-12 ${theme == 'light' ? 'bg-my-white text-my-black' : 'bg-my-black text-my-white'} flex flex-col justify-start items-center press_start pt-44 overflow-y-scroll`}>
        <Menu
          theme={JSON.stringify(theme)}
          menuOpen={openMenu}
          toggleOpenMenu={toggleMenu}
          toggleTheme={toggleTheme}
          inputText={inputText}
          handleChange={handleTextInput}
          onSubmit={() => searchPKM(inputText)}
          gen1={() => gen([1, 151])}
          gen2={() => gen([152, 251])}
          gen3={() => gen([252, 386])}
          gen4={() => gen([387, 494])}
          gen5={() => gen([495, 649])}
        />
        {pkmon !== null && pkmon.map((pkm:any, i:number) => (
          <div
            className={`w-[90%] border ${theme == 'light' ? 'border-my-black' : 'border-my-white'} flex flex-row itens center justify-center rounded-lg mb-5`}
            onClick={() => selectPokemon(pkm)}
          >
            <div className={`flex flex-col items-center justify-between grow-2 flex-wrap p-3 ${i % 2 == 0 ? 'order-1' : 'order-2'}`}>
              <p className={`w-full ${i % 2 == 0 ? 'text-left' : 'text-right'}`}>#{pkm['id']}</p>
              <img
                className={`max-w-64 min-w-34 mb-3`}
                src={pkm['sprites']['versions']['generation-v']['black-white']['animated']['front_default']}
              />
              <p className={`capitalize text-center`}>{pkm['name']}</p>
            </div>
            <div className={`w-[40%] max-w-[40%] min-w-[40%] flex flex-col items-center justify-center uppercase ${i % 2 == 0 ? 'order-2' : 'order-1'}`}>
              <p
                style={{ backgroundColor: getBackgroundColor(pkm, 0) }}
                className={`border border-transparent px-2 w-full text-center flex items-center justify-center
                  ${pkm.types[1]
                    ? `h-[50%] ${i % 2 == 0
                      ? `${theme == 'light' ? 'border-l-my-black' : 'border-l-my-white'}`
                      : `rounded-tl-lg ${theme == 'light' ? 'border-r-my-black' : 'border-r-my-white'}`}` : `h-full ${i % 2 == 0 ? `rounded-br-lg rounded-tr-lg ${theme == 'light' ? 'border-l-my-black' : 'border-l-my-white'}` : `rounded-bl-lg rounded-tl-lg ${theme == 'light' ? 'border-r-my-black' : 'border-r-my-white'}`}
                  `}`}
              >{pkm.types[0].type.name}</p>
              {pkm.types[1] && (
                <p
                  style={{ backgroundColor: getBackgroundColor(pkm, 1) }}
                  className={`border border-transparent px-2 w-full text-center h-[50%] flex items-center justify-center
                    ${i % 2 == 0
                      ? `rounded-br-lg ${theme == 'light' ? 'border-l-my-black': 'border-l-my-white'}`
                      : `rounded-bl-lg ${theme == 'light' ? 'border-r-my-black' : 'border-r-my-white'}`}
                  `}
                >{pkm.types[1].type.name}</p>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className={`fixed bottom-0 left-0 w-full h-15 flex items-center justify-between bg-primary`}>
        {loadingTime(0, time[0], 0)}
        {loadingTime(1, time[1], 1)}
        {loadingTime(0, time[2], 2)}
        {loadingTime(1, time[3], 3)}
        {loadingTime(0, time[4], 4)}
        {loadingTime(1, time[5], 5)}
      </div>
      <Loading loading={loading} theme={theme} />

      {pkmSelected != null && (
        <div className={`flex items-center justify-start p-8 flex-col fixed top-0 left-0 w-dvw h-dvh ${theme == 'light' ? 'bg-my-black text-my-white' : 'bg-my-white text-my-black'}`}>
          <IoMdClose
            onClick={() => setPkmSelected(null)}
            className={`absolute top-0 right-0 m-2 text-[34px]`}
          />
          <div
            onClick={() => {
              togglePKM(pkmSelected['id'])
            }}
            className={`absolute top-0 left-0 m-2 p-0.5 bg-[#3bb95d] rounded-sm`}
          >
            <IoMdAdd className={`text-[28px]`} />
          </div>
          <div className={`flex items-center gap-4`}>
            <p className={`text-[32px]`}>#{pkmSelected['id']}</p>
            <p className={`text-[22px] capitalize`}>{pkmSelected['name']}</p>
          </div>
          <img
            src={pkmSelected['sprites']['versions']['generation-v']['black-white']['animated']['front_default']}
            className={`w-56 my-5`}
          />
          <p
            className={`
              w-full text-center capitalize py-3
              ${pkmSelected.types[1] ? `rounded-t-lg` : `rounded-lg`}
            `}
            style={{ backgroundColor: getBackgroundColor(pkmSelected, 0) }}
          >{pkmSelected.types[0].type.name}</p>
          {pkmSelected.types[1] && (
            <p
              className={`
                w-full text-center capitalize py-3 rounded-b-lg
                
              `}
              style={{ backgroundColor: getBackgroundColor(pkmSelected, 1) }}
            >{pkmSelected.types[1].type.name}</p>
          )}
          <h2 className={`border ${theme == 'light' ? 'border-my-white' : 'border-my-black'} text-center capitalize py-2 w-full mt-4`}>abilities</h2>
          <div className={`border ${theme == 'light' ? 'border-my-white' : 'border-my-black'} w-full overflow-y-scroll min-h-14`}>
            {pkmSelected && pkmSelected.abilities.map((abl:any) => (
              <p className={`${theme == 'light' ? 'text-my-white' : 'text-my-black'} capitalize py-1.5 text-[14px] border px-3 ${theme == 'light' ? 'border-my-white' : 'border-my-black'}`}>{abl.ability.name}</p>
            ))}
          </div>
          <h2 className={`border ${theme == 'light' ? 'border-my-white' : 'border-my-black'} text-center capitalize py-2 w-full mt-4`}>moves</h2>
          <div className={`border ${theme == 'light' ? 'border-my-white' : 'border-my-black'} w-full overflow-y-scroll min-h-14`}>
            {pkmSelected && pkmSelected.moves.map((mv:any) => (
              <p className={`${theme == 'light' ? 'text-my-white' : 'text-my-black'} capitalize py-1.5 text-[14px] border px-3 ${theme == 'light' ? 'border-my-white' : 'border-my-black'}`}>{mv.move.name}</p>
            ))}
          </div>
        </div>
      )}
    </>
  )
}