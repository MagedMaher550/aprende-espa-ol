import { B1Card, B1Heading, B1Section } from "./b1-lesson-layout";

const porUses = [
  { title: "Causa o motivo", intro: "Utilizamos POR para explicar la causa o la razón por la que sucede algo. Responde a la pregunta: ¿Por qué?", examples: ["No fui a trabajar por estar enfermo.", "Cancelaron el partido por la lluvia.", "Lo hice por ti.", "Muchas personas emigran por motivos económicos.", "Perdió su trabajo por llegar tarde muchas veces."] },
  { title: "Medio o método", intro: "Utilizamos POR para indicar el medio o el método que utilizamos para hacer algo, comunicarnos o conseguir información.", examples: ["Te enviaré el documento por correo electrónico.", "Hablamos por teléfono todos los días.", "Me enteré de la noticia por Internet.", "Compré los billetes por una página web.", "Nos comunicamos por WhatsApp."] },
  { title: "Movimiento a través de un lugar", intro: "Utilizamos POR para expresar movimiento a través de un lugar, alrededor de él o a lo largo de una zona.", examples: ["Me gusta pasear por el centro de la ciudad.", "Ayer caminamos por el parque.", "Durante nuestras vacaciones viajamos por toda España.", "Pasamos por una calle muy estrecha.", "Estuvimos buscando un restaurante por el barrio."] },
  { title: "Duración de una acción", intro: "Utilizamos POR para indicar cuánto tiempo dura una acción o una situación.", examples: ["Estudié español por dos horas.", "Viví en Madrid por tres años.", "Voy a quedarme aquí por unos días.", "Estuvimos hablando por mucho tiempo."], note: "También podemos utilizar POR para expresar un momento aproximado del día.", extra: ["Nos vemos por la mañana.", "Suelo hacer ejercicio por la tarde.", "Llegaré por la noche."] },
  { title: "Intercambio o precio", intro: "Utilizamos POR cuando hablamos de intercambiar una cosa por otra o cuando indicamos el precio de algo.", examples: ["Compré este ordenador por 800 euros.", "Cambié mi teléfono por uno más moderno.", "Te cambio mi libro por el tuyo.", "Vendió su coche por 5.000 euros."] },
  { title: "En nombre de alguien o en su lugar", intro: "Utilizamos POR cuando hacemos algo en representación de otra persona o en su lugar.", examples: ["No puedo decidir por ti.", "Mi compañero habló por todo el equipo.", "Mi hermano trabaja por mí cuando estoy de vacaciones.", "No te preocupes, yo puedo responder por ti."] },
  { title: "Voz pasiva", intro: "Utilizamos POR para introducir a la persona o al agente que realiza una acción en una oración pasiva.", examples: ["El libro fue escrito por Miguel de Cervantes.", "La película fue dirigida por un director español.", "Este edificio fue diseñado por un arquitecto famoso.", "El proyecto fue desarrollado por un equipo de ingenieros."] },
  { title: "Frecuencia y proporción", intro: "Utilizamos POR para expresar una frecuencia, una proporción o una cantidad en relación con otra.", examples: ["Voy al gimnasio tres veces por semana.", "Me pagan 20 euros por hora.", "Este coche consume cinco litros por cada 100 kilómetros.", "Hay dos estudiantes por cada profesor."] },
];

const paraUses = [
  { title: "Finalidad u objetivo", intro: "Utilizamos PARA para expresar el objetivo o la finalidad de una acción. Responde a la pregunta: ¿Para qué?", examples: ["Estudio español para encontrar un trabajo mejor.", "Hago ejercicio para mantenerme en forma.", "Estoy ahorrando dinero para comprar un coche.", "Necesito un ordenador para trabajar desde casa.", "Voy al supermercado para comprar comida."], note: "Cuando PARA va seguido de un verbo, este normalmente aparece en infinitivo." },
  { title: "Destino o dirección", intro: "Utilizamos PARA para indicar el destino de una persona, un objeto o un medio de transporte.", examples: ["Mañana salimos para Madrid.", "Este tren va para Barcelona.", "El avión sale para Londres a las ocho.", "Voy para casa.", "Este paquete es para Egipto."] },
  { title: "Destinatario", intro: "Utilizamos PARA para indicar quién va a recibir algo o quién es el destinatario de una acción.", examples: ["Este regalo es para mi madre.", "Compré unas flores para mi novia.", "Tengo una sorpresa para vosotros.", "Este mensaje es para el director.", "Preparé una presentación para mis compañeros."] },
  { title: "Fecha límite", intro: "Utilizamos PARA para indicar el momento en el que algo debe estar terminado o entregado.", examples: ["Tengo que terminar el proyecto para mañana.", "La tarea es para el lunes.", "Necesitamos preparar el informe para finales de esta semana.", "El profesor quiere recibir los ejercicios para el próximo viernes."], note: "Importante: PARA indica una fecha límite, mientras que POR puede expresar la duración de una actividad." },
  { title: "Punto de vista u opinión", intro: "Utilizamos PARA para expresar una opinión o un punto de vista personal.", examples: ["Para mí, aprender idiomas es muy importante.", "Para nosotros, la familia es lo más importante.", "Para mi profesor, este ejercicio es bastante fácil.", "Para mucha gente, vivir en el extranjero es una gran oportunidad."] },
  { title: "Empleo o empresa", intro: "Utilizamos PARA para indicar la empresa, organización o persona para la que trabajamos.", examples: ["Trabajo para una empresa internacional.", "Mi hermano trabaja para Google.", "Me gustaría trabajar para una compañía extranjera.", "Llevo dos años trabajando para la misma empresa."] },
  { title: "Comparación", intro: "Utilizamos PARA cuando comparamos a alguien o algo con una referencia o una expectativa.", examples: ["Para su edad, habla muy bien español.", "Para ser principiante, tienes un nivel excelente.", "Para un niño, es bastante alto.", "Para ser la primera vez que cocinas, la comida está muy buena."] },
  { title: "Uso o adecuación", intro: "Utilizamos PARA para indicar para qué sirve algo o cuál es su uso previsto.", examples: ["Este libro es para estudiantes de español.", "Estas herramientas sirven para reparar coches.", "Necesito unas gafas para leer.", "Esta aplicación está diseñada para aprender idiomas."] },
];

function ExamplesList({ items }: { items: string[] }) {
  return <ul className="grid min-w-0 gap-2 text-sm sm:grid-cols-2">{items.map((item) => <li key={item} className="break-words rounded-xl border border-border/70 bg-background/80 p-3 leading-6">{item}</li>)}</ul>;
}

function UseSections({ items, start }: { items: typeof porUses; start: number }) {
  return <div className="space-y-7">{items.map((item, index) => <B1Section key={item.title} number={`${start}.${index + 1}`} title={item.title}><B1Card>
    <p className="mb-4 text-sm leading-7 text-muted-foreground">{item.intro}</p>
    <ExamplesList items={item.examples} />
    {item.note && <p className="mt-4 rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4 text-sm leading-7">{item.note}</p>}
    {"extra" in item && item.extra && <ExamplesList items={item.extra} />}
  </B1Card></B1Section>)}</div>;
}

function ComparisonTable() {
  const rows = [
    ["Lo hice por ti.", "Por tu causa o en tu lugar.", "Lo hice para ti.", "Tú eres el destinatario."],
    ["Trabajo por dinero.", "El motivo.", "Trabajo para una empresa.", "El empleador."],
    ["Estudio por dos horas.", "La duración.", "Estudio para un examen.", "El objetivo."],
    ["Camino por Madrid.", "A través de la ciudad.", "Salgo para Madrid.", "Destino."],
    ["Compré el regalo por diez euros.", "El precio.", "Compré el regalo para mi madre.", "La destinataria."],
  ];
  return <div className="space-y-3">{rows.map((r) => <div key={r[0]} className="grid min-w-0 gap-3 rounded-xl border border-border/70 bg-background/80 p-4 sm:grid-cols-2"><div className="min-w-0"><p className="break-words font-semibold">{r[0]}</p><p className="mt-1 text-sm text-muted-foreground">Con POR: {r[1]}</p></div><div className="min-w-0"><p className="break-words font-semibold">{r[2]}</p><p className="mt-1 text-sm text-muted-foreground">Con PARA: {r[3]}</p></div></div>)}</div>;
}

function Expressions({ title, rows }: { title: string; rows: string[][] }) {
  return <div><h3 className="mb-3 font-bold">{title}</h3><div className="grid gap-2 sm:grid-cols-2">{rows.map(([phrase, meaning]) => <div key={phrase} className="flex min-w-0 flex-col gap-1 rounded-xl border border-border/70 bg-background/80 p-3 sm:flex-row sm:justify-between"><strong className="break-words">{phrase}</strong><span className="break-words text-sm text-muted-foreground sm:text-right">{meaning}</span></div>)}</div></div>;
}

export default function GrammarLesson59() {
  return <main className="mx-auto w-full max-w-6xl space-y-8 text-foreground sm:space-y-12">
    <B1Heading lesson={59} title="Los usos de POR y PARA" subtitle="Aprende a distinguir las dos preposiciones: POR expresa principalmente causa, medio o proceso; PARA expresa finalidad, objetivo o destino." />
    <B1Section number="1" title="Introducción"><B1Card>
      <p className="text-sm leading-7 text-muted-foreground">Las preposiciones POR y PARA son dos de las preposiciones más importantes de la lengua española. Aunque ambas pueden traducirse como «for» en inglés, tienen diferentes funciones y significados. Por eso, no podemos utilizarlas indistintamente.</p>
      <p className="mb-3 mt-5 font-bold">La diferencia principal es la siguiente:</p>
      <ul className="space-y-2 text-sm leading-7"><li><strong>POR:</strong> expresa principalmente la causa, el motivo o el medio por el que se realiza una acción.</li><li><strong>PARA:</strong> expresa principalmente la finalidad, el objetivo o el destino de una acción.</li></ul>
      <p className="mb-3 mt-5 font-bold">Observa estos ejemplos:</p>
      <ExamplesList items={["Estudio español por necesidad. → Expresa el motivo.", "Estudio español para conseguir un buen trabajo. → Expresa el objetivo."]} />
      <p className="mt-5 text-sm leading-7 text-muted-foreground">A continuación, vamos a estudiar sus diferentes usos.</p>
    </B1Card></B1Section>
    <B1Section number="2" title="Los usos de POR"><UseSections items={porUses} start={2} /></B1Section>
    <B1Section number="3" title="Los usos de PARA"><UseSections items={paraUses} start={3} /></B1Section>
    <B1Section number="4" title="Diferencias de significado: POR vs. PARA"><B1Card><p className="mb-4 text-sm leading-7 text-muted-foreground">En algunos casos, podemos utilizar las dos preposiciones en una misma estructura, pero el significado cambia dependiendo de cuál utilicemos.</p><ComparisonTable /></B1Card></B1Section>
    <B1Section number="5" title="Expresiones habituales con POR y PARA"><B1Card>
      <p className="mb-5 text-sm leading-7 text-muted-foreground">Además de sus usos gramaticales, existen expresiones frecuentes que debemos aprender.</p>
      <div className="space-y-7"><Expressions title="Expresiones con POR" rows={[["Por supuesto", "Claro que sí"], ["Por ejemplo", "Para dar un ejemplo"], ["Por lo tanto", "En consecuencia"], ["Por eso", "Por esa razón"], ["Por cierto", "Para introducir otro tema"], ["Por fin", "Finalmente"], ["Por ahora", "De momento"], ["Por casualidad", "Sin planearlo"], ["Por lo menos", "Como mínimo"], ["Por si acaso", "Como precaución"]]} /><Expressions title="Expresiones con PARA" rows={[["Para siempre", "Eternamente"], ["Para nada", "En absoluto"], ["Para empezar", "En primer lugar"], ["Para terminar", "Finalmente"], ["Para entonces", "En ese momento futuro"], ["Para colmo", "Además, de manera negativa"], ["Para variar", "Como algo diferente de lo habitual"], ["No estar para bromas", "No tener ganas de bromear"]]} /></div>
    </B1Card></B1Section>
    <B1Section number="6" title="Resumen general"><B1Card>
      <div className="grid gap-5 sm:grid-cols-2"><div><h3 className="mb-3 text-lg font-black text-indigo-600">POR</h3><ul className="space-y-2 text-sm">{["Causa o motivo", "Medio o método", "Movimiento a través de un lugar", "Duración", "Intercambio o precio", "En representación de alguien", "Voz pasiva", "Frecuencia y proporción"].map(x => <li key={x} className="rounded-lg bg-background/80 p-3">{x}</li>)}</ul></div><div><h3 className="mb-3 text-lg font-black text-indigo-600">PARA</h3><ul className="space-y-2 text-sm">{["Finalidad u objetivo", "Destino", "Destinatario", "Fecha límite", "Punto de vista", "Empleo", "Comparación", "Uso o adecuación"].map(x => <li key={x} className="rounded-lg bg-background/80 p-3">{x}</li>)}</ul></div></div>
      <div className="mt-6 rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-4 sm:p-6"><h3 className="mb-3 font-black">La regla fundamental:</h3><ul className="space-y-2 text-sm leading-7"><li><strong>POR</strong> explica la razón, el medio o el proceso por el que sucede algo.</li><li><strong>PARA</strong> explica el objetivo, el destino o el resultado que queremos conseguir.</li></ul></div>
    </B1Card></B1Section>
  </main>;
}
