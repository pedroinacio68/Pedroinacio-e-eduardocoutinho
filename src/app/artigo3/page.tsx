export default function Artigo3() {
    return (
        <article style={{ fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: '0 auto', padding: '20px', color: '#333', lineHeight: '1.6' }}>
            
            {/* Título Principal */}
            <h1 style={{ color: '#0056b3', borderBottom: '2px solid #0056b3', paddingBottom: '10px' }}>
                Artigo 3: Liberdade pelo Olhar e Movimento – O Controle Baseado na Cabeça
            </h1>

            {/* Seção: Resumo */}
            <section style={{ marginBottom: '25px', marginTop: '20px' }}>
                <p style={{ fontSize: '1.1em', fontStyle: 'italic', color: '#555' }}>
                    Para indivíduos com tetraplegia severa, esclerose lateral amiotrófica (ELA) ou lesões medulares altas, operar um joystick convencional com as mãos é impossível. O avanço das interfaces homem-máquina (HMI) deu origem a cadeiras de rodas controladas exclusivamente por movimentos da cabeça ou inclinação do pescoço.
                </p>
            </section>

            {/* Seção: As Tecnologias de Comando */}
            <section style={{ marginBottom: '25px' }}>
                <h2 style={{ color: '#2c3e50' }}>As Tecnologias de Comando</h2>
                <p>
                    O mercado atual se divide em três principais sistemas de captação de movimento para navegação autônoma:
                </p>
                
                <ul style={{ paddingLeft: '20px' }}>
                    <li style={{ marginBottom: '10px' }}>
                        <strong>Sensores de Encosto de Cabeça:</strong> Sensores de pressão embutidos nas abas laterais do encosto leem o toque leve e a inclinação da cabeça do usuário.
                    </li>
                    <li style={{ marginBottom: '10px' }}>
                        <strong>Giroscópios em Wearables:</strong> O usuário utiliza um pequeno dispositivo acessório (como um boné ou óculos adaptados) com acelerômetro integrado para direcionar a cadeira.
                    </li>
                    <li style={{ marginBottom: '10px' }}>
                        <strong>Câmeras e Rastreamento Facial:</strong> Sistemas avançados de visão computacional traduzem a direção do olhar ou o movimento do nariz em comandos de movimento.
                    </li>
                </ul>
                
                {/* Imagem Ilustrativa dos Sensores e Tecnologia Wearable */}
                <div style={{ textAlign: 'center', margin: '20px 0' }}>
                    <img 
                        src="https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=1000" 
                        alt="Sensores eletrônicos e circuitos integrados inteligentes" 
                        style={{ width: '100%', maxHeight: '450px', objectFit: 'cover', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}
                    />
                    <p style={{ fontSize: '0.85em', color: '#777', marginTop: '5px' }}>Interfaces eletrônicas processam movimentos milimétricos da cabeça em comandos de direção.</p>
                </div>
            </section>

            {/* Seção: Inteligência Artificial Contra Acidentes */}
            <section style={{ marginBottom: '25px' }}>
                <h2 style={{ color: '#2c3e50' }}>Inteligência Artificial Contra Acidentes</h2>
                <p>
                    Como esses comandos dependem de movimentos que fazemos naturalmente durante o dia, o software dessas cadeiras utiliza Inteligência Artificial para diferenciar um bocejo ou uma conversa de um comando real de direção. Além disso, elas contam com sensores de proximidade que freiam a cadeira automaticamente ao detectar obstáculos, garantindo que um movimento involuntário não cause colisões.
                </p>

                {/* Imagem Ilustrativa de Inteligência Artificial e Mapeamento */}
                <div style={{ textAlign: 'center', margin: '20px 0' }}>
                    <img 
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRh7HYt0_7PAyuInwQLI5S4cWyUyBzgDcyPfg&s" 
                        alt="Representação visual de inteligência artificial e processamento de dados" 
                        style={{ width: '100%', maxHeight: '450px', objectFit: 'cover', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}
                    />
                    <p style={{ fontSize: '0.85em', color: '#777', marginTop: '5px' }}>Sistemas de IA atuam como copilotos preventivos, impedindo colisões e interpretando comandos falsos.</p>
                </div>
            </section>

        </article>
    );
}