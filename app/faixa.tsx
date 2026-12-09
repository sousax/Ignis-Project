// Faixa que corre: o conteúdo vai duas vezes para o loop fechar em -50%.
export const Faixa = ({ itens, className = '' }: { itens: string[]; className?: string }) => (
  <div className={`faixa ${className}`}>
    {[0, 1].map(n => (
      <div key={n} aria-hidden={n === 1 || undefined}>
        {[...itens, ...itens].map((t, i) => <span key={i}>{t}<i>{className ? '✶' : '●'}</i></span>)}
      </div>
    ))}
  </div>
)
