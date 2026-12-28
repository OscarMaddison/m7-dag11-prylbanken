// Dag 11 · Samma idé som Textfalt, fast för en <select>.
// UPPGIFT: flytta select-delen från NyPrylFormular hit. Första <option value=""> visar tomtVal, sedan en option per alternativ.
import type { ChangeEvent } from "react";

type RullistaProps = {
  namn: string;
  etikett: string;
  varde: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  alternativ: string[];
  tomtVal: string;
  fel?: string;
};

export default function Rullista({ namn, etikett, varde, onChange, alternativ, tomtVal, fel }: RullistaProps) {
  const felId = `fel-${namn}`
  return <>
    {etikett};
    <label>
      <select
        name={namn}
        value={varde}
        onChange={onChange}
        aria-invalid={fel ? true : undefined}
        aria-describedby={fel ? felId : undefined}
      >
        <option value="">{tomtVal}</option>
          {alternativ.map((alt: string) => (
            <option key={alt} value={alt}>
              {alt}
            </option>
          ))}
      </select>;
    </label>
    {fel && <p id={felId} className="formular__fel">{fel}</p>}
  </>
}
