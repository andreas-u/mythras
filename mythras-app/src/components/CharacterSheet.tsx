import { FormEvent, useEffect, useState } from 'react';
import { useCharacters } from '../context/CharacterContext';
import type { Character } from '../types';

const abilityFields: Array<{ key: keyof Character; label: string }> = [
  { key: 'strength', label: 'STR' },
  { key: 'dexterity', label: 'DEX' },
  { key: 'intellect', label: 'INT' },
  { key: 'willpower', label: 'WIL' },
];

export function CharacterSheet() {
  const { selectedCharacter, updateCharacter, selectCharacter } = useCharacters();
  const [draft, setDraft] = useState<Character | null>(selectedCharacter);

  useEffect(() => {
    setDraft(selectedCharacter);
  }, [selectedCharacter]);

  if (!draft) {
    return (
      <div>
        <div className="section-title">
          <h2>Character Sheet</h2>
          <span>Preview</span>
        </div>
        <div className="empty-state">
          Choose a character from the left to review their full sheet or create someone new.
        </div>
      </div>
    );
  }

  const commitChanges = (changes: Partial<Character>) => {
    setDraft((previous) => (previous ? { ...previous, ...changes } : previous));
    if (!draft) {
      return;
    }
    updateCharacter(draft.id, changes);
  };

  const handleChange = (event: FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const target = event.currentTarget;
    const isNumberField = target instanceof HTMLInputElement && target.type === 'number';
    const value = isNumberField ? Number(target.value) : target.value;
    commitChanges({ [target.name]: value } as Partial<Character>);
  };

  const handleSkillsChange = (event: FormEvent<HTMLTextAreaElement>) => {
    const skills = event.currentTarget.value
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    commitChanges({ skills });
  };

  return (
    <div className="sheet">
      <div className="sheet__header">
        <div>
          <h2>{draft.name}</h2>
          <p>
            {draft.profession || 'Unassigned Profession'} · {draft.culture || 'Unclaimed Culture'}
          </p>
          <div className="badge">Age {draft.age}</div>
        </div>
        <button type="button" className="button button--ghost" onClick={() => selectCharacter(null)}>
          Deselect
        </button>
      </div>

      <section className="sheet__section">
        <h3>Identity</h3>
        <div className="grid grid--two">
          <label className="field">
            <span>Name</span>
            <input name="name" value={draft.name} onInput={handleChange} />
          </label>
          <label className="field">
            <span>Profession</span>
            <input name="profession" value={draft.profession} onInput={handleChange} />
          </label>
          <label className="field">
            <span>Culture</span>
            <input name="culture" value={draft.culture} onInput={handleChange} />
          </label>
          <label className="field">
            <span>Age</span>
            <input name="age" type="number" min={0} value={draft.age} onInput={handleChange} />
          </label>
        </div>
      </section>

      <section className="sheet__section">
        <h3>Core Attributes</h3>
        <div className="grid grid--abilities">
          {abilityFields.map(({ key, label }) => (
            <label key={key} className="field field--center">
              <span>{label}</span>
              <input
                name={key}
                type="number"
                min={1}
                value={draft[key] as number}
                onInput={handleChange}
              />
            </label>
          ))}
        </div>
      </section>

      <section className="sheet__section">
        <h3>Description</h3>
        <textarea
          name="description"
          value={draft.description}
          onInput={handleChange}
          rows={4}
          placeholder="Enter notable history, personality, and distinguishing features."
        />
      </section>

      <section className="sheet__section">
        <h3>Skills</h3>
        <textarea
          name="skills"
          value={draft.skills.join('\n')}
          onInput={handleSkillsChange}
          rows={6}
          placeholder={["Combat Style (Sword and Shield) 65%", 'Endurance 55%', 'Insight 40%'].join('\n')}
        />
      </section>
    </div>
  );
}
