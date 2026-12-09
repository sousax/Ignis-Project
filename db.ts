// Grava no Supabase pela API REST com a service role, então só pode rodar no servidor.
// Repetir a chave não duplica: 'merge' atualiza a linha, 'ignore' deixa como está.
export async function gravar(tabela: string, linha: object, chave: string, repetido: 'merge' | 'ignore') {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY!
  const r = await fetch(`${process.env.SUPABASE_URL}/rest/v1/${tabela}?on_conflict=${chave}`, {
    method: 'POST',
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      Prefer: `resolution=${repetido}-duplicates,return=minimal`,
    },
    body: JSON.stringify(linha),
    cache: 'no-store',
  })
  if (!r.ok) throw new Error(`${tabela}: ${r.status} ${await r.text()}`)
}

// Normaliza para o mesmo e-mail não virar duas linhas; devolve null se não parecer e-mail.
export function email(v: FormDataEntryValue | null) {
  const e = String(v ?? '').trim().toLowerCase()
  return e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) ? e : null
}
