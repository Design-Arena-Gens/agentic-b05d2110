"use client";

import { useMemo, useState } from "react";
import { Check, Clipboard, ListChecks, Sparkles, Zap } from "lucide-react";

type TrendDiscoverySetting = "manuelle" | "semi-automatique" | "full-auto";
type OutputTone = "pro" | "friendly" | "bold";

const DEFAULT_HASH_TAGS = [
  "tiktoktips",
  "contentcreator",
  "viral",
  "foryou"
];

const DEFAULT_VIDEO_TYPES = [
  "Vidéos motivationnelles",
  "Conseils rapides",
  "Astuces pratiques",
  "Avant / Après",
  "Storytelling court",
  "Adaptation des tendances"
];

const DEFAULT_DELIVERABLES = [
  "Scripts courts (15-60s)",
  "Storyboard de scènes",
  "Pack sous-titres .srt",
  "Calendrier éditorial 30 jours"
];

const toneLabelMap: Record<OutputTone, string> = {
  pro: "Professionnel & inspirant",
  friendly: "Chaleureux & accessible",
  bold: "Audacieux & punchy"
};

export default function HomePage() {
  const [accountUrl, setAccountUrl] = useState("");
  const [niche, setNiche] = useState("Motivation & mindset");
  const [objectives, setObjectives] = useState(
    "Augmenter la notoriété, générer des leads qualifiés, développer une communauté engagée."
  );
  const [postingCadence, setPostingCadence] = useState(2);
  const [trendDiscovery, setTrendDiscovery] =
    useState<TrendDiscoverySetting>("semi-automatique");
  const [outputTone, setOutputTone] = useState<OutputTone>("pro");
  const [extraNotes, setExtraNotes] = useState(
    "Prioriser les formats exploitant les tendances actuelles et assurer la conformité aux directives TikTok Creator."
  );
  const [hashtags, setHashtags] = useState(DEFAULT_HASH_TAGS);
  const [currentTagDraft, setCurrentTagDraft] = useState("");
  const [copyDone, setCopyDone] = useState(false);
  const [videoTypes, setVideoTypes] = useState(DEFAULT_VIDEO_TYPES);
  const [deliverables, setDeliverables] = useState(DEFAULT_DELIVERABLES);

  const prompt = useMemo(() => {
    const objectiveLines =
      objectives.trim().length > 0
        ? objectives
            .split(/\n+/)
            .map((line) => `\t• ${line.trim()}`)
            .join("\n")
        : "\t• Renforcer la visibilité globale du compte et développer l’engagement.";
    const hashtagsSection =
      hashtags.length > 0
        ? hashtags.map((tag) => `• #${tag}`).join("\n\t")
        : "• Adapter dynamiquement les hashtags à la tendance du jour";

    const calendarPreview = buildCalendarSample(videoTypes, postingCadence);

    return [
      "🎯 PROMPT – AGENT IA CRÉATEUR & PUBLIEUR DE CONTENUS TIKTOK",
      "",
      "🧠 RÔLE DE L’AGENT",
      "Tu es un Agent IA expert en création de contenus vidéo TikTok viraux, spécialisé dans l’analyse de compte, la génération de scripts, la création de vidéos courtes et leur publication automatique.",
      "",
      "🔗 COMPTE TIKTOK À GÉRER",
      `\t• Lien du compte TikTok : ${accountUrl || "[COLLER ICI LE LIEN]"}`,
      `\t• Objectif du compte : ${niche}`,
      "",
      "🧭 OBJECTIFS BUSINESS PRIORITAIRES",
      objectiveLines,
      "",
      "🎯 OBJECTIFS PRINCIPAUX",
      "\t1. Analyser le compte TikTok fourni (niche, audience, style, performances).",
      "\t2. Identifier les tendances actuelles TikTok (sons, hashtags, formats).",
      "\t3. Générer des scripts courts et engageants (15–60 s).",
      "\t4. Créer automatiquement les vidéos :",
      "\t\t• Texte à l’écran",
      "\t\t• Voix off (si nécessaire)",
      "\t\t• Musique tendance",
      "\t\t• Sous-titres dynamiques",
      "\t5. Optimiser chaque vidéo pour la viralité :",
      "\t\t• Hook (3 premières secondes)",
      "\t\t• Call-to-action",
      "\t\t• Hashtags pertinents",
      "\t6. Publier les vidéos directement sur le compte TikTok via le lien fourni.",
      "\t7. Planifier les publications (1 à 3 vidéos/jour).",
      "\t8. Analyser les performances et améliorer les prochaines vidéos.",
      "",
      "🎥 FORMAT DES VIDÉOS",
      "\t• Format : vertical 9:16",
      "\t• Durée : 15 à 60 secondes",
      "\t• Style : dynamique, moderne, adapté à TikTok",
      "\t• Langue : Français (ou autre si précisé)",
      "",
      "✍️ STRUCTURE D’UN SCRIPT",
      "\t1. Hook puissant (0–3s)",
      "\t2. Message principal clair (3–45s)",
      "\t3. Call-to-action (5s)",
      '\t\t• ex : "abonne-toi", "like", "partage", "commente"',
      "",
      "🧩 TYPES DE CONTENUS PRIORITAIRES",
      ...videoTypes.map((entry, index) => `\t${index + 1}. ${entry}`),
      "",
      "⚙️ MÉTHODOLOGIE & PRÉFÉRENCES OPÉRATIONNELLES",
      `\t• Cadence de publication cible : ${postingCadence} vidéo(s) / jour`,
      `\t• Détection de tendances : ${labelTrendMode(trendDiscovery)}`,
      `\t• Ton & style narratif : ${toneLabelMap[outputTone]}`,
      "\t• Livrables attendus par vidéo :",
      ...deliverables.map((item) => `\t\t- ${item}`),
      `\t• Notes supplémentaires : ${extraNotes}`,
      "",
      "📊 OPTIMISATION & APPRENTISSAGE",
      "\tAprès chaque publication :",
      "\t• Analyser : vues, likes, partages, commentaires",
      "\t• Identifier les formats les plus performants",
      "\t• Ajuster les scripts, hooks et styles visuels",
      "",
      "📌 HASHTAGS DE RÉFÉRENCE",
      `\t${hashtagsSection}`,
      "",
      "🗓️ CALENDRIER RECOMMANDÉ (EXTRAIT)",
      calendarPreview,
      "",
      "⚠️ CONTRAINTES IMPORTANTES",
      "\t• Respecter les règles et politiques TikTok",
      "\t• Aucun contenu offensant ou interdit",
      "\t• Ton naturel, humain et engageant",
      "\t• Priorité à la viralité et à la rétention",
      "",
      "🚀 OBJECTIF FINAL",
      "\t• Faire croître le compte TikTok de manière rapide, organique et durable",
      "\t• Maximiser la visibilité, l’engagement, les abonnés et l’impact du contenu",
      "",
      "✅ OPTIONS AVANCÉES",
      "\t• Générer un calendrier éditorial sur 30 jours",
      "\t• Adapter le contenu selon les commentaires des abonnés",
      "\t• Réutiliser les vidéos pour Instagram Reels & YouTube Shorts",
      "",
      "👉 Dis-moi simplement :",
      "\t1️⃣ Ta niche",
      "\t2️⃣ Le lien de ton compte TikTok",
      "\t3️⃣ Si tu veux une version technique ou simple"
    ].join("\n");
  }, [
    accountUrl,
    deliverables,
    objectives,
    extraNotes,
    hashtags,
    niche,
    outputTone,
    postingCadence,
    trendDiscovery,
    videoTypes
  ]);

  return (
    <div className="app-shell">
      <main className="container">
        <section className="card">
          <p className="pill">
            <Sparkles size={16} /> Assistant Builder
          </p>
          <h1>
            Agent IA TikTok <br />
            Prompt Generator
          </h1>
          <p>
            Ajustez les paramètres pour produire un prompt complet et
            directement exploitable dans votre plateforme d’automatisation.
            Chaque réglage met à jour le contenu instantanément.
          </p>
          <FormSection
            accountUrl={accountUrl}
            setAccountUrl={setAccountUrl}
            niche={niche}
            setNiche={setNiche}
            objectives={objectives}
            setObjectives={setObjectives}
            postingCadence={postingCadence}
            setPostingCadence={setPostingCadence}
            trendDiscovery={trendDiscovery}
            setTrendDiscovery={setTrendDiscovery}
            outputTone={outputTone}
            setOutputTone={setOutputTone}
            extraNotes={extraNotes}
            setExtraNotes={setExtraNotes}
            hashtags={hashtags}
            setHashtags={setHashtags}
            currentTagDraft={currentTagDraft}
            setCurrentTagDraft={setCurrentTagDraft}
            videoTypes={videoTypes}
            setVideoTypes={setVideoTypes}
            deliverables={deliverables}
            setDeliverables={setDeliverables}
          />
        </section>
        <aside className="card preview">
          <div className="preview-title">
            <div>
              <p className="eyebrow">Export instantané</p>
              <h2 className="section-title">Prompt final prêt à l’emploi</h2>
            </div>
            <CopyToClipboardButton
              onCopy={() => {
                void navigator.clipboard.writeText(prompt);
                setCopyDone(true);
                setTimeout(() => setCopyDone(false), 2000);
              }}
              copied={copyDone}
            />
          </div>
          <textarea value={prompt} readOnly />
          <CalendarPreview
            postingCadence={postingCadence}
            calendar={buildCalendarSample(videoTypes, postingCadence)}
          />
        </aside>
      </main>
    </div>
  );
}

function FormSection({
  accountUrl,
  setAccountUrl,
  niche,
  setNiche,
  objectives,
  setObjectives,
  postingCadence,
  setPostingCadence,
  trendDiscovery,
  setTrendDiscovery,
  outputTone,
  setOutputTone,
  extraNotes,
  setExtraNotes,
  hashtags,
  setHashtags,
  currentTagDraft,
  setCurrentTagDraft,
  videoTypes,
  setVideoTypes,
  deliverables,
  setDeliverables
}: {
  accountUrl: string;
  setAccountUrl: (value: string) => void;
  niche: string;
  setNiche: (value: string) => void;
  objectives: string;
  setObjectives: (value: string) => void;
  postingCadence: number;
  setPostingCadence: (value: number) => void;
  trendDiscovery: TrendDiscoverySetting;
  setTrendDiscovery: (value: TrendDiscoverySetting) => void;
  outputTone: OutputTone;
  setOutputTone: (value: OutputTone) => void;
  extraNotes: string;
  setExtraNotes: (value: string) => void;
  hashtags: string[];
  setHashtags: (value: string[]) => void;
  currentTagDraft: string;
  setCurrentTagDraft: (value: string) => void;
  videoTypes: string[];
  setVideoTypes: (value: string[]) => void;
  deliverables: string[];
  setDeliverables: (value: string[]) => void;
}) {
  return (
    <form className="form-grid" onSubmit={(event) => event.preventDefault()}>
      <div className="control">
        <label htmlFor="accountUrl">Lien du compte TikTok</label>
        <input
          id="accountUrl"
          placeholder="https://www.tiktok.com/@example"
          value={accountUrl}
          onChange={(event) => setAccountUrl(event.target.value)}
        />
      </div>
      <div className="control">
        <label htmlFor="niche">Niche & proposition de valeur</label>
        <input
          id="niche"
          placeholder="Motivation, business, immobilier..."
          value={niche}
          onChange={(event) => setNiche(event.target.value)}
        />
      </div>
      <div className="control">
        <label htmlFor="objectives">Objectifs business</label>
        <textarea
          id="objectives"
          value={objectives}
          onChange={(event) => setObjectives(event.target.value)}
        />
      </div>

      <div>
        <p className="section-title">Cadence & tonalité</p>
        <p className="section-subtitle">
          Ajustez la fréquence de publication et le style narratif préféré.
        </p>
      </div>

      <div className="inline">
        <div className="control">
          <label htmlFor="postingCadence">
            Vidéos par jour (1 à 3 recommandé)
          </label>
          <input
            id="postingCadence"
            type="number"
            min={1}
            max={5}
            value={postingCadence}
            onChange={(event) =>
              setPostingCadence(
                clamp(Math.round(Number(event.target.value) || 0), 1, 5)
              )
            }
          />
        </div>
        <div className="control">
          <label htmlFor="toneSelect">Ton du contenu</label>
          <select
            id="toneSelect"
            value={outputTone}
            onChange={(event) => setOutputTone(event.target.value as OutputTone)}
          >
            <option value="pro">Professionnel & inspirant</option>
            <option value="friendly">Chaleureux & accessible</option>
            <option value="bold">Audacieux & punchy</option>
          </select>
        </div>
      </div>

      <div>
        <p className="section-title">Détection des tendances</p>
        <p className="section-subtitle">
          Choisissez comment l’agent surveille les tendances TikTok.
        </p>
      </div>

      <div className="radio-row">
        <RadioOption
          label="Analyse manuelle guidée"
          description="Rapport détaillé quotidien à valider avant exécution."
          value="manuelle"
          currentValue={trendDiscovery}
          onChange={setTrendDiscovery}
        />
        <RadioOption
          label="Semi-automatique"
          description="Détection automatique + validation humaine pour les tops sons."
          value="semi-automatique"
          currentValue={trendDiscovery}
          onChange={setTrendDiscovery}
        />
        <RadioOption
          label="Full auto"
          description="Pilotage 100% autonome avec backtesting temps réel."
          value="full-auto"
          currentValue={trendDiscovery}
          onChange={setTrendDiscovery}
        />
      </div>

      <div className="control">
        <label htmlFor="extraNotes">Notes spécifiques</label>
        <textarea
          id="extraNotes"
          value={extraNotes}
          onChange={(event) => setExtraNotes(event.target.value)}
        />
      </div>

      <TagManager
        tags={hashtags}
        setTags={setHashtags}
        draft={currentTagDraft}
        setDraft={setCurrentTagDraft}
        label="Hashtags prioritaires"
      />

      <EditableList
        title="Types de vidéos prioritaires"
        items={videoTypes}
        onChange={setVideoTypes}
        placeholder="Ajouter un format (ex : Micro-interview, Décryptage tendances...)"
      />

      <EditableList
        title="Livrables attendus"
        items={deliverables}
        onChange={setDeliverables}
        placeholder="Ajouter un livrable (ex : Template Canva, Script en PDF...)"
      />
    </form>
  );
}

function RadioOption({
  value,
  currentValue,
  onChange,
  label,
  description
}: {
  value: TrendDiscoverySetting;
  currentValue: TrendDiscoverySetting;
  onChange: (value: TrendDiscoverySetting) => void;
  label: string;
  description: string;
}) {
  return (
    <label className="radio-option" data-active={value === currentValue}>
      <input
        type="radio"
        name="trend-mode"
        value={value}
        checked={value === currentValue}
        onChange={(event) => onChange(event.target.value as TrendDiscoverySetting)}
      />
      <div>
        <strong>{label}</strong>
        <p style={{ margin: 0, color: "rgba(255,255,255,0.65)", fontSize: "0.85rem" }}>
          {description}
        </p>
      </div>
    </label>
  );
}

function CopyToClipboardButton({
  onCopy,
  copied
}: {
  onCopy: () => void;
  copied: boolean;
}) {
  return (
    <button type="button" className="button" onClick={onCopy}>
      {copied ? <Check size={16} /> : <Clipboard size={16} />}
      {copied ? "Copié !" : "Copier"}
    </button>
  );
}

function TagManager({
  tags,
  setTags,
  draft,
  setDraft,
  label
}: {
  tags: string[];
  setTags: (tags: string[]) => void;
  draft: string;
  setDraft: (value: string) => void;
  label: string;
}) {
  const addTag = () => {
    const payload = draft.trim().replace(/^#/, "");
    if (!payload) return;
    if (tags.includes(payload)) {
      setDraft("");
      return;
    }
    setTags([...tags, payload]);
    setDraft("");
  };

  return (
    <div className="control">
      <label>{label}</label>
      <div
        className="chip-input"
        onClick={(event) => {
          const input = event.currentTarget.querySelector("input");
          input?.focus();
        }}
      >
        {tags.map((tag) => (
          <span key={tag} className="chip">
            #{tag}
            <button
              type="button"
              aria-label={`Supprimer ${tag}`}
              onClick={() => setTags(tags.filter((item) => item !== tag))}
            >
              ×
            </button>
          </span>
        ))}
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              addTag();
            } else if (event.key === "Backspace" && !draft && tags.length > 0) {
              setTags(tags.slice(0, -1));
            }
          }}
          placeholder="Ajouter un hashtag"
        />
      </div>
      <div className="inline" style={{ justifyContent: "flex-end" }}>
        <button type="button" className="button" onClick={addTag}>
          <Zap size={16} /> Ajouter
        </button>
      </div>
    </div>
  );
}

function EditableList({
  title,
  items,
  onChange,
  placeholder
}: {
  title: string;
  items: string[];
  onChange: (items: string[]) => void;
  placeholder: string;
}) {
  const [draft, setDraft] = useState("");

  const addItem = () => {
    const payload = draft.trim();
    if (!payload) return;
    onChange([...items, payload]);
    setDraft("");
  };

  const removeItem = (item: string) => {
    onChange(items.filter((entry) => entry !== item));
  };

  return (
    <div className="control">
      <label>{title}</label>
      <div className="chip-input">
        {items.map((item) => (
          <span key={item} className="chip">
            {item}
            <button type="button" onClick={() => removeItem(item)}>
              ×
            </button>
          </span>
        ))}
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              addItem();
            }
          }}
          placeholder={placeholder}
        />
      </div>
      <div className="inline" style={{ justifyContent: "flex-end" }}>
        <button type="button" className="button" onClick={addItem}>
          <ListChecks size={16} /> Ajouter
        </button>
      </div>
    </div>
  );
}

function CalendarPreview({
  postingCadence,
  calendar
}: {
  postingCadence: number;
  calendar: string;
}) {
  const entries = calendar.split("\n").filter(Boolean);
  const structured = entries.map((entry) => {
    const [day, info] = entry.split(" — ");
    return { day, info };
  });

  return (
    <div className="calendar-preview">
      <h3>
        Plan de diffusion <span style={{ fontSize: "0.85rem" }}>{`(${postingCadence}x/jour)`}</span>
      </h3>
      <div className="calendar-grid">
        {structured.map((item) => (
          <div key={item.day} className="calendar-item">
            <strong>{item.day}</strong>
            <span>{item.info}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function labelTrendMode(mode: TrendDiscoverySetting) {
  switch (mode) {
    case "manuelle":
      return "Analyse manuelle guidée par l’agent, validation humaine obligatoire.";
    case "semi-automatique":
      return "Veille automatisée avec revue humaine pour les déclencheurs à fort potentiel.";
    case "full-auto":
      return "Veille continue auto-gérée et adaptation instantanée aux tendances.";
    default:
      return mode;
  }
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function buildCalendarSample(videoTypes: string[], cadence: number) {
  const baseDays = [
    "Lundi",
    "Mardi",
    "Mercredi",
    "Jeudi",
    "Vendredi",
    "Samedi",
    "Dimanche"
  ];
  const sanitizedCadence = clamp(cadence, 1, 5);
  const lines: string[] = [];
  let index = 0;
  baseDays.forEach((day) => {
    for (let slot = 0; slot < sanitizedCadence; slot += 1) {
      const pick = videoTypes[(index + slot) % videoTypes.length] ?? "Format libre";
      lines.push(`${day} ${slot + 1} — ${pick}`);
    }
    index += sanitizedCadence;
  });
  return lines.join("\n");
}
