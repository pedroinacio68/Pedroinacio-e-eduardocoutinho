export default function Artigo1() {
    return (
        <article style={{ fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: '0 auto', padding: '20px', color: '#333', lineHeight: '1.6' }}>
            
            {/* Título Principal */}
            <h1 style={{ color: '#0056b3', borderBottom: '2px solid #0056b3', paddingBottom: '10px' }}>
                Artigo 1: A Revolução da Verticalização – O Impacto de Ficar de Pé sobre Rodas
            </h1>

            {/* Seção: Resumo */}
            <section style={{ marginBottom: '25px', marginTop: '20px' }}>
                <p style={{ fontSize: '1.1em', fontStyle: 'italic', color: '#555' }}>
                    Para quem utiliza cadeira de rodas, o mundo é frequentemente desenhado a partir de uma perspectiva abaixo da linha dos olhos da maioria das pessoas. As cadeiras de rodas tecnológicas com função de verticalização estão mudando esse paradigma, permitindo que o usuário fique de pé com o toque de um botão.
                </p>
            </section>

            {/* Seção: Tecnologia e Funcionamento */}
            <section style={{ marginBottom: '25px' }}>
                <h2 style={{ color: '#2c3e50' }}>Tecnologia e Funcionamento</h2>
                <p>
                    Esses modelos utilizam sistemas hidráulicos ou atuadores elétricos acoplados a um software de estabilização inteligente. Quando o comando é ativado, a estrutura do assento, do encosto e dos apoios de perna se articulam gradualmente, elevando o usuário de forma segura enquanto cintos e suportes de joelho garantem a fixação do corpo.
                </p>
                
                {/* Imagem Ilustrativa do Funcionamento */}
                <div style={{ textAlign: 'center', margin: '20px 0' }}>
                    <img 
                        src="https://st3.depositphotos.com/11233746/17068/i/450/depositphotos_170687336-stock-photo-disabled-man-in-wheelchair.jpg" 
                        alt="Cadeira de rodas com tecnologia avançada simulando elevação" 
                        style={{ width:'300px' ,maxWidth: '100%', height: 'auto', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}
                    />
                    <p style={{ fontSize: '0.85em', color: '#777', marginTop: '5px' }}>Mecanismos modernos permitem a transição suave para a posição vertical de forma estável.</p>
                </div>
            </section>

            {/* Seção: Benefícios Clínicos e Sociais */}
            <section style={{ marginBottom: '25px' }}>
                <h2 style={{ color: '#2c3e50' }}>Benefícios Clínicos e Sociais</h2>
                <p>
                    A possibilidade de ficar de pé vai muito além da conveniência de alcançar uma prateleira alta. Especialistas apontam benefícios de saúde cruciais:
                </p>
                
                <ul style={{ paddingLeft: '20px' }}>
                    <li style={{ marginBottom: '10px' }}>
                        <strong>Melhora Circulatória e Óssea:</strong> O suporte de carga nas pernas ajuda a prevenir a osteoporose e melhora a circulação sanguínea.
                    </li>
                    <li style={{ marginBottom: '10px' }}>
                        <strong>Função Digestiva e Renal:</strong> A gravidade auxilia no funcionamento correto do sistema digestivo e urinário.
                    </li>
                    <li style={{ marginBottom: '10px' }}>
                        <strong>Inclusão Social e Psicologia:</strong> Conversar com as pessoas "olho no olho" reduz a sensação de isolamento e melhora significativamente a autoestima do usuário.
                    </li>
                </ul>

                <p style={{ marginTop: '15px' }}>
                    Modelos modernos já permitem que a cadeira se desloque mesmo enquanto o usuário está na posição vertical, garantindo total autonomia em coquetéis, balcões de atendimento e ambientes de trabalho.
                </p>

                {/* Imagem Ilustrativa da Inclusão Social */}
                <div style={{ textAlign: 'center', margin: '20px 0' }}>
                    <img 
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyFdaFuR-Qf4vg_5zydmIqGbeGfP5OnesdJw&s" 
                        alt="Pessoas sorrindo e interagindo de forma inclusiva" 
                        style={{  width: '600px', maxWidth: '100%', height: 'h-', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}
                    />
                    <p style={{ fontSize: '0.85em', color: '#777', marginTop: '5px' }}>A tecnologia promove a autonomia e o contato visual direto na convivência social.</p>
                </div>
            </section>

        </article>
    );
}