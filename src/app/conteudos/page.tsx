export default function Conteúdos() {
  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif', lineHeight: '1.5', fontSize: '20px' }}>
      
      {/* TEXTO ADICIONADO ANTES DO CONTEÚDO */}
      <p style={{ fontWeight: 'bold', fontSize: '24px', textAlign: 'center', marginBottom: '20px', color: '#333' }}>
        A Revolution da Mobilidade
      </p>

      {/* TÍTULO GRANDE */}
      <h1 style={{ color: '#0056b3', textAlign: 'center', fontSize: '36px', marginBottom: '30px' }}>
        Cadeiras de Rodas Tecnológicas
      </h1>
      
      {/* TEXTO DE EXPLICAÇÃO SIMPLES */}
      <p style={{ fontSize: '18px', color: '#555', textAlign: 'center', marginBottom: '25px', fontStyle: 'italic' }}>
        Este conteúdo apresenta como a tecnologia de ponta está transformando a vida de pessoas com deficiência, destacando os modelos mais modernos de cadeiras de rodas que superam barreiras antes intransponíveis.
      </p>
      
      <img 
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvPglek1H7-Uya6AS8C5_AMJ-RgBysFRZUyA&s"
        alt="Cadeira de rodas moderna" 
        style={{ width: '100%', borderRadius: '12px', marginBottom: '25px' }}
      />

      {/* SEÇÃO: ENTENDENDO A TECNOLOGIA E A MOBILIDADE */}
      <h2 style={{ fontSize: '24px', color: '#111', marginBottom: '15px', fontWeight: 'bold' }}>
        Entendendo a Tecnologia e a Mobilidade
      </h2>

      <p style={{ marginBottom: '15px' }}>
        O avanço da engenharia biomédica e da robótica transformou as cadeiras de rodas de simples equipamentos de transporte em verdadeiras extensões de liberdade e autonomia. Hoje, a tecnologia foca em superar as barreiras arquitetônicas e físicas mais complexas que pessoas com deficiência ou mobilidade reduzida enfrentam diariamente.
      </p>

      <p style={{ marginBottom: '15px' }}>
        Este conteúdo destaca três grandes inovações desse mercado:
      </p>

      {/* LISTA DE INOVAÇÕES (Substituindo o strong por estilos inline) */}
      <ul style={{ paddingLeft: '20px', marginBottom: '20px' }}>
        <li style={{ marginBottom: '15px' }}>
          <span style={{ fontWeight: '600', color: '#0056b3' }}>Modelos que sobem escadas:</span> Utilizam sistemas de tração adaptáveis (como esteiras) para eliminar a dependência de rampas ou elevadores em locais não acessíveis.
        </li>
        <li style={{ marginBottom: '15px' }}>
          <span style={{ fontWeight: '600', color: '#0056b3' }}>Modelos ortostáticos (que ficam de pé):</span> Permitem que o usuário mude da posição sentada para a vertical de forma segura, o que traz benefícios imensos para a saúde óssea, circulatória e para a inclusão social "olho no olho".
        </li>
        <li style={{ marginBottom: '15px' }}>
          <span style={{ fontWeight: '600', color: '#0056b3' }}>Modelos com controle cefálico:</span> Direcionados para pessoas com limitações severas nos membros superiores, essas cadeiras utilizam sensores e giroscópios que transformam pequenos movimentos da cabeça em comandos precisos de navegação.
        </li>
      </ul>

      {/* CONCLUSÃO */}
      <p style={{ marginTop: '20px', marginBottom: '30px' }}>
        Em suma, o objetivo principal é mostrar que essas tecnologias não são itens de luxo, mas sim ferramentas essenciais que garantem o direito de ir, vir e se posicionar no mundo com total independência.
      </p>

      {/* FRASE DE IMPACTO */}
      <h2 style={{ textAlign: 'center', color: '#0056b3', fontSize: '26px', marginTop: '40px' }}>
        "A tecnologia quebra barreiras físicas e redefine a autonomia humana."
      </h2>

    </div>
  );
}