import { useCharacters } from '../context/CharacterContext';

export function CharacterList() {
  const { characters, selectedCharacter, selectCharacter, removeCharacter } = useCharacters();

  if (characters.length === 0) {
    return (
      <div className="panel">
        <div className="section-title">
          <h2>Characters</h2>
          <span>None</span>
        </div>
        <p className="empty-state">Add your first Mythras hero using the form above.</p>
      </div>
    );
  }

  return (
    <div className="panel">
      <div className="section-title">
        <h2>Characters</h2>
        <span>{characters.length} total</span>
      </div>
      <ul className="list">
        {characters.map((character) => {
          const isSelected = selectedCharacter?.id === character.id;
          return (
            <li key={character.id} className={`list__item ${isSelected ? 'is-selected' : ''}`}>
              <button
                type="button"
                className="list__select"
                onClick={() => selectCharacter(character.id)}
              >
                <strong>{character.name}</strong>
                <span>{character.profession || 'Unassigned'}</span>
              </button>
              <button
                type="button"
                className="button button--ghost"
                onClick={() => removeCharacter(character.id)}
              >
                Remove
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
