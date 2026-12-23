import { Link } from 'react-router-dom'
import { IconeVoltar } from '../components/Icones'
import { TextoLegal, type SecaoLegal } from '../components/TextoLegal'
import { LEGAL } from '../data/legal'

const email = <a href={`mailto:${LEGAL.email}`} style={{ textDecoration: 'underline' }}>{LEGAL.email}</a>

const SECOES: SecaoLegal[] = [
  {
    titulo: 'Aceitação',
    itens: [
      <>Estes termos regem o uso do Plantão + Fácil, mantido por {LEGAL.responsavel} ({LEGAL.cidade}). Ao usar o app você concorda com eles e com a <Link to="/privacidade" style={{ textDecoration: 'underline' }}>Política de privacidade</Link>. Se não concordar, não use o app.</>,
    ],
  },
  {
    titulo: 'Para quem é',
    itens: [
      'O Plantão + Fácil é de uso exclusivo de estudantes de medicina e médicos, maiores de 18 anos. Não é destinado a pacientes nem ao público em geral.',
    ],
  },
  {
    titulo: 'O que o app é, e o que não é',
    itens: [
      'É uma ferramenta de estudo e de apoio, com conteúdo baseado nas diretrizes brasileiras citadas em cada tela, com a data da última conferência.',
      <><b>Nada no app substitui a avaliação, o julgamento e a conduta de um médico.</b> O Plantão + Fácil não é dispositivo médico, não faz diagnóstico e não decide tratamento. Diretrizes mudam e o conteúdo pode conter erros ou estar desatualizado: confira sempre a bula, o protocolo do seu serviço e a fonte original antes de qualquer decisão.</>,
      'Calculadoras, escores e doses são auxílios. A responsabilidade pela indicação, pela dose e pela prescrição é sempre de quem atende o paciente.',
      'A busca com IA monta respostas automáticas a partir do conteúdo do app e pode errar, omitir ou misturar informações. Use-a só para localizar e estudar o conteúdo, e confira sempre na tela e na fonte citadas.',
    ],
  },
  {
    titulo: 'Receitas e documentos',
    itens: [
      'Os modelos de receita e de documentos são pontos de partida. Quem assina responde pelo conteúdo.',
      'Estudantes não podem prescrever: receitas sem CRM saem marcadas "para validação" e só valem com a assinatura de um médico.',
    ],
  },
  {
    titulo: 'O que não é permitido',
    itens: [
      'Registrar no app qualquer dado que identifique um paciente (nome, iniciais, data de nascimento, prontuário, leito, CPF, telefone, endereço).',
      'Usar o app para fins ilegais, tentar acessar dados de outras pessoas, sobrecarregar ou atacar o serviço, ou copiar e redistribuir o conteúdo do app como se fosse seu.',
    ],
  },
  {
    titulo: 'Conta',
    itens: [
      'A conta é opcional e serve para sincronizar seus registros entre aparelhos. O acesso é por código enviado ao seu e-mail; mantenha o e-mail protegido e não passe o código para ninguém. A conta é pessoal.',
      'Você pode excluir a conta a qualquer momento em Conta e dados. A conta pode ser suspensa em caso de violação destes termos.',
    ],
  },
  {
    titulo: 'Gratuidade',
    itens: [
      'O Plantão + Fácil é gratuito e não vende produtos nem serviços. Por isso não há cobrança, reembolso ou cancelamento de compra. Se algum dia houver recurso pago, as condições serão informadas antes, com as regras do Código de Defesa do Consumidor.',
    ],
  },
  {
    titulo: 'Propriedade intelectual',
    itens: [
      'Os textos, ilustrações, pictogramas, a marca e o logotipo do Plantão + Fácil pertencem ao responsável pelo app.',
      'As diretrizes e protocolos citados pertencem às respectivas entidades (sociedades médicas, Ministério da Saúde e outras). O app resume as recomendações com suas próprias palavras e indica o link do documento oficial; não reproduz os documentos.',
      'As fontes de letra Open Sans, Inter e Hind (na logo) são usadas sob a licença SIL Open Font License 1.1.',
    ],
  },
  {
    titulo: 'Limitação de responsabilidade',
    itens: [
      'Na medida permitida pela lei, o responsável pelo app não responde por decisões clínicas tomadas com base no conteúdo do app, nem por danos decorrentes de uso em desacordo com estes termos.',
      'O app é oferecido como está, sem garantia de funcionamento ininterrupto. Mantenha cópia dos seus dados (Conta e dados → Baixar).',
    ],
  },
  {
    titulo: 'Mudanças nos termos',
    itens: [
      <>Estes termos valem a partir de {LEGAL.vigencia}. Mudanças relevantes serão avisadas no app; continuar usando depois do aviso significa aceitar a nova versão.</>,
    ],
  },
  {
    titulo: 'Lei aplicável e foro',
    itens: [
      `Aplicam-se as leis brasileiras. Fica eleito o foro da comarca de ${LEGAL.cidade}, ressalvados os casos em que a lei garanta ao usuário o foro do próprio domicílio.`,
    ],
  },
  {
    titulo: 'Contato',
    itens: [<>Dúvidas, sugestões ou correções de conteúdo: {email}.</>],
  },
]

export function Termos() {
  return (
    <>
      <div className="topo">
        <Link to="/conta" className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
        <h1>Termos de uso</h1>
      </div>
      <main className="conteudo">
        <TextoLegal
          secoes={SECOES}
          rodape={<Link to="/privacidade" className="botao-link" style={{ alignSelf: 'center', textDecoration: 'underline' }}>Ler a Política de privacidade</Link>}
        />
      </main>
    </>
  )
}
