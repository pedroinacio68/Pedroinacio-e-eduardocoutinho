export default function Integrantes() {
  const alunos = [
    {
      nome: "Eduardo Coutinho da Silva",
      curso: "Desenvolvimento de Sistemas",
      instituicao: "ETE - Escola Técnica Estadual",
      cor: "from-blue-500 to-indigo-600"
    },
    {
      nome: "Pedro Inácio Monteiro Silva",
      curso: "Desenvolvimento de Sistemas",
      instituicao: "ETE - Escola Técnica Estadual",
      cor: "from-emerald-500 to-teal-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center">
      {/* Título Principal */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          Integrantes do Projeto
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 sm:mt-4">
          Desenvolvedores do sistema.
        </p>
      </div>

      {/* Grid de Cards */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 max-w-4xl w-full">
        {alunos.map((aluno, index) => (
          <div 
            key={index} 
            className="bg-white rounded-2xl shadow-xl overflow-hidden transform transition duration-300 hover:scale-105 flex flex-col justify-between"
          >
            {/* Header do Card */}
            <div className={`bg-gradient-to-r ${aluno.cor} p-6 text-white`}>
              <h2 className="text-xl font-bold tracking-wide">{aluno.nome}</h2>
              <p className="text-sm opacity-90 mt-1">{aluno.instituicao}</p>
            </div>

            {/* Corpo do Card */}
            <div className="p-6 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800">
                  {aluno.curso}
                </span>
              </div>

              {/* Rodapé do Card */}
              <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end">
                <span className="text-xs text-gray-400 font-medium">Estudante Técnico</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}