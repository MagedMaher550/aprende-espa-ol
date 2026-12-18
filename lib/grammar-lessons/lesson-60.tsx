import { B1Card, B1Examples, B1Heading, B1Section, B1Table } from "./b1-lesson-layout";

type Periphrasis = {
  title: string;
  meaning: string;
  examples: string[];
};

const infinitivePeriphrases: Periphrasis[] = [
  {
    title: "Ir a + infinitivo",
    meaning: "Expresa intención, planes o acciones futuras.",
    examples: ["Voy a estudiar esta tarde.", "Mañana vamos a visitar el museo."],
  },
  {
    title: "Tener que + infinitivo",
    meaning: "Expresa obligación o necesidad personal.",
    examples: ["Tengo que terminar este trabajo.", "Tenemos que salir temprano."],
  },
  {
    title: "Haber de + infinitivo / Haber que + infinitivo",
    meaning: "Expresa obligación o necesidad.",
    examples: ["He de llamar al médico.", "Hay que respetar las normas."],
  },
  {
    title: "Deber + infinitivo",
    meaning: "Expresa obligación, responsabilidad o consejos.",
    examples: ["Debes descansar más.", "Debo entregar el trabajo mañana."],
  },
  {
    title: "Deber de + infinitivo",
    meaning: "Expresa probabilidad o suposición.",
    examples: ["Debe de estar en casa.", "Deben de ser las ocho."],
  },
  {
    title: "Empezar a / Comenzar a + infinitivo",
    meaning: "Expresa el comienzo de una acción.",
    examples: ["Está empezando a llover.", "La película comenzó a las nueve."],
  },
  {
    title: "Ponerse a + infinitivo",
    meaning: "Expresa el comienzo de una acción, normalmente de forma repentina.",
    examples: ["Se puso a llorar.", "Me puse a estudiar después de cenar."],
  },
  {
    title: "Echarse a + infinitivo",
    meaning: "Expresa el comienzo repentino de una acción o reacción emocional.",
    examples: ["Se echó a reír.", "Se echó a llorar."],
  },
  {
    title: "Romper a + infinitivo",
    meaning: "Expresa el comienzo brusco e intenso de una acción.",
    examples: ["El niño rompió a llorar.", "Todos rompieron a aplaudir."],
  },
  {
    title: "Estar a punto de + infinitivo",
    meaning: "Expresa una acción que va a suceder inmediatamente.",
    examples: ["Estoy a punto de salir.", "El tren está a punto de llegar."],
  },
  {
    title: "Acabar de + infinitivo",
    meaning: "Expresa una acción que ha terminado hace poco.",
    examples: ["Acabo de llegar.", "Acabamos de comer."],
  },
  {
    title: "Volver a + infinitivo",
    meaning: "Expresa la repetición de una acción.",
    examples: ["Volvió a cometer el mismo error.", "Tengo que volver a llamar."],
  },
  {
    title: "Dejar de + infinitivo",
    meaning: "Expresa el cese o la interrupción de una acción.",
    examples: ["He dejado de fumar.", "Deja de hablar, por favor."],
  },
  {
    title: "Llevar tiempo sin + infinitivo",
    meaning: "Expresa el tiempo transcurrido desde la última vez que se realizó una acción.",
    examples: ["Llevo tres meses sin hacer ejercicio.", "Llevábamos años sin vernos."],
  },
  {
    title: "Acabar por + infinitivo",
    meaning: "Expresa el resultado final de una situación o un proceso.",
    examples: [
      "Después de discutirlo mucho, acabaron por aceptar la propuesta.",
      "Al final, acabé por hacerlo yo.",
    ],
  },
];

const gerundPeriphrases: Periphrasis[] = [
  {
    title: "Estar + gerundio",
    meaning: "Expresa una acción que está en desarrollo.",
    examples: ["Estoy leyendo un libro.", "¿Qué estás haciendo?"],
  },
  {
    title: "Seguir + gerundio",
    meaning: "Expresa la continuidad de una acción.",
    examples: ["Sigo trabajando en el mismo proyecto.", "Aunque está cansada, sigue estudiando."],
  },
  {
    title: "Llevar + tiempo + gerundio",
    meaning: "Expresa la duración acumulada de una acción que continúa en el presente.",
    examples: ["Llevo dos horas esperando.", "Llevan diez años viviendo aquí."],
  },
  {
    title: "Ir + gerundio",
    meaning: "Expresa el desarrollo gradual o progresivo de una acción.",
    examples: ["Poco a poco, voy entendiendo mejor el español.", "La situación va mejorando."],
  },
  {
    title: "Andar + gerundio",
    meaning: "Expresa una actividad continua, repetida o que ocupa un período de tiempo.",
    examples: ["Anda buscando trabajo.", "Últimamente ando pensando mucho en el futuro."],
  },
  {
    title: "Acabar + gerundio",
    meaning: "Expresa el resultado final de un proceso; algo termina sucediendo.",
    examples: ["Después de tres horas, acabé resolviendo el problema.", "La reunión acabó durando más de lo previsto."],
  },
];

const participlePeriphrases: Periphrasis[] = [
  {
    title: "Dejar + participio",
    meaning: "Expresa el estado en el que queda algo después de una acción.",
    examples: ["Dejé preparada la comida.", "La profesora dejó corregidos los exámenes."],
  },
  {
    title: "Dar por + participio",
    meaning: "Expresa que se considera algo terminado o finalizado.",
    examples: ["Damos por terminada la reunión.", "La policía dio por cerrado el caso."],
  },
  {
    title: "Llevar + participio",
    meaning: "Expresa la cantidad de trabajo o acciones completadas hasta un momento determinado.",
    examples: ["Llevo leídos tres capítulos.", "Ya llevamos escritas veinte páginas."],
  },
  {
    title: "Quedar + participio",
    meaning: "Expresa el estado resultante de una acción.",
    examples: ["La puerta quedó abierta.", "Después de la discusión, todos quedaron sorprendidos."],
  },
];

const comparisonRows = [
  ["Ir a + infinitivo", "Intención o plan", "Voy a salir."],
  ["Estar a punto de", "Acción inminente", "Estoy a punto de salir."],
  ["Acabar de", "Acción reciente", "Acabo de llamar."],
  ["Acabar por", "Resultado final", "Acabé por llamar."],
  ["Deber", "Obligación", "Debes estudiar."],
  ["Deber de", "Probabilidad", "Debes de estar cansado."],
  ["Volver a", "Repetición", "Volvió a llamar."],
  ["Dejar de", "Interrupción", "Dejó de llamar."],
  ["Estar + gerundio", "Acción en desarrollo", "Estoy trabajando."],
  ["Seguir + gerundio", "Continuidad", "Sigo trabajando."],
];

function PeriphrasisList({ items, sectionNumber }: { items: Periphrasis[]; sectionNumber: number }) {
  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <article key={item.title} className="min-w-0 rounded-2xl border border-border/70 bg-background/80 p-4 sm:p-5">
          <h3 className="break-words font-bold">{sectionNumber}.{index + 1}. {item.title}</h3>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            <strong className="text-foreground">Significado:</strong> {item.meaning}
          </p>
          <h4 className="mb-3 mt-4 text-sm font-bold">Ejemplos</h4>
          <B1Examples items={item.examples} />
          {item.title.startsWith("Haber de") && (
            <p className="mt-4 rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4 text-sm leading-7">
              <strong>Diferencia:</strong> Haber de es personal, mientras que haber que es impersonal.
            </p>
          )}
          {item.title === "Deber de + infinitivo" && (
            <p className="mt-4 rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4 text-sm leading-7">
              <strong>Importante:</strong> Deber + infinitivo = obligación. Deber de + infinitivo = probabilidad.
            </p>
          )}
        </article>
      ))}
    </div>
  );
}

export default function GrammarLesson60() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-8 text-foreground sm:space-y-12">
      <B1Heading
        lesson={60}
        title="Perífrasis verbales"
        subtitle="Aprende a expresar obligación, intención, comienzo, continuidad y finalización con las perífrasis verbales."
      />

      <B1Section number="1" title="¿Qué es una perífrasis verbal?">
        <B1Card>
          <p className="text-sm leading-7 text-muted-foreground">
            Una perífrasis verbal es una construcción formada por un verbo auxiliar conjugado y un verbo principal en forma no personal (infinitivo, gerundio o participio). Los dos verbos funcionan juntos y expresan una idea, como obligación, intención, comienzo, continuidad o finalización.
          </p>
          <p className="mt-5 rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4 text-sm leading-7">
            <strong>Estructura general:</strong> Verbo auxiliar + (preposición) + infinitivo / gerundio / participio.
          </p>
          <h3 className="mb-3 mt-5 text-sm font-bold">Ejemplos</h3>
          <B1Examples items={["Tengo que estudiar.", "Estoy trabajando.", "La puerta quedó cerrada."]} />
        </B1Card>
      </B1Section>

      <B1Section number="2" title="Perífrasis de infinitivo">
        <B1Card>
          <p className="mb-5 text-sm leading-7 text-muted-foreground">
            El verbo principal aparece en infinitivo (-ar, -er, -ir).
          </p>
          <PeriphrasisList items={infinitivePeriphrases} sectionNumber={2} />
        </B1Card>
      </B1Section>

      <B1Section number="3" title="Perífrasis de gerundio">
        <B1Card>
          <p className="mb-5 text-sm leading-7 text-muted-foreground">
            El verbo principal aparece en gerundio (-ando, -iendo).
          </p>
          <PeriphrasisList items={gerundPeriphrases} sectionNumber={3} />
        </B1Card>
      </B1Section>

      <B1Section number="4" title="Perífrasis de participio">
        <B1Card>
          <p className="mb-5 text-sm leading-7 text-muted-foreground">
            El verbo principal aparece en participio (-ado, -ido y formas irregulares).
          </p>
          <PeriphrasisList items={participlePeriphrases} sectionNumber={4} />
          <p className="mt-5 rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4 text-sm leading-7">
            <strong>Importante:</strong> En estas construcciones, el participio puede concordar en género y número con el sustantivo correspondiente.
          </p>
        </B1Card>
      </B1Section>

      <B1Section number="5" title="Diferencias importantes">
        <B1Card>
          <B1Table headers={["Perífrasis", "Significado", "Ejemplo"]} rows={comparisonRows} />
          <h3 className="mb-4 mt-7 text-lg font-bold">Dos construcciones que no debemos confundir</h3>
          <div className="grid min-w-0 gap-4 sm:grid-cols-2">
            <article className="min-w-0 rounded-xl border border-border/70 bg-background/80 p-4">
              <h4 className="break-words font-bold">Llevar + tiempo + gerundio</h4>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                Indica cuánto tiempo llevamos realizando una acción.
              </p>
              <p className="mt-3 break-words text-sm font-semibold">Llevo dos horas estudiando.</p>
            </article>
            <article className="min-w-0 rounded-xl border border-border/70 bg-background/80 p-4">
              <h4 className="break-words font-bold">Llevar + participio</h4>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                Indica cuánto hemos completado.
              </p>
              <p className="mt-3 break-words text-sm font-semibold">Llevo estudiados tres temas.</p>
            </article>
          </div>
        </B1Card>
      </B1Section>
    </main>
  );
}
