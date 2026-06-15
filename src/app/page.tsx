export default function Page() {
  return (
    <div className="max-w-4xl mx-auto p-4"> 
      
      {/* Texto posicionado ANTES do vídeo */}
      <section className="prose max-w-none text-gray-800 dark:text-gray-200 mb-6">
        <p className="mb-4 leading-relaxed text-2xl font-bold text-black">
          Seja bem-vindo à nossa plataforma oficial de apresentação do projeto. No vídeo abaixo, 
          você pôde acompanhar uma introdução detalhada sobre os nossos principais objetivos.
        </p>
        
        <p className="text-lg font-bold text-gray-900 dark:text-white">
          
          
          
        </p>
      </section>

      {/* Container do Vídeo (Link/Iframe) */}
      <div className="mb-8">
        <iframe 
          className="w-full aspect-video rounded-xl shadow-lg" 
          src="https://www.youtube.com/embed/95OCYRZyYV4?si=I_vxbSEt9YZeC_Dl" 
          title="YouTube video player" 
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          referrerPolicy="strict-origin-when-cross-origin" 
          allowFullScreen
        ></iframe>
      </div>

    </div>
  )
}