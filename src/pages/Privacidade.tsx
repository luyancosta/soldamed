import { Link } from 'react-router-dom'
import { IconeVoltar } from '../components/Icones'
import { TextoLegal, type SecaoLegal } from '../components/TextoLegal'
import { LEGAL } from '../data/legal'

const email = <a href={`mailto:${LEGAL.email}`} style={{ textDecoration: 'underline' }}>{LEGAL.email}</a>

const SECOES: SecaoLegal[] = [
  {
    titulo: 'Quem é o responsável',
    itens: [
      <>O Plantão + Fácil é mantido por <b>{LEGAL.responsavel}</b>, {LEGAL.tipo}, de {LEGAL.cidade}, que é o controlador dos dados pessoais tratados no app (Lei 13.709/2018, a LGPD).</>,
      <>Contato e encarregado pelo tratamento de dados (DPO): {email}.</>,
    ],
  },
  {
    titulo: 'Para quem é o app',
    itens: [
      'O Plantão + Fácil é de uso exclusivo de estudantes de medicina e médicos, maiores de 18 anos, como ferramenta de estudo e de apoio. Nada nele substitui a avaliação e a conduta de um médico.',
    ],
  },
  {
    titulo: 'Que dados tratamos',
    itens: [
      <><b>Sem conta:</b> nenhum dado seu sai do aparelho. Logbook, cartões, revisões, respostas e preferências ficam só no armazenamento do navegador.</>,
      <><b>Com conta:</b> seu e-mail, o nome pelo qual quer ser chamado, o que você é (estudante, interno, residente ou médico), a data e a versão do aceite dos termos, um identificador interno da conta e os registros que você cria (logbook, cartões, revisões e respostas), com as datas de alteração.</>,
      <><b>Busca com IA (só com conta):</b> quantas perguntas você fez em cada dia, para aplicar o limite diário. O texto da pergunta e a resposta não são guardados pelo app.</>,
      'O provedor do servidor mantém registros técnicos de acesso, como endereço IP e horário, para segurança e funcionamento do login.',
      'Não coletamos CPF, telefone, CRM, localização, contatos nem dados de navegação para publicidade. Não usamos Google Analytics, pixels ou qualquer outro rastreamento.',
    ],
  },
  {
    titulo: 'Dados de pacientes',
    itens: [
      'Dados de saúde são dados pessoais sensíveis (LGPD, art. 5º, II). Por isso é proibido registrar no app qualquer dado que identifique um paciente: nome, iniciais, data de nascimento, prontuário, leito, CPF, telefone ou endereço.',
      'O app procura esses padrões antes de salvar o logbook e antes de enviar uma pergunta à IA, e bloqueia quando encontra. Receitas, documentos e a anamnese guiada são montados só na tela: não são salvos nem enviados. Os pedidos de exame, atestados, relatórios e termos também. Os exames em "Ler exames", colados, em PDF ou em foto, são lidos no próprio aparelho: o arquivo não sai dele, não é salvo e some ao sair da tela.',
    ],
  },
  {
    titulo: 'Para que usamos e com qual base legal',
    itens: [
      'Criar e manter sua conta, enviar o código de acesso e sincronizar seus registros entre aparelhos: execução do serviço que você pediu (LGPD, art. 7º, V).',
      'Responder às perguntas feitas na busca com IA e controlar o limite diário: execução do serviço que você pediu (art. 7º, V).',
      'Nome e o que você é: tratar você pelo nome e confirmar que o app é usado por quem ele se destina (art. 7º, V e IX). Aceite dos termos: comprovar o seu acordo (art. 7º, VI).',
      'Registros técnicos de acesso: segurança e prevenção de fraude (art. 7º, IX, legítimo interesse).',
      'Não vendemos, alugamos nem usamos seus dados para publicidade.',
    ],
  },
  {
    titulo: 'O que fica guardado no seu aparelho',
    itens: [
      'O app não usa cookies. Usa o armazenamento local do navegador para: seus registros (plantaofacil.dados.v1), o modo de uso didático ou rápido (plantaofacil.modo), os atalhos do rodízio (plantaofacil.rodizio) e, se você entrar, a sessão de login do Supabase e a data em que você entrou (plantaofacil.entrou), que permite usar o app sem internet.',
      'Para funcionar sem internet, o app também guarda uma cópia das próprias telas (cache do aplicativo). Tudo isso é necessário para o funcionamento e some quando você apaga os dados ou limpa os dados do site no navegador.',
    ],
  },
  {
    titulo: 'Com quem compartilhamos e onde ficam os dados',
    itens: [
      <>Quando você cria conta, os dados ficam no {LEGAL.operadorBanco}, que atua como operador. Os servidores ficam nos <b>{LEGAL.regiaoBanco}</b>. Isso é transferência internacional de dados, feita nos termos do art. 33 da LGPD, com as garantias contratuais de proteção de dados oferecidas pelo provedor.</>,
      'O e-mail com o código de acesso é enviado pelo serviço de login do Supabase, diretamente ou por um provedor de envio de e-mails, que recebe só o seu endereço e o código.',
      <>Na busca com IA, o texto da pergunta e trechos do conteúdo do próprio app são enviados pelo servidor do app à {LEGAL.operadorIa}, nos {LEGAL.regiaoIa}, só para gerar a resposta. Isso também é transferência internacional (art. 33 da LGPD). A empresa trata esses dados conforme a política dela para uso por API. Seu e-mail não é enviado.</>,
      'As fontes de letra e as ilustrações vêm do próprio app: abrir o Plantão + Fácil não envia seus dados a terceiros. Os links para diretrizes abrem os sites oficiais das entidades, que têm políticas próprias.',
    ],
  },
  {
    titulo: 'Por quanto tempo',
    itens: [
      'Enquanto a sua conta existir. Ao excluir a conta, o cadastro e os registros são apagados do banco na hora.',
      'Cópias de segurança do provedor podem manter os dados por um período curto, até serem substituídas.',
    ],
  },
  {
    titulo: 'Seus direitos',
    itens: [
      <>Pela LGPD (art. 18) você pode: confirmar se tratamos seus dados, acessá-los, corrigi-los, levá-los para outro serviço, pedir a eliminação e saber com quem são compartilhados.</>,
      <>No app, em <Link to="/conta" style={{ textDecoration: 'underline' }}>Conta e dados</Link>, você baixa uma cópia, apaga os registros ou exclui a conta. Para qualquer outro pedido, escreva para {email}. Respondemos em até 15 dias.</>,
      'Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).',
    ],
  },
  {
    titulo: 'Segurança',
    itens: [
      'A conexão é sempre criptografada (HTTPS). No banco, regras de acesso por usuário garantem que cada pessoa só lê e altera os próprios registros. O app não guarda senha: o acesso é por código enviado ao e-mail, que vale por pouco tempo e uma vez só.',
    ],
  },
  {
    titulo: 'Mudanças nesta política',
    itens: [
      <>Esta política vale a partir de {LEGAL.vigencia}. Se ela mudar, a nova versão aparece aqui com a nova data e, havendo mudança relevante, avisamos no app.</>,
    ],
  },
]

export function Privacidade() {
  return (
    <>
      <div className="topo">
        <Link to="/conta" className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
        <h1>Política de privacidade</h1>
      </div>
      <main className="conteudo">
        <TextoLegal
          secoes={SECOES}
          rodape={<Link to="/termos" className="botao-link" style={{ alignSelf: 'center', textDecoration: 'underline' }}>Ler os Termos de uso</Link>}
        />
      </main>
    </>
  )
}
