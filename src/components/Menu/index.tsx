//  IMPORTAÇÃO DOS ÍCONES
import { TbPokeball } from "react-icons/tb";
import { IoMdMenu, IoMdClose } from "react-icons/io";
import { FaSearch } from "react-icons/fa";
import { IoMoonOutline, IoSunnyOutline } from "react-icons/io5";

export default function Menu(
    { theme, menuOpen, toggleOpenMenu, toggleTheme, inputText, onSubmit, handleChange, gen1, gen2, gen3, gen4, gen5 }:
    { theme:string, menuOpen:boolean, toggleOpenMenu:any, toggleTheme:any, inputText:string, onSubmit:any, handleChange:any, gen1:any, gen2:any, gen3:any, gen4:any, gen5:any }
) {

    return(
        <>
            <div className={`fixed top-0 left-0 bg-primary w-full py-4 flex flex-row items-center justify-between px-4 mb-3 flex-wrap`}>
                <div className={`flex  items-center gap-3`}>
                    <TbPokeball className={`text-[50px]`} />
                    <p className={`font-bold`}>Pokédex</p>
                </div>

                <div
                    className={`flex`}
                    onClick={() => toggleOpenMenu()}
                >
                    {menuOpen == false ? (
                        <IoMdMenu className={`text-[36px]`}/>
                    ) : (

                        <IoMdClose className={`text-[36px]`}/>
                    )}
                </div>

                <form   
                    onSubmit={(e) => {
                        e.preventDefault()
                        onSubmit()
                    }}
                    className={`min-w-full flex justify-center items-center ${theme == '"light"' ? 'bg-[#fefefe44]' : 'bg-[#0d0d0d44]'} my-5 rounded-lg overflow-hidden`}
                >
                    <input
                        type="text"
                        value={inputText}
                        onChange={handleChange}
                        className={`w-full h-full bg-transparent px-4 py-3 text-[14px]`}
                        placeholder="Pesquise aqui"
                    />
                    <FaSearch
                        onClick={() => onSubmit()}
                        className={`text-[24px] mx-3`}
                    />
                </form>
            </div>
            <div className={`${theme == '"light"' ? 'bg-my-white' : 'bg-my-black'} w-[80dvw] h-dvh fixed top-0 ${menuOpen == true ? 'left-0 z-3' : 'left-[-80dvw] z-[-3]'} transition-all duration-500`}>
                <div
                    className={`border border-transparent flex items-center justify-between py-6 px-8 flex-wrap ${theme == '"light"' ? 'border-b-my-black' : 'border-b-my-white'}`}
                    onClick={() => toggleTheme()}
                >
                    {theme == '"light"' ? (
                        <IoSunnyOutline className={`text-[70px]`} />
                    ): (
                        <IoMoonOutline className={`text-[70px]`} />
                    )}

                    <p className={`text-[22px]`}>{theme == '"light"' ? 'Claro' : 'Escuro'}</p>
                </div>
                <div
                    className={`border border-transparent w-full flex items-center justify-between mt-3 py-3 px-8 ${theme == '"light"' ? 'border-b-my-black' : 'border-b-my-white'}`}
                    onClick={() => gen1()}
                >
                    <p className={`text-center w-[20%]`}>I</p>
                    <p className={`grow text-right`}>Gen</p>
                </div>
                <div
                    className={`border border-transparent w-full flex items-center justify-between mt-3 py-3 px-8 ${theme == '"light"' ? 'border-b-my-black' : 'border-b-my-white'}`}
                    onClick={() => gen2()}
                >
                    <p className={`text-center w-[20%]`}>II</p>
                    <p className={`grow text-right`}>Gen</p>
                </div>
                <div
                    className={`border border-transparent w-full flex items-center justify-between mt-3 py-3 px-8 ${theme == '"light"' ? 'border-b-my-black' : 'border-b-my-white'}`}
                    onClick={() => gen3()}
                >
                    <p className={`text-center w-[20%]`}>III</p>
                    <p className={`grow text-right`}>Gen</p>
                </div>
                <div
                    className={`border border-transparent w-full flex items-center justify-between mt-3 py-3 px-8 ${theme == '"light"' ? 'border-b-my-black' : 'border-b-my-white'}`}
                    onClick={() => gen4()}
                >
                    <p className={`text-center w-[20%]`}>IV</p>
                    <p className={`grow text-right`}>Gen</p>
                </div>
                <div
                    className={`border border-transparent w-full flex items-center justify-between mt-3 py-3 px-8 ${theme == '"light"' ? 'border-b-my-black' : 'border-b-my-white'}`}
                    onClick={() => gen5()}
                >
                    <p className={`text-center w-[20%]`}>V</p>
                    <p className={`grow text-right`}>Gen</p>
                </div>
            </div>
      </>
    )
}