//IMPORTAÇÃO DOS ÍCONES
import { GiPokecog } from "react-icons/gi";

export default function Loading({ loading, theme } : { loading: boolean, theme:string | null }) {
    return(
        <>
            {loading == true && (
                <div className={`fixed top-0 left-0 w-full h-dvh flex flex-col items-center justify-center text-center overflow-hidden
                ${theme == 'light' ? 'bg-my-white text-my-black' : 'bg-my-black text-my-white'}`}>
                    <GiPokecog
                        className={`text-primary text-[96px] animate-pokeball mb-4 `}
                    />
                    <p>Loading</p>
                </div>
            )}
        </>
    )
}