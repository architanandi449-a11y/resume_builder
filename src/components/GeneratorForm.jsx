import { useState, forwardRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wand2, RotateCcw, AlertCircle } from "lucide-react";
import GlassCard from "./GlassCard";
import GeneratingIndicator from "./GeneratingIndicator";
import ResultsPanel from "./ResultsPanel";
import { generateBullets } from "../utils/bulletGenerator";

const LIMITS = {
  projectName: 70,
  technologies: 140,
  description: 380,
  contribution: 280,
};

const EMPTY_FORM = { projectName: "", technologies: "", description: "", contribution: "" };

/** A labeled input/textarea with a step eyebrow and live character counter. */
function Field({ step, label, name, value, onChange, limit, placeholder, textarea, rows }) {
  const count = value.length;
  const nearLimit = count > limit * 0.9;

  const sharedProps = {
    id: name,
    name,
    value,
    onChange: (e) => onChange(name, e.target.value.slice(0, limit)),
    placeholder,
    maxLength: limit,
    className: "field-input resize-none",
  };

  return (
    <div>
      <label htmlFor={name} className="field-label">
        <span className="flex items-center gap-2">
          <span className="font-mono text-[11px] text-brass-400">{step}</span>
          {label}
        </span>
        <span className={`font-mono text-[11px] ${nearLimit ? "text-brass-400" : "text-paper-500"}`}>
          {count}/{limit}
        </span>
      </label>
      {textarea ? (
        <textarea rows={rows || 3} {...sharedProps} />
      ) : (
        <input type="text" {...sharedProps} />
      )}
    </div>
  );
}

const GeneratorForm = forwardRef(function GeneratorForm(_, ref) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle"); // idle | loading | done
  const [bullets, setBullets] = useState([]);
  const [showValidation, setShowValidation] = useState(false);

  const handleChange = (name, value) => setForm((f) => ({ ...f, [name]: value }));

  const isValid = form.projectName.trim() && form.technologies.trim() && form.description.trim();

  const handleGenerate = () => {
    if (!isValid) {
      setShowValidation(true);
      return;
    }
    setShowValidation(false);
    setStatus("loading");
    setBullets([]);

    // Simulated "thinking" delay — the generation itself is instant and local.
    setTimeout(() => {
      const result = generateBullets(form);
      setBullets(result);
      setStatus("done");
    }, 900);
  };

  const handleClear = () => {
    setForm(EMPTY_FORM);
    setBullets([]);
    setStatus("idle");
    setShowValidation(false);
  };

  return (
    <section ref={ref} id="generator" className="relative px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <h2 className="font-display text-3xl text-paper-100 sm:text-4xl">
            Tell it what you built
          </h2>
          <p className="mt-3 font-body text-paper-400">
            Four short fields. Plain language is fine — the phrasing is our job.
          </p>
        </motion.div>

        <GlassCard className="p-6 sm:p-8">
          <div className="flex flex-col gap-6">
            <Field
              step="01"
              label="Project name"
              name="projectName"
              value={form.projectName}
              onChange={handleChange}
              limit={LIMITS.projectName}
              placeholder="e.g. Movie Explorer"
            />
            <Field
              step="02"
              label="Technologies used"
              name="technologies"
              value={form.technologies}
              onChange={handleChange}
              limit={LIMITS.technologies}
              placeholder="e.g. React, TMDB API, Tailwind CSS"
            />
            <Field
              step="03"
              label="Describe what you built"
              name="description"
              value={form.description}
              onChange={handleChange}
              limit={LIMITS.description}
              placeholder="e.g. A web app where users can search movies and see ratings, cast, and trailers in real time"
              textarea
              rows={3}
            />
            <Field
              step="04"
              label="Your contribution"
              name="contribution"
              value={form.contribution}
              onChange={handleChange}
              limit={LIMITS.contribution}
              placeholder="e.g. Built the entire frontend solo and connected it to the movie API"
              textarea
              rows={2}
            />
          </div>

          <AnimatePresence>
            {showValidation && !isValid && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-5 flex items-center gap-2 rounded-lg border border-red-400/25 bg-red-400/[0.06] px-4 py-3 font-body text-[13.5px] text-red-300"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                Fill in project name, technologies, and description to generate bullets.
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
            <button onClick={handleClear} className="btn-secondary">
              <RotateCcw className="h-4 w-4" />
              Clear form
            </button>
            <button
              onClick={handleGenerate}
              disabled={status === "loading"}
              className="btn-primary sm:ml-auto"
            >
              <Wand2 className="h-4 w-4" />
              {status === "done" ? "Regenerate bullets" : "Generate bullets"}
            </button>
          </div>
        </GlassCard>

        <div className="mt-6">
          <AnimatePresence mode="wait">
            {status === "loading" && (
              <motion.div key="loading" exit={{ opacity: 0 }}>
                <GeneratingIndicator />
              </motion.div>
            )}
            {status === "done" && (
              <ResultsPanel key="results" bullets={bullets} projectName={form.projectName} />
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
});

export default GeneratorForm;
