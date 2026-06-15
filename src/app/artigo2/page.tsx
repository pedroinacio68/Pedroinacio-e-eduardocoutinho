export default function Artigo2() {
    return (
        <article style={{ fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: '0 auto', padding: '20px', color: '#333', lineHeight: '1.6' }}>
            
            {/* Título Principal */}
            <h1 style={{ color: '#0056b3', borderBottom: '2px solid #0056b3', paddingBottom: '10px' }}>
                Artigo 2: Vencendo a Arquitetura Hostil – As Cadeiras que Sobem Escadas
            </h1>

            {/* Seção: Resumo */}
            <section style={{ marginBottom: '25px', marginTop: '20px' }}>
                <p style={{ fontSize: '1.1em', fontStyle: 'italic', color: '#555' }}>
                    Apesar das leis de acessibilidade, degraus e calçadas irregulares continuam sendo os maiores inimigos da mobilidade urbana. A engenharia robótica encontrou uma solução definitiva criando cadeiras de rodas capazes de escalar escadas de forma autônoma e segura.
                </p>
            </section>

            {/* Seção: Como Funciona a Magia da Engenharia? */}
            <section style={{ marginBottom: '25px' }}>
                <h2 style={{ color: '#2c3e50' }}>Como Funciona a Magia da Engenharia?</h2>
                <p>
                    Existem duas abordagens principais no mercado atual para resolver esse desafio:
                </p>
                
                <ul style={{ paddingLeft: '20px' }}>
                    <li style={{ marginBottom: '10px' }}>
                        <strong>Sistemas de Lagartas (Esteiras):</strong> Semelhantes aos tanques de guerra, estas cadeiras possuem esteiras de borracha retráteis que se fixam firmemente nas quinas dos degraus, distribuindo o peso e subindo de forma contínua.
                    </li>
                    <li style={{ marginBottom: '10px' }}>
                        <strong>Rodas Giroscópicas Intercaladas:</strong> Modelos mais avançados utilizam conjuntos de rodas que giram sobre si mesmas. Sensores giroscópicos medem a inclinação em tempo real, recalculando o centro de gravidade centenas de vezes por segundo para que o assento permaneça perfeitamente nivelado enquanto a cadeira "escala" os degraus.
                    </li>
                </ul>
                
                {/* Imagem Ilustrativa do Funcionamento Mecânico */}
                <div style={{ textAlign: 'center', margin: '20px 0' }}>
                    <img 
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQCpdCWBcKfHrH2r_ehwdD07LUHICYQB7Odw&s   " 
                        alt="Mecanismos robóticos e esteiras tecnológicas de tração" 
                        style={{ maxWidth: '100%', height: 'auto ', borderRadius: '16px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}
                    />
                    <p style={{ fontSize: '0.85em', color: '#777', marginTop: '5px' }}>Sistemas de tração avançados garantem a aderência necessária para superar desníveis urbanos.</p>
                </div>
            </section>

            {/* Seção: Segurança em Primeiro Lugar */}
            <section style={{ marginBottom: '25px' }}>
                <h2 style={{ color: '#2c3e50' }}>Segurança em Primeiro Lugar</h2>
                <p>
                    A maior barreira para a popularização desses modelos sempre foi a segurança. Hoje, sensores de proximidade integrados impedem que a cadeira inicie a subida se detectarem óleo, gelo ou irregularidades excessivas nos degraus. Caso ocorra uma falha de energia no meio da escada, travas mecânicas automáticas entram em ação instantaneamente, impedindo qualquer queda.
                </p>

                {/* Imagem Ilustrativa de Segurança e Arquitetura Urbana */}
                <div style={{ textAlign: 'center', margin: '20px 0' }}>
                    <img 
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR01GF1M0aWcMMPVzmeZxKGd3l3QX7EOBo2TA&s" 
                        alt="Escadaria de pedra em ambiente urbano desafiador" 
                        style={{ maxWidth: '100%', height: 'auto', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}
                    />
                    <p style={{ fontSize: '0.85em', color: '#777', marginTop: '5px' }}>Sensores integrados mapeiam obstáculos em tempo real para garantir subidas sem riscos.</p>
                </div>
            </section>

        </article>
    );
}