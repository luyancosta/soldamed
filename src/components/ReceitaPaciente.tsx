import { useState } from 'react'
import { ALERGIAS } from '../lib/interacoes'
import { CHILD, childPugh, NOME_CLASSE, type Classe, type ItemFigado } from '../lib/figado'
import { Fonte } from './Fonte'
import { IconeAlerta } from './Icones'

export type AvisoItem = { nivel: 'grave' | 'atencao'; rotulo: string; texto: string; refs: string[] }

/** Aviso de alergia ou de fígado dentro do item da receita. */
export function AvisosDoItem({ avisos }: { avisos: AvisoItem[] }) {
  return avisos.map((a) => (
    <div key={a.rotulo + a.texto} className={`aviso ${a.nivel === 'grave' ? 'aviso-vermelho' : 'aviso-pequi'} nao-imprimir`} role={a.nivel === 'grave' ? 'alert' : undefined}>
      <IconeAlerta cor={a.nivel === 'grave' ? 'var(--vermelho-escuro)' : 'var(--alerta)'} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span><b>{a.rotulo}:</b> {a.texto}</span>
        {a.refs.map((r) => <Fonte key={r} id={r} />)}
      </div>
    </div>
  ))
}

export function PainelAlergias({ marcadas, onMudar }: { marcadas: Set<string>; onMudar: (s: Set<string>) => void }) {
  const alternar = (id: string) => { const n = new Set(marcadas); if (n.has(id)) n.delete(id); else n.add(id); onMudar(n) }
  const nomes = ALERGIAS.filter((a) => marcadas.has(a.id)).map((a) => a.nome)
  return (
    <details className="cartao nao-imprimir" style={{ display: 'block' }}>
      <summary style={{ fontWeight: 700 }}>Alergias do paciente{nomes.length ? ` · ${nomes.join(', ')}` : ''}</summary>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
        <div className="chips" role="group" aria-label="Alergias do paciente">
          {ALERGIAS.map((a) => <button key={a.id} type="button" className="chip" aria-pressed={marcadas.has(a.id)} onClick={() => alternar(a.id)}>{a.nome}</button>)}
        </div>
        <small className="texto-2">O aviso aparece em cada remédio da receita. Alergia que não está aqui precisa ser conferida por você.</small>
      </div>
    </details>
  )
}

const curto = (n: string) => n.replace(/\s*\(.*$/, '')

/** Child-Pugh direto ou pela conta; abre o ajuste de dose. Fica só em memória. */
export function PainelFigado({ classe, itens, onMudar }: { classe: Classe | null; itens: ItemFigado[]; onMudar: (c: Classe | null) => void }) {
  const [resp, setResp] = useState<(number | null)[]>(CHILD.map(() => null))
  const conta = childPugh(resp)
  const responder = (i: number, v: number) => {
    const n = resp.map((x, j) => (j === i ? (x === v ? null : v) : x))
    setResp(n)
    const r = childPugh(n)
    if (r) onMudar(r.classe)
  }
  const nomes = (n: ItemFigado['nivel']) => [...new Set(itens.filter((x) => x.nivel === n).map((x) => curto(x.med.nome)))]
  const mudam = new Set([...nomes('grave'), ...nomes('atencao')])
  return (
    <details className="cartao nao-imprimir" style={{ display: 'block' }}>
      <summary style={{ fontWeight: 700 }}>Fígado do paciente: ajustar as doses{classe ? ` · Child-Pugh ${classe}${itens.length ? ` · ${mudam.size ? `${mudam.size} para mudar` : 'nada para mudar'}` : ''}` : ''}</summary>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
        <div className="chips" role="group" aria-label="Classe de Child-Pugh">
          {(['A', 'B', 'C'] as Classe[]).map((c) => <button key={c} type="button" className="chip" aria-pressed={classe === c} onClick={() => onMudar(classe === c ? null : c)}>Child-Pugh {c} ({NOME_CLASSE[c]})</button>)}
        </div>
        <details>
          <summary style={{ fontWeight: 600, fontSize: 'var(--fs-sm)', cursor: 'pointer', padding: '6px 0' }}>Não sei a classe: calcular{conta ? ` · ${conta.pontos} pontos, classe ${conta.classe}` : ''}</summary>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 6 }}>
            {CHILD.map((x, i) => (
              <div key={x.id} role="group" aria-label={x.nome} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span style={{ fontSize: 'var(--fs-sm)', fontWeight: 600 }}>{x.nome}</span>
                <div className="chips">{x.opcoes.map((o, v) => <button key={o} type="button" className="chip" aria-pressed={resp[i] === v} onClick={() => responder(i, v)}>{o}</button>)}</div>
              </div>
            ))}
            <Fonte id="abcd-child-pugh-2017" />
          </div>
        </details>
        {classe && itens.length ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 'var(--fs-sm)' }} aria-live="polite">
            {mudam.size ? <span><b>Mudar:</b> {[...mudam].join('; ')}. A orientação está em cada remédio, abaixo.</span> : null}
            {nomes('ok').length ? <span><b>Mesma dose:</b> {nomes('ok').join('; ')}.</span> : null}
            {nomes('sem-dado').length ? <span className="exames-alerta"><b>Não tenho o ajuste destes, confira a bula:</b> {nomes('sem-dado').join('; ')}.</span> : null}
          </div>
        ) : null}
        <small className="texto-2">As bulas falam em insuficiência hepática leve, moderada e grave; aqui usamos Child-Pugh A, B e C. O app avisa, mas não muda a receita.</small>
      </div>
    </details>
  )
}
