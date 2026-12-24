import { B1Card, B1Examples, B1Heading, B1Section, B1Table } from "./b1-lesson-layout";

const connectors = [
  ["Así que", "Introduce una consecuencia."], ["Por eso", "Expresa el resultado de algo."], ["Por esta razón", "Explica el motivo de una consecuencia."],
  ["Entonces", "Introduce un resultado o una conclusión."], ["Por lo tanto", "Expresa una consecuencia lógica (formal)."], ["Por consiguiente", "Similar a «por lo tanto» (formal)."],
  ["De modo que", "Introduce una consecuencia."], ["De manera que", "Similar a «de modo que»."], ["De ahí que", "Introduce una consecuencia y exige subjuntivo."],
];
export default function GrammarLesson61() {
  return <main className="mx-auto w-full max-w-6xl space-y-8 text-foreground sm:space-y-12">
    <B1Heading level="B1.4" lesson={61} title="Conectores consecutivos" subtitle="Aprende a expresar la consecuencia o el resultado de una acción o situación anterior con conectores consecutivos." />
    <B1Section number="1" title="Los conectores más importantes"><B1Card><p className="mb-5 text-sm leading-7 text-muted-foreground">Los conectores consecutivos se utilizan para expresar la consecuencia o el resultado de una acción o situación anterior. En inglés equivalen a: so, therefore, consequently, as a result.</p><B1Table headers={["Conector", "Uso / significado"]} rows={connectors} /></B1Card></B1Section>
    <B1Section number="2" title="¿Cómo se utilizan?"><div className="space-y-5">
      <B1Card><h3 className="mb-3 font-bold">A. Así que, por eso y entonces</h3><p className="mb-4 text-sm leading-7 text-muted-foreground">Normalmente van seguidos del indicativo.</p><B1Examples items={["Estoy cansado, así que voy a dormir.","No tenía dinero, por eso no salí.","Llegué tarde, entonces perdí el autobús."]} /></B1Card>
      <B1Card><h3 className="mb-3 font-bold">B. Por lo tanto y por consiguiente</h3><p className="mb-4 text-sm leading-7 text-muted-foreground">Son más formales y se utilizan especialmente en contextos escritos o situaciones formales.</p><B1Examples items={["No estudié lo suficiente; por lo tanto, suspendí el examen.","El precio ha aumentado; por consiguiente, tenemos que reducir los gastos."]} /></B1Card>
      <B1Card><h3 className="mb-3 font-bold">C. De modo que y de manera que</h3><p className="mb-4 text-sm leading-7 text-muted-foreground">Se utilizan para introducir el resultado de una situación.</p><B1Examples items={["Hacía mucho frío, de modo que nos quedamos en casa.","No había transporte público, de manera que tuvimos que caminar."]} /></B1Card>
      <B1Card><h3 className="mb-3 font-bold">D. De ahí que + subjuntivo</h3><p className="mb-4 rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4 text-sm leading-7"><strong>Excepción importante:</strong> Este conector siempre va seguido del subjuntivo.</p><B1Examples items={["No tenía experiencia, de ahí que no consiguiera el trabajo.","Estaba muy cansado, de ahí que decidiera quedarse en casa."]} /></B1Card>
    </div></B1Section>
    <B1Section number="3" title="Indicativo o subjuntivo"><B1Card><B1Table headers={["Conector", "Modo verbal"]} rows={[["Así que","Indicativo"],["Por eso","Indicativo"],["Por esta razón","Indicativo"],["Entonces","Indicativo"],["Por lo tanto","Indicativo"],["Por consiguiente","Indicativo"],["De modo que","Normalmente indicativo"],["De manera que","Normalmente indicativo"],["De ahí que","Subjuntivo"]]} /></B1Card></B1Section>
  </main>;
}
