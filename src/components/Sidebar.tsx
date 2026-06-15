import Link from "next/link"
export default function Sidebar(){
    return(
        <div>   
            <Link href="/" className=" flex rounded px-3 py-2 text-sm font-semibold transition hover:bg-neutral-200/70">
                Home
             </Link>

            <Link href="/conteudos" className=" flex rounded px-3 py-2 text-sm font-semibold transition hover:bg-neutral-200/70">  conteúdo </Link>

            <Link href="/artigo1" className=" flex rounded px-3 py-2 text-sm font-semibold transition hover:bg-neutral-200/70">  Artigo 1 </Link>

            <Link href="/artigo2" className=" flex rounded px-3 py-2 text-sm font-semibold transition hover:bg-neutral-200/70">  Artigo 2 </Link>
            
            <Link href="/artigo3" className=" flex rounded px-3 py-2 text-sm font-semibold transition hover:bg-neutral-200/70">  Artigo 3 </Link>
        
        </div>

        
    )
}