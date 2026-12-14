import { Link } from 'react-router-dom'
import { IconeVoltar } from '../components/Icones'

const SECOES: { titulo: string; texto: string[] }[] = [
  {
    titulo: 'O que o Soldamed é',
    texto: [
      'Ferramenta de apoio ao estudo e à prática para estudantes de medicina e médicos. Não substitui o julgamento clínico, a bula, os protocolos do serviço nem a supervisão do preceptor.',
      'Prescrições feitas por estudantes saem marcadas "para validação" e só valem com a assinatura de um médico.',
    ],
  },
  {
    titulo: 'Dados que guardamos',
    texto: [
      'Sem conta: nada sai do seu aparelho. Logbook, cartões, revisões e respostas ficam no armazenamento do navegador.',
      'Com conta: seu e-mail (para o link de acesso) e os mesmos registros, para sincronizar entre aparelhos.',
      'Não coletamos localização, contatos nem dados de navegação para publicidade.',
    ],
  },
  {
    titulo: 'Dados de pacientes',
    texto: [
      'Dados de saúde são dados pessoais sensíveis pela LGPD (Lei 13.709/2018). Por isso o logbook não deve ter nada que identifique o paciente: nome, iniciais, data de nascimento, prontuário, leito, CPF, telefone.',
      'O app procura esses padrões antes de salvar e bloqueia o registro quando encontra. Documentos e receitas são montados só na tela e não são guardados.',
    ],
  },
  {
    titulo: 'Seus direitos',
    texto: [
      'Você pode, a qualquer momento: ver seus dados, baixar uma cópia, corrigir registros e apagar tudo (aparelho e nuvem) na tela Conta e dados.',
      'Apagar a conta remove seus registros do servidor.',
    ],
  },
  {
    titulo: 'Segurança',
    texto: [
      'Na nuvem, cada pessoa só consegue ler e alterar os próprios registros (regras de acesso por usuário no banco de dados). A conexão é sempre criptografada (HTTPS).',
    ],
  },
  {
    titulo: 'Conteúdo clínico',
    texto: [
      'Cada conteúdo cita a fonte usada, priorizando diretrizes brasileiras, com a data da última conferência. Fontes vencidas ou pendentes aparecem marcadas como "rever fonte".',
    ],
  },
]

export function Privacidade() {
  return (
    <>
      <div className="topo">
        <Link to="/conta" className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
        <h1>Privacidade e termos</h1>
      </div>
      <main className="conteudo">
        <div className="aviso aviso-pequi"><div><b>Rascunho para revisão jurídica</b> antes do lançamento público (indicar responsável pelo tratamento e canal de contato do encarregado).</div></div>
        {SECOES.map((s) => (
          <section key={s.titulo} className="cartao" style={{ gap: 8 }}>
            <h2 style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 18 }}>{s.titulo}</h2>
            {s.texto.map((t) => <p key={t} style={{ margin: 0, fontSize: 14.5, lineHeight: 1.55, color: '#3D3A33' }}>{t}</p>)}
          </section>
        ))}
      </main>
    </>
  )
}
