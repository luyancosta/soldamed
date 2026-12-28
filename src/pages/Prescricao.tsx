import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { condicoes } from '../data/condicoes'
import { daCondicao, medicamentos, modelosAmbulatoriais, modelosEnfermaria, ROTULO_RECEITA, SISTEMAS, type Medicamento, type ModeloEnfermaria, type TipoReceita } from '../data/medicamentos'
import { Pictogramas } from '../components/Pictogramas'
import { Fonte } from '../components/Fonte'
import { IconeAlerta, IconeBusca, IconeCheck, IconeReceita, IconeVoltar } from '../components/Icones'
import { AvisosDoItem, PainelAlergias, PainelFigado, type AvisoItem } from '../components/ReceitaPaciente'
import { ReceitaPorDoenca } from '../components/ReceitaPorDoenca'
import { marcasDe } from '../data/marcas'
import { ajusteFigado, type Classe } from '../lib/figado'
import { avisosAlergia, interacoesDaReceita } from '../lib/interacoes'
import { buscarKits, buscarRemedios, kitPorNome } from '../lib/receitaDoenca'
import { useModo } from '../lib/modo'
import { ordenarMedidas, textoMedida, type Medida } from '../data/medidas'
import { verificarPrescricao } from '../lib/verificador'
import { ajusteRim, calcularRim, type ItemRim, type Rim } from '../lib/rim'
import { pegarRim } from '../lib/pacienteRim'
import { categoriaTfg } from '../lib/escores'
import { num } from '../lib/numero'
import { foiEditado, grupoDe, textoProntuario, itemDoCatalogo, itemLivre, lerRascunho, medsDaReceita, moverNoGrupo, restaurar, salvarRascunho, separarPorReceita, textoReceita, validadeRetencao, type Grupo, type ItemReceita } from '../lib/receita'

/** Atalho do catálogo: só o que a farmácia vende sem receita. */
const LIVRES = 'so-sem-receita'

/** Catálogo navegável: Sistema → condição → medicamentos (como no Cuidado Para Todos). */
function Catalogo({ naReceita, onAdicionar }: { naReceita: Set<string>; onAdicionar: (m: Medicamento) => void }) {
  const [sistema, setSistema] = useState<string | null>(null)
  const soLivres = sistema === LIVRES
  const atual = soLivres ? { condicoes: SISTEMAS.flatMap((s) => s.condicoes).filter((c) => medicamentos.some((m) => m.semReceita && m.categoria === c)) } : SISTEMAS.find((s) => s.id === sistema)
  return (
    <section className="cartao nao-imprimir" aria-label="Catálogo por sistema">
      <b style={{ fontSize: 15 }}>Escolher por sistema ou doença</b>
      <div className="chips" role="group" aria-label="Sistemas">
        <button className="chip" aria-pressed={sistema === LIVRES} onClick={() => setSistema(sistema === LIVRES ? null : LIVRES)}>Sem receita</button>
        {SISTEMAS.filter((s) => s.condicoes.length).map((s) => (
          <button key={s.id} className="chip" aria-pressed={sistema === s.id} onClick={() => setSistema(sistema === s.id ? null : s.id)}>
            {s.nome}
          </button>
        ))}
      </div>
      {atual
        ? atual.condicoes.map((c) => (
            <div key={c} style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: '0 8px', marginTop: 6 }}>
                <span className="secao-titulo">{c}</span>
                {condicoes.filter((d) => d.catalogo === c).map((d) => (
                  <Link key={d.id} to={`/doencas/${d.id}`} className="botao-link" style={{ fontSize: 'var(--fs-xs)', textDecoration: 'underline', minHeight: 32 }}>
                    {condicoes.filter((x) => x.catalogo === c).length > 1 || !d.nome.toLowerCase().includes(c.toLowerCase().split(' ')[0]) ? d.nome.split(' (')[0] : 'Resumo de manejo'}
                  </Link>
                ))}
              </div>
              {medicamentos
                .filter((m) => (soLivres ? !!m.semReceita && m.categoria === c : daCondicao(m, c)))
                .map((m) => {
                  const ja = naReceita.has(m.id)
                  return (
                    <button
                      key={m.id}
                      className="lista-linha botao-link"
                      style={{ width: '100%', color: 'var(--tinta)', textAlign: 'left', alignItems: 'center' }}
                      onClick={() => onAdicionar(m)}
                      disabled={ja}
                      aria-label={ja ? `${m.nome} (já na receita)` : `Adicionar ${m.nome}`}
                    >
                      <span style={{ color: ja ? 'var(--texto-2)' : 'var(--verde)', fontWeight: 800, width: 16 }}>{ja ? '✓' : '+'}</span>
                      <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <span style={{ fontWeight: 650 }}>{m.nome}</span>
                        <span className="texto-2" style={{ fontSize: 'var(--fs-xs)', fontWeight: 500 }}>{m.porque.classe}{marcasDe(m.id).length ? ` · ${marcasDe(m.id).join(', ')}` : ''}</span>
                        {m.receita ? <SeloReceita tipo={m.receita} /> : m.semReceita ? <SeloSemReceita /> : null}
                      </span>
                    </button>
                  )
                })}
            </div>
          ))
        : <small className="texto-2">Toque num sistema para ver as condições e os medicamentos.</small>}
    </section>
  )
}

/** Campo de texto que cresce com o conteúdo (sem barra de rolagem interna). */
function TextoAuto({ valor, onChange, rotulo, placeholder }: { valor: string; onChange: (v: string) => void; rotulo: string; placeholder?: string }) {
  const ref = useRef<HTMLTextAreaElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight + 2}px`
  }, [valor])
  return <textarea ref={ref} className="campo receita-corpo" rows={2} value={valor} aria-label={rotulo} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
}

const SELO: Record<TipoReceita, [string, string]> = {
  'controle-especial': ['selo-receita', 'Controle especial'],
  'notificacao-b': ['selo-azul', 'Notificação B (azul)'],
  retencao: ['selo-conferir', 'Retenção de receita'],
}

function SeloSemReceita() {
  return <span className="selo selo-ok" style={{ alignSelf: 'flex-start' }}>Venda sem receita</span>
}

function SeloReceita({ tipo }: { tipo: TipoReceita }) {
  const [classe, rotulo] = SELO[tipo]
  return <span className={`selo ${classe}`} style={{ alignSelf: 'flex-start' }}>{rotulo}</span>
}

/** Medidas não farmacológicas: blocos prontos que entram nas orientações da receita. */
function MedidasNaoFarmacologicas({ categorias, orientacoes, onMudar }: { categorias: Set<string>; orientacoes: string; onMudar: (v: string) => void }) {
  const { sugeridas, outras } = ordenarMedidas(categorias)
  const [aberta, setAberta] = useState<string | null>(null)
  const atual = [...sugeridas, ...outras].find((m) => m.id === aberta)
  const chip = (m: Medida) => (
    <button key={m.id} className="chip" aria-pressed={aberta === m.id} onClick={() => setAberta(aberta === m.id ? null : m.id)}>{m.nome}</button>
  )
  const texto = atual ? textoMedida(atual) : ''
  const ja = !!texto && orientacoes.includes(texto)
  return (
    <section className="cartao nao-imprimir" aria-label="Medidas não farmacológicas">
      <b style={{ fontSize: 15 }}>Medidas não farmacológicas</b>
      {sugeridas.length ? (
        <>
          <small className="texto-2">Sugeridas pelos remédios da receita</small>
          <div className="chips" role="group" aria-label="Medidas sugeridas">{sugeridas.map(chip)}</div>
        </>
      ) : <small className="texto-2">Orientações prontas por problema, para colocar na receita.</small>}
      <details>
        <summary style={{ fontWeight: 600, fontSize: 14, cursor: 'pointer', padding: '6px 0' }}>{sugeridas.length ? 'Ver outras' : 'Escolher o problema'} ({outras.length})</summary>
        <div className="chips" role="group" aria-label="Todas as medidas" style={{ marginTop: 6 }}>{outras.map(chip)}</div>
      </details>
      {atual ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <ul style={{ margin: 0 }}>
            {atual.itens.map((i) => <li key={i}>{i}</li>)}
            {atual.alerta ? <li><b>{atual.alerta}</b></li> : null}
          </ul>
          {atual.nota ? <div className="aviso aviso-verde"><IconeCheck cor="var(--verde)" /><div><b>Para o médico:</b> {atual.nota}</div></div> : null}
          <button className="botao botao-secundario" disabled={ja} onClick={() => onMudar(orientacoes.trim() ? `${orientacoes.trim()}\n\n${texto}` : texto)}>{ja ? '✓ Já está nas orientações' : 'Colocar na receita'}</button>
          {atual.referencias.map((r) => <Fonte key={r} id={r} />)}
        </div>
      ) : null}
    </section>
  )
}

type Cabecalho = { estabelecimento: string; endereco: string; nome: string; crm: string; uf: string; telefone: string; paciente: string; documento: string; idade: string; sexo: string }

/** Receita com retenção (RDC 471/2021; IN 360/2025): antimicrobianos e agonistas de GLP-1, em 2 vias. */
function ReceitaRetencao({ cab, itens }: { cab: Cabecalho; itens: ItemReceita[] }) {
  return (
    <div className="so-impressao">
      {[1, 2].map((via) => (
        <section key={via} className="rce-via" aria-label={`Receita com retenção, ${via}ª via`}>
          <h2 className="rce-titulo">RECEITUÁRIO</h2>
          <div className="rce-caixa">
            <b>IDENTIFICAÇÃO DO EMITENTE</b>
            <div>Nome: {linha(cab.nome)} · CRM: {cab.crm.trim() || 'PARA VALIDAÇÃO (sem CRM)'}/{linha(cab.uf, '__')}</div>
            {cab.estabelecimento.trim() ? <div>Estabelecimento: {cab.estabelecimento.trim()}</div> : null}
            <div>Endereço completo: {linha(cab.endereco, '__________________________________________')}</div>
            <div>Telefone: {linha(cab.telefone, '__________________')}</div>
          </div>
          <div className="rce-caixa">
            <b>PACIENTE</b>
            <div>Nome completo: {linha(cab.paciente)}</div>
            <div>Idade: {linha(cab.idade, '______')} · Sexo: {linha(cab.sexo, '____________')}</div>
          </div>
          <div className="rce-prescricao">
            {itens.map((it, i) => (
              <div key={it.uid} className="rce-item">
                <b>{i + 1}) {it.titulo.trim()}</b>
                {it.corpo.trim() ? <div style={{ whiteSpace: 'pre-wrap' }}>{it.corpo.trim()}</div> : null}
              </div>
            ))}
          </div>
          <div>Data de emissão: ____/____/________ · Validade: {validadeRetencao(itens)}</div>
          <div className="rce-assinatura">Assinatura e carimbo do prescritor: ______________________________________</div>
          <div className="rce-caixa">
            <b>DISPENSAÇÃO (preenchimento da farmácia)</b>
            <div>Data: ____/____/________ · Quantidade aviada: __________ · Lote: ______________</div>
          </div>
          <div className="rce-via-texto">1ª via - Paciente / 2ª via - Retenção pela Farmácia <b>({via}ª via)</b></div>
        </section>
      ))}
    </div>
  )
}

const linha = (v: string, vazio = '______________________________') => v.trim() || vazio

/** Receita de Controle Especial no modelo da Anvisa (RDC 1000/2025): uma página por via. */
function ReceitaControleEspecial({ cab, itens }: { cab: Cabecalho; itens: ItemReceita[] }) {
  return (
    <div className="so-impressao">
      {[1, 2].map((via) => (
        <section key={via} className="rce-via" aria-label={`Receita de Controle Especial, ${via}ª via`}>
          <h2 className="rce-titulo">RECEITA DE CONTROLE ESPECIAL</h2>
          <div className="rce-caixa">
            <b>IDENTIFICAÇÃO DO EMITENTE</b>
            <div>Nome completo: {linha(cab.nome)}</div>
            <div>CRM: {cab.crm.trim() || 'PARA VALIDAÇÃO (sem CRM)'} · UF: {linha(cab.uf, '____')}</div>
            {cab.estabelecimento.trim() ? <div>Estabelecimento: {cab.estabelecimento.trim()}</div> : null}
            {cab.telefone.trim() ? <div>Telefone: {cab.telefone.trim()}</div> : null}
          </div>
          <div className="rce-caixa">
            <b>IDENTIFICAÇÃO DO PACIENTE</b>
            <div>Nome completo: {linha(cab.paciente)}</div>
            <div>CPF ou, se estrangeiro, passaporte nº: {linha(cab.documento)}</div>
          </div>
          <div className="rce-prescricao">
            {itens.map((it, i) => (
              <div key={it.uid} className="rce-item">
                <b>{i + 1}) {it.titulo.trim()}</b>
                {it.corpo.trim() ? <div style={{ whiteSpace: 'pre-wrap' }}>{it.corpo.trim()}</div> : null}
              </div>
            ))}
          </div>
          <div>DATA: ____/____/________</div>
          <div className="rce-assinatura">IDENTIFICAÇÃO E ASSINATURA DO PRESCRITOR: ______________________________________</div>
          <div className="rce-caixa">
            <b>IDENTIFICAÇÃO DO COMPRADOR</b>
            <div>Nome completo: ______________________________________________</div>
            <div>CPF ou, se estrangeiro, passaporte nº: ____________________________</div>
            <div>Endereço completo: __________________________________________</div>
            <div>Cidade: ______________________ UF: ____ Telefone: _______________</div>
          </div>
          <div className="rce-via-texto">1ª via - Retenção pela Farmácia / 2ª via - Paciente <b>({via}ª via)</b></div>
        </section>
      ))}
    </div>
  )
}

const GRUPOS: { chave: Grupo; titulo: string }[] = [
  { chave: 'comum', titulo: 'Receita comum' },
  { chave: 'retencao', titulo: 'Receita com retenção (2 vias)' },
  { chave: 'controle-especial', titulo: 'Receita de Controle Especial (2 vias)' },
  { chave: 'notificacao-b', titulo: 'Notificação de Receita B (azul)' },
]

const ESTILO_RIM: Record<ItemRim['nivel'], string> = { grave: 'aviso-vermelho', atencao: 'aviso-pequi', ok: 'aviso-verde', 'falta-peso': 'aviso-pequi', 'sem-dado': 'aviso-pequi' }

/** O que muda neste remédio para o rim do paciente. */
function AvisoRim({ x }: { x: ItemRim }) {
  if (x.nivel === 'ok' || x.nivel === 'sem-dado') return null // entram no resumo, embaixo
  return (
    <div className={`aviso ${ESTILO_RIM[x.nivel]} nao-imprimir`} role={x.nivel === 'grave' ? 'alert' : undefined}>
      <IconeAlerta cor={x.nivel === 'grave' ? 'var(--vermelho-escuro)' : 'var(--alerta-icone)'} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span><b>Rim{x.conta ? ` (${x.conta})` : ''}:</b> {x.texto}</span>
        {x.nivel !== 'falta-peso' ? x.refs.map((r) => <Fonte key={r} id={r} />) : null}
      </div>
    </div>
  )
}

const nomeCurto = (m: Medicamento) => m.nome.replace(/\s*\(.*$/, '')

/** Creatinina, peso, idade e sexo: abre o ajuste de dose. Só em memória; não vai para o rascunho. */
function PainelRim({ creatinina, peso, idade, sexo, rim, itens, origem, onMudar }: { creatinina: string; peso: string; idade: string; sexo: string; rim: Rim | null; itens: ItemRim[]; origem: string; onMudar: (p: { creatinina?: string; peso?: string; idade?: string; sexo?: string }) => void }) {
  const [aberto, setAberto] = useState(Boolean(origem))
  const grupo = (n: ItemRim['nivel']) => [...new Set(itens.filter((x) => x.nivel === n).map((x) => nomeCurto(x.med)))]
  const mudam = itens.filter((x) => x.nivel === 'grave' || x.nivel === 'atencao').length
  const fmt1 = (v: number) => v.toFixed(v < 100 ? 1 : 0).replace('.', ',')
  const menor = /m[eê]s|mes|dia/i.test(idade) || (num(idade.replace(/[^\d.,]/g, '')) ?? 99) < 18
  return (
    <details className="cartao nao-imprimir" style={{ display: 'block' }} open={aberto} onToggle={(e) => setAberto((e.target as HTMLDetailsElement).open)}>
      <summary style={{ fontWeight: 700 }}>Rim do paciente: ajustar as doses{rim ? ` · ${rim.clcr !== undefined ? `ClCr ${fmt1(rim.clcr)}` : `TFG ${fmt1(rim.tfg)}`}${itens.length ? ` · ${mudam ? `${mudam} para mudar` : 'nada para mudar'}` : ''}` : ''}</summary>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
        <div className="grade-2">
          <label>Creatinina (mg/dL)<input className="campo" style={{ marginTop: 4 }} inputMode="decimal" autoComplete="off" value={creatinina} onChange={(e) => onMudar({ creatinina: e.target.value })} /></label>
          <label>Peso (kg)<input className="campo" style={{ marginTop: 4 }} inputMode="decimal" autoComplete="off" value={peso} onChange={(e) => onMudar({ peso: e.target.value })} /></label>
          <label>Idade (anos)<input className="campo" style={{ marginTop: 4 }} inputMode="numeric" autoComplete="off" aria-label="Idade para a função renal" value={idade} onChange={(e) => onMudar({ idade: e.target.value })} /></label>
          <label>Sexo
            <select className="campo" style={{ marginTop: 4 }} aria-label="Sexo para a função renal" value={sexo} onChange={(e) => onMudar({ sexo: e.target.value })}>
              <option value="">—</option>
              <option value="Feminino">Feminino</option>
              <option value="Masculino">Masculino</option>
            </select>
          </label>
        </div>
        {origem ? <small className="texto-2">Creatinina trazida de "Ler exames" ({origem}).</small> : null}
        {idade.trim() && menor ? <div className="aviso aviso-pequi">Só para adulto. Em criança a conta é outra.</div> : null}
        {rim ? (
          <span style={{ fontSize: 'var(--fs-sm)' }} aria-live="polite">
            {rim.clcr !== undefined ? <>Clearance <b>{fmt1(rim.clcr)} mL/min</b> (Cockcroft-Gault). </> : <>Falta o peso para o clearance, que a maioria das bulas usa. </>}
            TFG <b>{fmt1(rim.tfg)}</b> (CKD-EPI 2021), {categoriaTfg(rim.tfg)}.
          </span>
        ) : null}
        {rim && itens.length ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 'var(--fs-sm)' }}>
            {mudam ? <span><b>Mudar:</b> {[...new Set([...grupo('grave'), ...grupo('atencao')])].join('; ')}. A orientação está em cada remédio, abaixo.</span> : null}
            {grupo('ok').length ? <span><b>Mesma dose:</b> {itens.filter((x, i) => x.nivel === 'ok' && itens.findIndex((y) => y.med.id === x.med.id) === i).map((x) => `${nomeCurto(x.med)}${x.texto !== 'Mesma dose.' ? ` (${x.texto.replace(/^Mesma dose\. /, '').replace(/\.$/, '')})` : ''}`).join('; ')}.</span> : null}
            {grupo('sem-dado').length ? <span className="exames-alerta"><b>Não tenho o ajuste destes, confira a bula:</b> {grupo('sem-dado').join('; ')}.</span> : null}
          </div>
        ) : null}
        <small className="texto-2">O app avisa, mas não muda a receita: reescreva a dose no item. Vale para creatinina estável; na lesão renal aguda, a conta mostra um rim melhor do que ele está. Em pessoa muito magra, obesa ou amputada, o erro também aumenta. Itens escritos à mão não são conferidos.</small>
        <Fonte id="sbn-tfg-2024" />
      </div>
    </details>
  )
}

function CartaoItem({ it, n, total, grupo, rim, avisos, onMudar, onRemover, onMover }: { it: ItemReceita; n: number; total: number; grupo?: string; rim?: ItemRim; avisos: AvisoItem[]; onMudar: (x: ItemReceita) => void; onRemover: () => void; onMover: (d: -1 | 1) => void }) {
  const rot = `Item ${n}${grupo ? ` (${grupo})` : ''}`
  const { modo } = useModo()
  const [abrir, setAbrir] = useState<boolean | null>(null)
  const mostrar = abrir ?? modo === 'didatico'
  const editado = foiEditado(it)
  const nome = it.titulo.split(' ------')[0] || `item ${n}`
  return (
    <article className="cartao item-receita">
      <div className="item-receita-cabeca">
        <span className="item-receita-num" aria-hidden="true">{n})</span>
        <input className="campo receita-titulo" value={it.titulo} placeholder="Remédio e dose ------ quantidade" aria-label={`${rot}: nome, dose e quantidade`} onChange={(e) => onMudar({ ...it, titulo: e.target.value })} />
      </div>
      <TextoAuto valor={it.corpo} rotulo={`${rot}: como usar`} placeholder="Como usar: quantas vezes, por quantos dias…" onChange={(v) => onMudar({ ...it, corpo: v })} />
      {it.med && marcasDe(it.med.id).length ? <small className="texto-2 nao-imprimir">Também conhecido como {marcasDe(it.med.id).join(', ')}</small> : null}
      <AvisosDoItem avisos={avisos} />
      {rim ? <AvisoRim x={rim} /> : null}
      {it.med && it.pictos ? <Pictogramas med={it.med} /> : null}
      {it.med && it.receita ? <div className="nao-imprimir"><SeloReceita tipo={it.receita} /></div> : null}
      {!it.med ? (
        <label className="nao-imprimir" style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', fontSize: 'var(--fs-sm)' }}>
          Tipo de receita
          <select className="campo" style={{ width: 'auto', minHeight: 44 }} aria-label={`${rot}: tipo de receita`} value={it.receita ?? ''} onChange={(e) => onMudar({ ...it, receita: (e.target.value || undefined) as TipoReceita | undefined })}>
            <option value="">Comum</option>
            <option value="controle-especial">Controle especial (2 vias)</option>
            <option value="notificacao-b">Notificação B (azul)</option>
            <option value="retencao">Retenção (antimicrobiano ou GLP-1)</option>
          </select>
        </label>
      ) : null}
      {editado ? (
        <div className="aviso aviso-pequi nao-imprimir" style={{ padding: '8px 12px' }}>
          <IconeAlerta cor="var(--alerta-icone)" />
          <div style={{ fontSize: 'var(--fs-sm)' }}>Texto alterado. {it.pictos ? 'Confira se os pictogramas ainda batem com a nova posologia.' : 'Pictogramas ocultos.'}</div>
        </div>
      ) : null}
      <div className="item-receita-acoes nao-imprimir">
        <button className="botao-link" onClick={() => onMover(-1)} disabled={n === 1} aria-label={`Subir ${nome}`}>↑</button>
        <button className="botao-link" onClick={() => onMover(1)} disabled={n === total} aria-label={`Descer ${nome}`}>↓</button>
        {it.med ? <button className="botao-link" onClick={() => onMudar({ ...it, pictos: !it.pictos })} aria-pressed={it.pictos}>{it.pictos ? 'Ocultar pictogramas' : 'Mostrar pictogramas'}</button> : null}
        {editado ? <button className="botao-link" onClick={() => onMudar(restaurar(it))}>Restaurar texto</button> : null}
        {it.med ? <button className="botao-link" onClick={() => setAbrir(!mostrar)} aria-expanded={mostrar}>{mostrar ? 'Esconder o porquê' : 'Por quê?'}</button> : null}
        <button className="botao-link perigo" onClick={onRemover} aria-label={`Remover ${nome}`}>Remover</button>
      </div>
      {it.med && mostrar ? (
        <div className="porque nao-imprimir">
          <div><b>Classe:</b> {it.med.porque.classe}</div>
          <div><b>Dose usual:</b> {it.med.porque.doseUsual}</div>
          <div><b>Atenção:</b> {it.med.porque.atencao}</div>
          <Fonte id={it.med.referencia} />
          {it.med.semReceita ? <><div><b>Receita:</b> pode ser vendido sem receita.</div>{it.med.semReceita === 'lista' ? <Fonte id="anvisa-in-285-2024" /> : null}</> : null}
          {it.med.receita ? (
            <>
              <div><b>Receita:</b> {ROTULO_RECEITA[it.med.receita]}</div>
              <Fonte id={it.med.receita === 'retencao' ? 'anvisa-in-360-2025' : 'anvisa-portaria-344-listas'} />
            </>
          ) : null}
        </div>
      ) : null}
    </article>
  )
}

const textoEnfermaria = (m: ModeloEnfermaria) => m.itens.map((it, i) => `${i + 1}. ${it.item}`).join('\n')

/** Prescrição: modelos prontos (enfermaria, pós-operatório e ambulatoriais), com texto editável. */
function Enfermaria() {
  const todos = [...modelosEnfermaria, ...modelosAmbulatoriais]
  const [modeloId, setModeloId] = useState(todos[0].id)
  const modelo = todos.find((m) => m.id === modeloId) ?? todos[0]
  const [texto, setTexto] = useState(() => textoEnfermaria(modelo))
  const [copiado, setCopiado] = useState(false)
  const [abrirFontes, setAbrirFontes] = useState(false)
  const editado = texto !== textoEnfermaria(modelo)
  function escolher(id: string) {
    const m = todos.find((x) => x.id === id)
    if (!m) return
    if (editado && !window.confirm('Trocar de modelo apaga as suas edições. Continuar?')) return
    setModeloId(id)
    setTexto(textoEnfermaria(m))
  }
  async function copiar() {
    try { await navigator.clipboard.writeText(texto); setCopiado(true); setTimeout(() => setCopiado(false), 2000) } catch { setCopiado(false) }
  }
  const grupos = [
    { nome: 'Clínica', itens: modelosEnfermaria.filter((m) => !m.id.startsWith('pos-op')) },
    { nome: 'Pós-operatório', itens: modelosEnfermaria.filter((m) => m.id.startsWith('pos-op')) },
    { nome: 'Ambulatorial (VO)', itens: modelosAmbulatoriais },
  ]
  return (
    <div className="duas-colunas">
      <div className="coluna nao-imprimir">
        {grupos.map((g) => (
          <section key={g.nome} className="cartao" style={{ gap: 8 }} aria-label={`Modelos: ${g.nome}`}>
            <span className="secao-titulo">{g.nome}</span>
            <div className="chips" role="group">
              {g.itens.map((m) => (
                <button key={m.id} className="chip" aria-pressed={m.id === modelo.id} onClick={() => escolher(m.id)}>{m.nome}</button>
              ))}
            </div>
          </section>
        ))}
        <div className="aviso aviso-verde"><IconeCheck cor="var(--verde)" /><div><b>Checklist:</b> dieta, hidratação, tratamento da causa, profilaxia de TEV, sintomáticos, monitorização e plano de alta. Ajuste doses ao peso e à função renal.</div></div>
      </div>
      <div className="coluna">
        <div className="nao-imprimir">
          <h2 className="titulo-secao">{modelo.nome}</h2>
          <div className="texto-2" style={{ fontSize: 'var(--fs-sm)' }}>{modelo.titulo}</div>
        </div>
        <h2 className="so-impressao">Prescrição: {modelo.nome}</h2>
        <label className="cartao" style={{ gap: 6 }}>
          <span className="nao-imprimir" style={{ fontWeight: 700, color: 'var(--tinta)' }}>Prescrição (editável)</span>
          <TextoAuto valor={texto} rotulo="Prescrição de enfermaria" onChange={setTexto} />
        </label>
        {editado ? (
          <div className="nao-imprimir" style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <span className="texto-2" style={{ fontSize: 'var(--fs-sm)' }}>Texto alterado.</span>
            <button className="botao-link" onClick={() => setTexto(textoEnfermaria(modelo))}>Restaurar o modelo</button>
          </div>
        ) : null}
        <div className="nao-imprimir" style={{ display: 'flex', gap: 10 }}>
          <button className="botao botao-secundario" style={{ flex: 1 }} onClick={copiar} aria-live="polite">{copiado ? 'Copiado!' : 'Copiar texto'}</button>
          <button className="botao botao-primario" style={{ flex: 1.3 }} onClick={() => window.print()}>Imprimir</button>
        </div>
        <details className="cartao nao-imprimir" style={{ display: 'block' }} open={abrirFontes} onToggle={(e) => setAbrirFontes((e.target as HTMLDetailsElement).open)}>
          <summary style={{ fontWeight: 700 }}>Fonte de cada item</summary>
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: 6 }}>
            {modelo.itens.map((it, i) => (
              <div key={it.item} className="lista-linha" style={{ flexDirection: 'column', gap: 2 }}>
                <span style={{ fontSize: 'var(--fs-sm)' }}><b>{i + 1}.</b> {it.grupo}</span>
                {it.referencia ? <Fonte id={it.referencia} /> : <span className="texto-2" style={{ fontSize: 'var(--fs-xs)' }}>Conduta usual; conferir com o protocolo do serviço.</span>}
              </div>
            ))}
          </div>
        </details>
      </div>
    </div>
  )
}

export function Prescricao() {
  const [aba, setAba] = useState<'amb' | 'enf'>('amb')
  const rascunho = useMemo(() => lerRascunho(medicamentos), [])
  const [itens, setItens] = useState<ItemReceita[]>(() => rascunho?.itens ?? [])
  const [orientacoes, setOrientacoes] = useState(rascunho?.orientacoes ?? '')
  useEffect(() => salvarRascunho(itens, orientacoes), [itens, orientacoes])
  const [busca, setBusca] = useState('')
  const [params, setParams] = useSearchParams()
  const pedido = params.get('remedio')
  useEffect(() => { const m = medicamentos.find((x) => x.id === pedido); if (m) setBusca(m.nome) }, [pedido])
  const kit = kitPorNome(params.get('doenca'))
  const abrirKit = (nome: string | null) => { setBusca(''); setParams(nome ? { doenca: nome } : {}, { replace: true }) }
  // Cabeçalho e dados do paciente ficam só na memória desta tela (não vão para o rascunho nem para a nuvem).
  const [trazido] = useState(pegarRim)
  const [cab, setCab] = useState<Cabecalho>({ estabelecimento: '', endereco: '', nome: '', crm: '', uf: '', telefone: '', paciente: '', documento: '', idade: trazido?.idade ?? '', sexo: trazido?.sexo === 'F' ? 'Feminino' : trazido?.sexo === 'M' ? 'Masculino' : '' })
  const [creatinina, setCreatinina] = useState(trazido?.creatinina ?? '')
  const [peso, setPeso] = useState('')
  const [alergias, setAlergias] = useState<Set<string>>(new Set())
  const [figado, setFigado] = useState<Classe | null>(null)
  const [copiado, setCopiado] = useState<'' | 'receita' | 'prontuario'>('')

  const meds = useMemo(() => medsDaReceita(itens), [itens])
  const alertas = useMemo(() => verificarPrescricao(meds), [meds])
  const interacoes = useMemo(() => interacoesDaReceita(meds), [meds])
  const itensFigado = useMemo(() => (figado ? meds.map((m) => ajusteFigado(m, figado)) : []), [figado, meds])
  const avisosDe = (m: Medicamento | null): AvisoItem[] => {
    if (!m) return []
    const f = figado ? ajusteFigado(m, figado) : null
    return [
      ...avisosAlergia(m, alergias).map((a) => ({ ...a, rotulo: 'Alergia' })),
      ...(f && (f.nivel === 'grave' || f.nivel === 'atencao') ? [{ nivel: f.nivel, rotulo: `Fígado (Child-Pugh ${figado})`, texto: f.texto, refs: f.refs }] : []),
    ]
  }
  const rim = useMemo(() => {
    if (/m[eê]s|dia/i.test(cab.idade)) return null // bebê: a conta não vale
    return calcularRim({ creatinina: num(creatinina), peso: num(peso), idade: num(cab.idade.replace(/[^\d.,]/g, '')), sexo: cab.sexo === 'Feminino' ? 'F' : cab.sexo === 'Masculino' ? 'M' : undefined })
  }, [creatinina, peso, cab.idade, cab.sexo])
  const itensRim = useMemo(() => (rim ? meds.map((m) => ajusteRim(m, rim)) : []), [rim, meds])
  const gravesNosItens = meds.reduce((s, m, i) => s + avisosDe(m).filter((a) => a.nivel === 'grave').length + (itensRim[i]?.nivel === 'grave' ? 1 : 0), 0)
  const graves = gravesNosItens + interacoes.filter((x) => x.nivel === 'grave').length + alertas.filter((a) => a.nivel === 'grave').length
  const adicionar = (m: Medicamento) => setItens((v) => [...v, itemDoCatalogo(m)])
  const mudar = (x: ItemReceita) => setItens((v) => v.map((y) => (y.uid === x.uid ? x : y)))
  const texto = textoReceita(itens, orientacoes)
  const sugestoes = useMemo(() => buscarRemedios(busca), [busca])
  const kits = useMemo(() => buscarKits(busca), [busca])
  const naReceita = useMemo(() => new Set(meds.map((m) => m.id)), [meds])
  const categoriasDaReceita = useMemo(() => new Set(meds.flatMap((m) => [m.categoria, ...(m.outras ?? [])])), [meds])
  const separados = useMemo(() => separarPorReceita(itens), [itens])
  const temEspeciais = itens.some((it) => grupoDe(it) !== 'comum')

  async function copiar(qual: 'receita' | 'prontuario') {
    try {
      await navigator.clipboard.writeText(qual === 'receita' ? texto : textoProntuario(itens, orientacoes))
      setCopiado(qual)
      setTimeout(() => setCopiado(''), 2000)
    } catch {
      setCopiado('')
    }
  }

  return (
    <>
      <div className="topo">
        <Link to="/" className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
        <h1>Prescrição</h1>
      </div>
      <main className="conteudo">
        <div className="abas leitura-centro" role="tablist" aria-label="Tipo de prescrição">
          <button role="tab" aria-selected={aba === 'amb'} onClick={() => setAba('amb')}>Ambulatorial</button>
          <button role="tab" aria-selected={aba === 'enf'} onClick={() => setAba('enf')}>Enfermaria</button>
        </div>

        {aba === 'amb' ? (
          <>
            {separados.comum.length || (!separados.controleEspecial.length && !separados.retencao.length) ? (
              <div className="so-impressao">
                <h2 style={{ fontFamily: 'var(--display)' }}>RECEITUÁRIO</h2>
                <p>Estabelecimento: {cab.estabelecimento || '—'}<br />Profissional: {cab.nome || '—'} · CRM: {cab.crm || 'PARA VALIDAÇÃO (sem CRM)'}{cab.uf ? `/${cab.uf}` : ''}{cab.paciente.trim() ? <><br />Paciente: {cab.paciente.trim()}</> : null}</p>
              </div>
            ) : null}

            <div className="duas-colunas">
            <div className="coluna nao-imprimir">
            <details className="cartao nao-imprimir" style={{ display: 'block' }}>
              <summary style={{ fontWeight: 700 }}>Cabeçalho da receita</summary>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
              <label>Estabelecimento<input className="campo" style={{ marginTop: 4 }} value={cab.estabelecimento} onChange={(e) => setCab({ ...cab, estabelecimento: e.target.value })} /></label>
              <label>Endereço completo do serviço<input className="campo" style={{ marginTop: 4 }} value={cab.endereco} onChange={(e) => setCab({ ...cab, endereco: e.target.value })} /></label>
              <label>Nome do profissional<input className="campo" style={{ marginTop: 4 }} value={cab.nome} onChange={(e) => setCab({ ...cab, nome: e.target.value })} /></label>
              <div style={{ display: 'flex', gap: 10 }}>
                <label style={{ flex: 2 }}>CRM<input className="campo" style={{ marginTop: 4 }} inputMode="numeric" value={cab.crm} onChange={(e) => setCab({ ...cab, crm: e.target.value })} /></label>
                <label style={{ flex: 1 }}>UF<input className="campo" style={{ marginTop: 4 }} maxLength={2} autoCapitalize="characters" value={cab.uf} onChange={(e) => setCab({ ...cab, uf: e.target.value.toUpperCase() })} /></label>
              </div>
              <label>Telefone (opcional)<input className="campo" style={{ marginTop: 4 }} inputMode="tel" value={cab.telefone} onChange={(e) => setCab({ ...cab, telefone: e.target.value })} /></label>
              <small className="texto-2">Sem CRM, a receita sai marcada "para validação" (uso de internos).</small>
              <span className="secao-titulo" style={{ marginTop: 4 }}>Paciente</span>
              <label>Nome completo<input className="campo" style={{ marginTop: 4 }} autoComplete="off" value={cab.paciente} onChange={(e) => setCab({ ...cab, paciente: e.target.value })} /></label>
              <div style={{ display: 'flex', gap: 10 }}>
                <label style={{ flex: 1 }}>Idade<input className="campo" style={{ marginTop: 4 }} autoComplete="off" value={cab.idade} onChange={(e) => setCab({ ...cab, idade: e.target.value })} /></label>
                <label style={{ flex: 1.4 }}>Sexo
                  <select className="campo" style={{ marginTop: 4 }} aria-label="Sexo" value={cab.sexo} onChange={(e) => setCab({ ...cab, sexo: e.target.value })}>
                    <option value="">—</option>
                    <option value="Feminino">Feminino</option>
                    <option value="Masculino">Masculino</option>
                  </select>
                </label>
              </div>
              <small className="texto-2">Idade e sexo são exigidos na receita de antimicrobiano e de agonista de GLP-1.</small>
              <label>CPF ou passaporte (só na receita de controle especial)<input className="campo" style={{ marginTop: 4 }} autoComplete="off" value={cab.documento} onChange={(e) => setCab({ ...cab, documento: e.target.value })} /></label>
              <small className="texto-2">Os dados do paciente ficam só nesta tela: não são salvos no aparelho nem enviados. Somem ao fechar a página.</small>
              </div>
            </details>

            <label className="busca nao-imprimir">
              <IconeBusca cor="var(--texto-3)" />
              <input type="search" placeholder="Doença, CID, remédio ou marca…" aria-label="Adicionar medicamento" value={busca} onChange={(e) => setBusca(e.target.value)} />
            </label>
            {kits.length ? (
              <div className="cartao nao-imprimir" style={{ padding: '10px 16px 4px', gap: 0 }}>
                <span className="rotulo">Receita por doença</span>
                {kits.map((k) => (
                  <button key={k.nome} className="lista-linha botao-link" style={{ width: '100%', color: 'var(--tinta)' }} onClick={() => abrirKit(k.nome)}>
                    <span style={{ flex: 1 }}>{k.nome} <span className="texto-2" style={{ fontWeight: 500 }}>· {k.meds.length} {k.meds.length === 1 ? 'opção' : 'opções'}{k.cids.length ? ` · ${k.cids[0]}` : ''}</span></span>
                    <span aria-hidden="true" style={{ color: 'var(--verde)' }}>→</span>
                  </button>
                ))}
              </div>
            ) : null}
            {sugestoes.length ? (
              <div className="cartao nao-imprimir" style={{ padding: '10px 16px 4px', gap: 0 }}>
                <span className="rotulo">Remédios</span>
                {sugestoes.map((m) => (
                  <button key={m.id} className="lista-linha botao-link" style={{ width: '100%', color: 'var(--tinta)' }} onClick={() => { adicionar(m); setBusca('') }}>
                    <span>+ {m.nome} <span className="texto-2" style={{ fontWeight: 500 }}>· {m.categoria}{marcasDe(m.id).length ? ` · ${marcasDe(m.id).join(', ')}` : ''}</span></span>
                  </button>
                ))}
              </div>
            ) : null}

            {busca.trim().length > 1 && !sugestoes.length && !kits.length ? <div className="aviso aviso-pequi nao-imprimir">Nada encontrado para “{busca.trim()}”. Tente o nome do remédio, a marca, a doença ou o CID-10.</div> : null}

            {kit && !busca.trim() ? (
              <ReceitaPorDoenca
                kit={kit} naReceita={meds.map((m) => m.id)} orientacoes={orientacoes} onOrientacoes={setOrientacoes}
                onAdicionar={adicionar} onRemover={(id) => setItens((v) => v.filter((x) => x.med?.id !== id))} onFechar={() => abrirKit(null)}
              />
            ) : null}

            <Catalogo naReceita={naReceita} onAdicionar={adicionar} />
            </div>

            <div className="coluna">
            <div className="nao-imprimir" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <h2 className="titulo-secao">Receita</h2>
              <span className="texto-2" style={{ fontSize: 'var(--fs-sm)' }}>{itens.length} {itens.length === 1 ? 'item' : 'itens'}</span>
            </div>
            {graves ? (
              <button type="button" className="aviso aviso-vermelho aviso-botao nao-imprimir" onClick={() => document.getElementById('verificador')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}>
                <IconeAlerta cor="var(--vermelho-escuro)" />
                <span><b>{graves} {graves === 1 ? 'alerta grave' : 'alertas graves'} nesta receita.</b> {gravesNosItens ? 'Veja nos remédios e no verificador.' : 'Ver no verificador, no fim da receita.'}</span>
              </button>
            ) : null}
            {itens.length === 0 ? (
              <div className="cartao nao-imprimir" style={{ alignItems: 'center', textAlign: 'center', padding: 'var(--e-8) var(--e-5)' }}>
                <IconeReceita cor="var(--verde)" tamanho={32} />
                <b>Nenhum remédio na receita</b>
                <span className="texto-2" style={{ fontSize: 'var(--fs-sm)' }}>Toque nos remédios do catálogo ou da busca: cada um entra aqui com o texto pronto, e você pode reescrever a dose, a quantidade e o modo de usar. Também dá para escrever um item do zero.</span>
              </div>
            ) : null}

            <PainelAlergias marcadas={alergias} onMudar={setAlergias} />
            <PainelRim
              creatinina={creatinina} peso={peso} idade={cab.idade} sexo={cab.sexo} rim={rim} itens={itensRim} origem={trazido?.dataExame ?? ''}
              onMudar={(p) => {
                if (p.creatinina !== undefined) setCreatinina(p.creatinina)
                if (p.peso !== undefined) setPeso(p.peso)
                if (p.idade !== undefined || p.sexo !== undefined) setCab((c) => ({ ...c, ...(p.idade !== undefined ? { idade: p.idade } : {}), ...(p.sexo !== undefined ? { sexo: p.sexo } : {}) }))
              }}
            />
            <PainelFigado classe={figado} itens={itensFigado} onMudar={setFigado} />

            {GRUPOS.map((g) => {
              const lista = itens.filter((x) => grupoDe(x) === g.chave)
              if (!lista.length) return null
              return (
                <div key={g.chave} className={g.chave === 'comum' ? 'grupo-receita' : 'grupo-receita nao-imprimir'}>
                  {temEspeciais ? <h3 className="secao-titulo nao-imprimir" style={{ margin: '4px 0 0' }}>{g.titulo}</h3> : null}
                  {g.chave === 'retencao' ? (
                    <div className="aviso aviso-pequi">
                      <IconeAlerta cor="var(--alerta-icone)" />
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        <span>Antimicrobianos e agonistas de GLP-1 saem numa receita separada, em <b>2 vias</b>: a farmácia retém a 2ª via. Validade: {validadeRetencao(lista)}. Preencha no cabeçalho o nome completo, a idade e o sexo do paciente e o endereço do serviço.</span>
                        <Fonte id="anvisa-in-360-2025" />
                      </div>
                    </div>
                  ) : null}
                  {g.chave === 'controle-especial' ? (
                    <div className="aviso aviso-pequi">
                      <IconeAlerta cor="var(--alerta-icone)" />
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        <span>Estes itens saem numa <b>Receita de Controle Especial</b> separada, em 2 vias (1ª via retida pela farmácia, 2ª via com o paciente). Preencha no cabeçalho o nome completo e o CPF (ou passaporte) do paciente, obrigatórios desde a RDC 1000/2025.</span>
                        <Fonte id="anvisa-rdc-1000-2025" />
                      </div>
                    </div>
                  ) : null}
                  {g.chave === 'notificacao-b' ? (
                    <div className="aviso aviso-vermelho" role="note">
                      <IconeAlerta cor="var(--vermelho-escuro)" />
                      <div>Estes itens exigem <b>Notificação de Receita B (azul)</b>, um talonário numerado fornecido pela Vigilância Sanitária. O app não emite a notificação: eles <b>não saem na impressão</b>. Transcreva para o talonário.</div>
                    </div>
                  ) : null}
                  {lista.map((it, i) => (
                    <CartaoItem key={it.uid} it={it} n={i + 1} total={lista.length} grupo={temEspeciais ? g.titulo : undefined} rim={it.med && rim ? ajusteRim(it.med, rim) : undefined} avisos={avisosDe(it.med)} onMudar={mudar} onMover={(d) => setItens((v) => moverNoGrupo(v, it.uid, d))} onRemover={() => setItens((v) => v.filter((y) => y.uid !== it.uid))} />
                  ))}
                </div>
              )
            })}

            <div className="nao-imprimir" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button className="botao botao-secundario" style={{ flex: 1 }} onClick={() => setItens((v) => [...v, itemLivre()])}>+ Escrever item</button>
              {itens.length ? <button className="botao botao-discreto" onClick={() => { if (window.confirm('Apagar todos os itens e orientações da receita?')) { setItens([]); setOrientacoes(''); setCreatinina(''); setPeso(''); setAlergias(new Set()); setFigado(null) } }}>Limpar receita</button> : null}
            </div>

            <MedidasNaoFarmacologicas categorias={categoriasDaReceita} orientacoes={orientacoes} onMudar={setOrientacoes} />

            <label className="cartao orientacoes-receita" style={{ gap: 6 }}>
              <span className="nao-imprimir">Orientações gerais (opcional)</span>
              <span className="so-impressao">Orientações</span>
              <TextoAuto valor={orientacoes} rotulo="Orientações gerais" placeholder="Ex.: retorno em 30 dias com exames; procurar a UPA se…" onChange={setOrientacoes} />
            </label>

            {itens.length ? (
              <div id="verificador" className="nao-imprimir" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {interacoes.map((x) => (
                  <div key={x.nome} className={`aviso ${x.nivel === 'grave' ? 'aviso-vermelho' : 'aviso-pequi'}`} role={x.nivel === 'grave' ? 'alert' : undefined}>
                    <IconeAlerta cor={x.nivel === 'grave' ? 'var(--vermelho-escuro)' : 'var(--alerta)'} />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                      <span><b>Interação: {x.itens[0]} + {x.itens[1]}.</b> {x.texto[0].toUpperCase() + x.texto.slice(1)}</span>
                      {x.refs.map((r) => <Fonte key={r} id={r} />)}
                    </div>
                  </div>
                ))}
                {alertas.length === 0 && !interacoes.length ? (
                  <div className="aviso aviso-verde"><IconeCheck cor="var(--verde)" /><div><b>Verificador:</b> nenhum alerta.</div></div>
                ) : (
                  alertas.map((a) => (
                    <div key={a.texto} className={`aviso ${a.nivel === 'grave' ? 'aviso-vermelho' : 'aviso-verde'}`} role={a.nivel === 'grave' ? 'alert' : undefined}>
                      <IconeAlerta cor={a.nivel === 'grave' ? 'var(--vermelho-escuro)' : 'var(--verde)'} />
                      <div><b>Verificador:</b> {a.texto}</div>
                    </div>
                  ))
                )}
              </div>
            ) : null}

            <div className="nao-imprimir" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button className="botao botao-secundario" style={{ flex: '1 1 150px' }} onClick={() => copiar('receita')} disabled={!texto} aria-live="polite">{copiado === 'receita' ? 'Copiado!' : 'Copiar receita'}</button>
              <button className="botao botao-secundario" style={{ flex: '1 1 150px' }} onClick={() => copiar('prontuario')} disabled={!texto} aria-live="polite">{copiado === 'prontuario' ? 'Copiado!' : 'Copiar p/ prontuário'}</button>
              <button className="botao botao-primario" style={{ flex: 1.3 }} onClick={() => window.print()} disabled={!texto}>Imprimir ilustrada</button>
            </div>
            </div>
            </div>
            {separados.retencao.length ? <ReceitaRetencao cab={cab} itens={separados.retencao} /> : null}
            {separados.controleEspecial.length ? <ReceitaControleEspecial cab={cab} itens={separados.controleEspecial} /> : null}
          </>
        ) : (
          <Enfermaria />
        )}
      </main>
    </>
  )
}
