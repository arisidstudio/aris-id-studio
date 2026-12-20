/* Champs de formulaire partagés (ARIS clair / LDJ sombre) */
export function Champ({ label, name, type = 'text', placeholder, required, sombre, as, rows = 5, ...rest }) {
  const base = sombre
    ? 'bg-ldj-surface border-ldj-surface focus:border-ldj-rouge text-ldj-creme placeholder:text-ldj-gris/70'
    : 'bg-white border-aris-perle focus:border-aris-violet placeholder:text-aris-gris/60';
  const cls = `w-full rounded-[14px] border px-4 py-3.5 text-base outline-none transition-colors ${base}`;
  return (
    <label className="flex flex-col gap-2">
      <span className={`text-sm ${sombre ? 'text-ldj-creme/80' : 'text-aris-encre/80'}`}>{label}{required && '*'}</span>
      {as === 'textarea'
        ? <textarea name={name} placeholder={placeholder} required={required} rows={rows} className={cls} {...rest} />
        : <input name={name} type={type} placeholder={placeholder} required={required} className={cls} {...rest} />}
    </label>
  );
}

export function Choix({ legend, name, options, required, sombre, value, onChange }) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className={`text-sm mb-2 ${sombre ? 'text-ldj-creme/80' : 'text-aris-encre/80'}`}>{legend}{required && '*'}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const actif = value === o;
          const cls = sombre
            ? (actif ? 'bg-ldj-rouge border-ldj-rouge text-ldj-creme' : 'border-ldj-surface bg-ldj-surface hover:border-ldj-gris')
            : (actif ? 'bg-aris-encre border-aris-encre text-white' : 'border-aris-perle hover:border-aris-encre');
          return (
            <label key={o} className={`cursor-pointer px-4 py-2.5 rounded-full border text-[15px] transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 ${cls}`}>
              <input type="radio" name={name} value={o} checked={actif} onChange={() => onChange(o)} required={required} className="sr-only" />
              {o}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/* Envoie la demande par e-mail (le site n'a pas de serveur) */
export function envoyerParMail(sujet, lignes) {
  const corps = lignes.filter(([, v]) => v).map(([k, v]) => `${k} : ${v}`).join('\n');
  window.location.href = `mailto:helloarisidstudio@gmail.com?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`;
}
