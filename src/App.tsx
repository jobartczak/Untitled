import { useRef, useState, type FormEvent } from "react";

const assetPathPrefix = "/assets";
const assets = {
  line: "896058e57b4c17ad.svg",
  dot: "80501dd01a9e4bb3.svg",
  heroDay: "ddd9285cf03972bb.svg",
  heroMonth: "c5e98dd46af903bd.svg",
  heroYear: "a43f49b7cdda9231.svg",
  day: "eabd6fe427085436.svg",
  year: "dd86fcf979dfd57c.svg",
};

const events = [
  { title: "Vigsel", text: "kl. XX.XX i Örtofta kyrka", venue: "Örtofta kyrka" },
  { title: "Efterföljande middag, mingel och fest", text: "Örtofta slott", venue: "Örtofta slott" },
];

const fieldClass = "min-h-11 w-full rounded-md border border-wedding-blue bg-white px-3 py-2 text-base";
const actionClass = "min-h-11 rounded-md bg-wedding-blue px-5 py-2 text-base font-semibold text-wedding-cream";

function DateArt({ file, value }: { file: string; value: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? <span>{value}</span> : (
    <img src={`${assetPathPrefix}/${file}`} alt={value} className="block max-w-none" onError={() => setFailed(true)} />
  );
}

function Timeline() {
  const [lineFailed, setLineFailed] = useState(false);
  const [dotFailed, setDotFailed] = useState(false);
  return (
    <section id="info" tabIndex={-1} aria-label="Information om vigseln och festen" className="bg-wedding-ivory">
      <div className="mx-auto max-w-[1440px] [container-type:inline-size]">
        <div className="relative min-h-[450px] md:h-[51.389cqw] md:min-h-0">
          <div aria-hidden="true" className="absolute top-10 bottom-10 left-[30px] md:top-[5.556cqw] md:bottom-auto md:left-[33.056cqw]">
            {lineFailed ? <span className="absolute inset-y-0 w-[3px] bg-wedding-blue md:h-[40.972cqw]" /> :
              <img src={`${assetPathPrefix}/${assets.line}`} alt="" onError={() => setLineFailed(true)} className="absolute top-0 left-[3px] h-[3px] w-[370px] max-w-none origin-top-left rotate-90 md:w-[40.972cqw]" />}
          </div>
          <ol className="relative space-y-12 pt-[73px] pr-5 pl-[67px] md:space-y-0 md:pt-[11.528cqw] md:pr-[4cqw] md:pl-[42.847cqw]">
            {events.map((event) => (
              <li key={event.venue} className="relative md:min-h-[14.514cqw]">
                <span aria-hidden="true" className="absolute top-[6px] -left-[45px] md:top-[.833cqw] md:-left-[10.556cqw]">
                  {dotFailed ? <span className="block size-[18px] rounded-full bg-wedding-blue md:size-[1.875cqw]" /> :
                    <img src={`${assetPathPrefix}/${assets.dot}`} alt="" onError={() => setDotFailed(true)} className="block size-[18px] md:size-[1.875cqw]" />}
                </span>
                <h2 className="font-display text-[26px] leading-[1.2] uppercase md:text-[2.778cqw]">{event.title}</h2>
                <a
                  className="inline-flex min-h-11 origin-left items-center font-script text-[27px] leading-[1.2] underline-offset-4 hover:underline md:scale-x-[.84] md:text-[2.778cqw]"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${event.venue}, Sverige`)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${event.text} (öppnar karta i en ny flik)`}
                >
                  {event.text}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

type Reply = { name: string; attendance: "yes" | "no"; diet: string };

export default function App() {
  const dialog = useRef<HTMLDialogElement>(null);
  const rsvp = useRef<HTMLButtonElement>(null);
  const status = useRef<HTMLHeadingElement>(null);
  const [draft, setDraft] = useState<Reply>({ name: "", attendance: "yes", diet: "" });
  const [reply, setReply] = useState<Reply | null>(null);
  const [editing, setEditing] = useState(true);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = draft.name.trim();
    if (!name) {
      const input = event.currentTarget.elements.namedItem("guest-name") as HTMLInputElement;
      input.setCustomValidity("Fyll i ditt namn.");
      input.reportValidity();
      return;
    }
    setReply({ ...draft, name, diet: draft.attendance === "yes" ? draft.diet.trim() : "" });
    setEditing(false);
    requestAnimationFrame(() => status.current?.focus());
  }

  return (
    <div id="start" className="min-h-screen bg-wedding-cream text-wedding-blue md:border-b-[59px] md:border-white">
      <header className="bg-wedding-blue text-wedding-cream">
        <nav aria-label="Huvudmeny" className="mx-auto max-w-[1440px] [container-type:inline-size]">
          <div className="flex h-[74px] items-center justify-between px-5 font-script md:h-[7.639cqw] md:pr-[10.15cqw] md:pl-[2.5cqw]">
            <a href="#start" aria-label="Fabian och Mathilda – till början" className="inline-flex min-h-11 items-baseline self-center whitespace-nowrap text-[40px] leading-none md:text-[4.444cqw]">
              <span className="inline-block origin-left scale-x-[.67]">F<span className="mx-1 text-[0.625em]">&amp;</span>M</span>
            </a>
            <div className="flex items-center gap-6 text-[36px] leading-none md:gap-[5.7cqw] md:text-[4.861cqw]">
              <a href="#info" className="inline-flex min-h-11 items-center px-1 underline-offset-4 hover:underline">info</a>
              <button ref={rsvp} type="button" aria-haspopup="dialog" aria-label="o.s.a. – svara på inbjudan" onClick={() => dialog.current?.showModal()} className="min-h-11 cursor-pointer px-1 underline-offset-4 hover:underline">o.s.a</button>
            </div>
          </div>
        </nav>
      </header>

      <main>
        <section aria-label="Bröllopsinbjudan" className="mx-auto max-w-[1440px] [container-type:inline-size]">
          <div className="relative flex min-h-[460px] flex-col items-center px-3 pt-16 md:h-[61.528cqw] md:min-h-0 md:pt-[9.15cqw]">
            <svg aria-hidden="true" viewBox="0 0 900 282" className="block w-full max-w-[550px] origin-top overflow-visible fill-current md:w-[62.5cqw] md:max-w-none md:scale-x-[1.08] md:scale-y-[1.21]">
              <path id="announcement-arc" d="M 35,280 Q 450,-112 865,280" fill="none" />
              <text className="font-display text-[110px]">
                <textPath href="#announcement-arc" startOffset="50%" textAnchor="middle" textLength="855" lengthAdjust="spacingAndGlyphs">VI SKA GIFTA OSS!</textPath>
              </text>
            </svg>
            <h1 className="relative -mt-[6cqw] scale-x-[.82] text-center font-script text-[clamp(38px,10cqw,72px)] leading-none whitespace-nowrap md:-mt-[3.05cqw] md:text-[6.25cqw]">
              <span className="sr-only">Vi ska gifta oss! </span>
              Fabian <span className="text-[0.556em]">&amp;</span> Mathilda
            </h1>
            <time dateTime="2027-08-14" className="mt-3 flex items-center gap-[3px] font-script text-[30px] md:mt-[2.03cqw] md:origin-top md:scale-[min(1,calc(100cqw/1440px))]">
              <span className="sr-only">14 augusti 2027</span>
              <span aria-hidden="true" className="flex items-center gap-[3px]">
                <DateArt file={assets.heroDay} value="14" />
                <DateArt file={assets.heroMonth} value="08" />
                <DateArt file={assets.heroYear} value="2027" />
              </span>
            </time>
          </div>

          <div className="min-h-[315px] px-4 text-center md:h-[29.722cqw] md:min-h-0">
            <h2 className="font-display text-[clamp(23px,5.3cqw,39px)] leading-[1.25] uppercase md:text-[3.472cqw]">Varmt välkomna till vigseln mellan</h2>
            <p className="mt-3 font-script text-[clamp(30px,7cqw,50px)] leading-[1.23] md:mt-[1.55cqw] md:scale-x-[.80] md:text-[4.444cqw]">Fabian Solberg &amp; Mathilda Vinqvist</p>
            <p className="mt-8 flex flex-wrap items-baseline justify-center gap-x-2 font-script text-[clamp(30px,7cqw,48px)] leading-tight md:mt-[4.15cqw] md:gap-x-[.8cqw] md:text-[4.444cqw]">
              <span>lördagen den</span>
              <span className="inline-flex origin-bottom scale-75 -mx-1 md:mx-0 md:scale-[min(1,calc(100cqw/1440px))]"><DateArt file={assets.day} value="14" /></span>
              <span>augusti</span>
              <span className="inline-flex origin-bottom scale-75 -mx-3 md:mx-0 md:scale-[min(1,calc(100cqw/1440px))]"><DateArt file={assets.year} value="2027" /></span>
            </p>
          </div>
        </section>
        <Timeline />
        <div aria-hidden="true" className="mx-auto h-[150px] max-w-[1440px] md:h-[min(54.514vw,785px)]" />
      </main>

      <dialog
        ref={dialog}
        aria-labelledby="rsvp-title"
        onClose={() => rsvp.current?.focus()}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[500px] overflow-y-auto rounded-2xl border border-wedding-blue bg-wedding-ivory p-6 text-wedding-blue shadow-xl backdrop:bg-[#102746]/60 sm:p-8"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 id="rsvp-title" className="font-script text-5xl leading-none">o.s.a.</h2>
          <button type="button" aria-label="Stäng" onClick={() => dialog.current?.close()} className="size-11 shrink-0 cursor-pointer rounded-full border border-wedding-blue text-2xl hover:bg-wedding-cream">×</button>
        </div>
        {editing ? (
          <form onSubmit={submit} className="mt-4 space-y-4">
            <p className="text-base">Svara på inbjudan till Fabian och Mathildas bröllop den 14 augusti 2027.</p>
            <label className="block space-y-1.5 font-semibold">
              <span>Namn</span>
              <input name="guest-name" className={fieldClass} autoComplete="name" required maxLength={120} value={draft.name} onChange={(event) => {
                event.target.setCustomValidity("");
                setDraft({ ...draft, name: event.target.value });
              }} />
            </label>
            <fieldset>
              <legend className="font-semibold">Kommer du?</legend>
              {([{ value: "yes", label: "Ja, jag kommer" }, { value: "no", label: "Nej, jag kan inte komma" }] as const).map(({ value, label }) => (
                <label key={value} className="flex min-h-11 cursor-pointer items-center gap-2">
                  <input type="radio" name="attendance" value={value} checked={draft.attendance === value} onChange={() => setDraft({ ...draft, attendance: value })} className="size-4 accent-wedding-blue" />
                  {label}
                </label>
              ))}
            </fieldset>
            {draft.attendance === "yes" && (
              <label className="block space-y-1.5 font-semibold">
                <span>Allergier eller specialkost <span className="font-normal">(valfritt)</span></span>
                <textarea className={fieldClass} rows={2} maxLength={500} value={draft.diet} onChange={(event) => setDraft({ ...draft, diet: event.target.value })} />
              </label>
            )}
            <p className="text-sm">Det här är en förhandsvisning. Ditt svar skickas inte till brudparet och försvinner när sidan laddas om.</p>
            <button className={actionClass} type="submit">Spara svar i förhandsvisningen</button>
          </form>
        ) : reply && (
          <div className="mt-5 space-y-4 wrap-anywhere">
            <h3 ref={status} tabIndex={-1} className="text-xl font-semibold">Tack för ditt svar, {reply.name}!</h3>
            <p>{reply.attendance === "yes" ? "Svar: Ja, jag kommer." : "Svar: Nej, jag kan inte komma."}</p>
            {reply.diet && <p>Allergier eller specialkost: {reply.diet}</p>}
            <p className="text-sm">Svaret är bara sparat i förhandsvisningen och har inte skickats.</p>
            <button className={actionClass} type="button" onClick={() => {
              setDraft(reply);
              setEditing(true);
              requestAnimationFrame(() => dialog.current?.querySelector<HTMLInputElement>('input[name="guest-name"]')?.focus());
            }}>Ändra svar</button>
          </div>
        )}
      </dialog>
    </div>
  );
}
