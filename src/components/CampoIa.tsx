import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LIMITE_PERGUNTA } from '../lib/ia'
import { detectarIdentificadores } from '../lib/privacidade'
import { IconeAlerta } from './Icones'

const EXEMPLOS = ['Dose de amoxicilina na otite da criança?', 'Quando internar por pneumonia?', 'O que fazer na hipercalemia?']

/** Pergunta à IA na página inicial. A pergunta segue pela memória da tela, não pelo endereço. */
export function CampoIa() {
  const [texto, setTexto] = useState('')
  const ir = useNavigate()
  const achados = detectarIdentificadores(texto)
  const pronta = texto.trim().length >= 3 && !achados.length
  const perguntar = (q: string) => ir('/perguntar', { state: { pergunta: q.trim(), enviar: true } })
  return (
    <form className="campo-ia" aria-label="Pergunte à IA" onSubmit={(e) => { e.preventDefault(); if (pronta) perguntar(texto) }}>
      <label htmlFor="campo-ia-inicio">Pergunte à IA</label>
      <div className="campo-ia-linha">
        <textarea
          id="campo-ia-inicio" rows={1} maxLength={LIMITE_PERGUNTA} value={texto} placeholder="Escreva sua dúvida…"
          onChange={(e) => { setTexto(e.target.value); e.target.style.height = 'auto'; e.target.style.height = `${e.target.scrollHeight}px` }}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (pronta) perguntar(texto) } }}
        />
        <button type="submit" className="botao botao-primario" disabled={!pronta}>Perguntar</button>
      </div>
      {achados.length ? (
        <div className="aviso aviso-vermelho" role="alert"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Parece haver dado que identifica alguém ({achados.map((a) => a.tipo).join(', ')}). Apague para perguntar.</div></div>
      ) : texto ? null : (
        <div className="campo-ia-exemplos">{EXEMPLOS.map((x) => <button key={x} type="button" onClick={() => setTexto(x)}>{x}</button>)}</div>
      )}
      <small>Responde com o conteúdo do app e mostra as fontes. Não escreva dados de paciente.</small>
    </form>
  )
}
