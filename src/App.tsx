import { useMemo, useState } from "react";
import {
  compose,
  sampleMangoSkirt,
  type CaptionSet,
  type DropKind,
  type ProductInput,
  type Source,
} from "./compose/caption";

const EMPTY: ProductInput = {
  brand: "",
  item: "",
  audience: "",
  detail: "",
  productPoints: "",
  brandPoints: "",
  saleLabel: "",
  priceLow: "",
  priceHigh: "",
  endDate: "",
  sizesLeft: "",
  part: "",
  source: "bangkok",
  drop: "restock",
};

const SOURCES: { value: Source; label: string }[] = [
  { value: "bangkok", label: "Bangkok" },
  { value: "japan", label: "Japan" },
  { value: "thai_warehouse", label: "Thai warehouse" },
];

export default function App() {
  const [form, setForm] = useState<ProductInput>(sampleMangoSkirt);
  const [variant, setVariant] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);
  const captions = useMemo(() => compose(form, variant), [form, variant]);

  function update<K extends keyof ProductInput>(key: K, value: ProductInput[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function copyCaption(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.querySelector<HTMLTextAreaElement>(
        `textarea[data-caption="${id}"]`,
      );
      area?.focus();
      area?.select();
      document.execCommand("copy");
    }
    setCopied(id);
  }

  return (
    <div className="page">
      <header className="banner">
        <div className="identity">
          <Mark />
          <div>
            <h1>Fortella Luxe</h1>
            <p className="tagline">Luxury Personal Shopper</p>
            <p className="places">Bangkok · Japan</p>
          </div>
        </div>
        <p className="lede">
          Write the post the way the Page already speaks. Add why the piece and
          why the brand are worth it, then copy it over.
        </p>
      </header>

      <main className="layout">
        <form
          className="card form"
          onSubmit={(event) => {
            event.preventDefault();
            setVariant((current) => current + 1);
          }}
        >
          <div className="form-actions">
            <button type="button" onClick={() => setForm(sampleMangoSkirt)}>
              Mango skirt example
            </button>
            <button
              type="button"
              onClick={() => {
                setForm(EMPTY);
                setVariant(0);
              }}
            >
              Clear
            </button>
          </div>

          <Field label="Brand" value={form.brand} onChange={(value) => update("brand", value)} />
          <Field label="Item" value={form.item} onChange={(value) => update("item", value)} />
          <Field
            label="Who it is for"
            value={form.audience}
            onChange={(value) => update("audience", value)}
          />
          <Field
            label="Product points"
            value={form.productPoints}
            onChange={(value) => update("productPoints", value)}
            hint="Why this piece: design, fabric, length, who it flatters."
          />
          <Field
            label="Brand points"
            value={form.brandPoints}
            onChange={(value) => update("brandPoints", value)}
            hint="Why this brand is worth it at today’s rate."
          />
          <Field
            label="One detail"
            value={form.detail}
            onChange={(value) => update("detail", value)}
            hint="Used when the product point is empty."
          />
          <div className="pair">
            <Field
              label="Sale"
              value={form.saleLabel}
              onChange={(value) => update("saleLabel", value)}
            />
            <Field
              label="Part"
              value={form.part}
              onChange={(value) => update("part", value)}
              hint="Optional, like Part 2."
            />
          </div>
          <div className="pair">
            <Field
              label="MMK low"
              value={form.priceLow}
              onChange={(value) => update("priceLow", value)}
            />
            <Field
              label="MMK high"
              value={form.priceHigh}
              onChange={(value) => update("priceHigh", value)}
            />
          </div>
          <div className="pair">
            <Field
              label="End date"
              value={form.endDate}
              onChange={(value) => update("endDate", value)}
            />
            <Field
              label="Sizes left"
              value={form.sizesLeft}
              onChange={(value) => update("sizesLeft", value)}
            />
          </div>

          <label className="field">
            <span>Source</span>
            <select
              value={form.source}
              onChange={(event) => update("source", event.target.value as Source)}
            >
              {SOURCES.map((source) => (
                <option key={source.value} value={source.value}>
                  {source.label}
                </option>
              ))}
            </select>
          </label>

          <fieldset className="field">
            <legend>This drop</legend>
            <label className="choice">
              <input
                type="radio"
                name="drop"
                value="restock"
                checked={form.drop === "restock"}
                onChange={() => update("drop", "restock" satisfies DropKind)}
              />
              Restock
            </label>
            <label className="choice">
              <input
                type="radio"
                name="drop"
                value="new"
                checked={form.drop === "new"}
                onChange={() => update("drop", "new")}
              />
              New drop
            </label>
          </fieldset>

          <button type="submit" className="primary">
            Different wording
          </button>
        </form>

        <section className="results">
          <p className="photo-hint">{captions.photoHint}</p>
          <CaptionCard
            id="shelf"
            title="Shelf talk"
            text={captions.shelf}
            copied={copied === "shelf"}
            onCopy={copyCaption}
          />
          <CaptionCard
            id="ask"
            title="Ask them"
            text={captions.ask}
            copied={copied === "ask"}
            onCopy={copyCaption}
          />
          <CaptionCard
            id="proof"
            title="Restock or proof"
            text={captions.proof}
            copied={copied === "proof"}
            onCopy={copyCaption}
          />
          <CaptionCard
            id="pinned"
            title="Pinned how to order"
            text={captions.pinned}
            copied={copied === "pinned"}
            onCopy={copyCaption}
          />
          <WeekBoard captions={captions} />
        </section>
      </main>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
}) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <label className="field" htmlFor={id}>
      <span>{label}</span>
      <input id={id} value={value} onChange={(event) => onChange(event.target.value)} />
      {hint ? <small>{hint}</small> : null}
    </label>
  );
}

function Mark() {
  return (
    <svg className="mark" viewBox="0 0 88 88" role="img" aria-label="Fortella Luxe">
      <circle cx="44" cy="44" r="41.5" fill="#f7f4ec" stroke="#7c8a62" strokeWidth="1.25" />
      <path d="M32 22h2.8v14H52v2.6H32V22z" fill="#6d7b54" />
      <path d="M32 48h18v2.4H34.8v5.4H48v2.3H34.8V66H32V48z" fill="#6d7b54" />
    </svg>
  );
}

function CaptionCard({
  id,
  title,
  text,
  copied,
  onCopy,
}: {
  id: string;
  title: string;
  text: string;
  copied: boolean;
  onCopy: (id: string, text: string) => void;
}) {
  return (
    <article className="card caption">
      <div className="caption-head">
        <span className="mini-mark" aria-hidden="true">
          LF
        </span>
        <div>
          <h2>Fortella Luxe</h2>
          <p>{title}</p>
        </div>
        <button type="button" onClick={() => onCopy(id, text)}>
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <textarea readOnly value={text} data-caption={id} rows={Math.min(22, text.split("\n").length + 1)} />
    </article>
  );
}

function WeekBoard({ captions }: { captions: CaptionSet }) {
  return (
    <article className="card week">
      <h2>This week</h2>
      <p className="week-intro">
        Six posts. Sale albums stay, and they are not the only thing on the wall.
      </p>
      <ol>
        {captions.week.map((slot, index) => (
          <li key={`${slot.title}-${index}`}>
            <strong>{slot.title}</strong>
            <span>{slot.note}</span>
          </li>
        ))}
      </ol>
    </article>
  );
}
