import { FormEvent, useState } from 'react';
import { useCharacters } from '../context/CharacterContext';
import type { NewCharacter } from '../types';

const createDefaultCharacter = (): NewCharacter => ({
  name: '',
  profession: '',
  culture: '',
  age: 25,
  strength: 10,
  dexterity: 10,
  intellect: 10,
  willpower: 10,
  description: '',
  skills: [],
});

export function CharacterCreator() {
  const { createCharacter } = useCharacters();
  const [form, setForm] = useState<NewCharacter>(() => createDefaultCharacter());

  const resetForm = () => setForm(createDefaultCharacter());

  const handleChange = (event: FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const target = event.currentTarget;
    const isNumberField = target instanceof HTMLInputElement && target.type === 'number';
    const value = isNumberField ? Number(target.value) : target.value;

    setForm((prev) => ({
      ...prev,
      [target.name]: value,
    }));
  };

  const handleSkillsChange = (event: FormEvent<HTMLTextAreaElement>) => {
    const raw = event.currentTarget.value;
    setForm((prev) => ({
      ...prev,
      skills: raw
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name.trim()) {
      return;
    }

    createCharacter(form);
    resetForm();
  };

  return (
    <div className="panel">
      <div className="section-title">
        <h2>New Character</h2>
        <span>Create</span>
      </div>
      <form className="stack" onSubmit={handleSubmit}>
        <label className="field">
          <span>Name</span>
          <input
            name="name"
            value={form.name}
            onInput={handleChange}
            placeholder="Marius of Trilus"
            required
          />
        </label>
        <label className="field">
          <span>Profession</span>
          <input
            name="profession"
            value={form.profession}
            onInput={handleChange}
            placeholder="Rune Priest"
          />
        </label>
        <label className="field">
          <span>Culture</span>
          <input
            name="culture"
            value={form.culture}
            onInput={handleChange}
            placeholder="Skandic"
          />
        </label>
        <div className="grid">
          <label className="field">
            <span>Age</span>
            <input name="age" type="number" min={0} value={form.age} onInput={handleChange} />
          </label>
          <label className="field">
            <span>STR</span>
            <input
              name="strength"
              type="number"
              min={1}
              value={form.strength}
              onInput={handleChange}
            />
          </label>
          <label className="field">
            <span>DEX</span>
            <input
              name="dexterity"
              type="number"
              min={1}
              value={form.dexterity}
              onInput={handleChange}
            />
          </label>
          <label className="field">
            <span>INT</span>
            <input
              name="intellect"
              type="number"
              min={1}
              value={form.intellect}
              onInput={handleChange}
            />
          </label>
          <label className="field">
            <span>WIL</span>
            <input
              name="willpower"
              type="number"
              min={1}
              value={form.willpower}
              onInput={handleChange}
            />
          </label>
        </div>
        <label className="field">
          <span>Description</span>
          <textarea
            name="description"
            value={form.description}
            onInput={handleChange}
            placeholder="A veteran of countless skirmishes..."
            rows={3}
          />
        </label>
        <label className="field">
          <span>Skills (one per line)</span>
          <textarea
            name="skills"
            value={form.skills.join('\n')}
            onInput={handleSkillsChange}
            placeholder={['Combat Style (Sword and Shield)', 'Endurance 55%', 'Lore (Theology) 65%'].join(
              '\n'
            )}
            rows={4}
          />
        </label>
        <button type="submit" className="button">
          Add Character
        </button>
      </form>
    </div>
  );
}
