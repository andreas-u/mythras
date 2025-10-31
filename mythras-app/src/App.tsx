import { CharacterCreator } from './components/CharacterCreator';
import { CharacterList } from './components/CharacterList';
import { CharacterSheet } from './components/CharacterSheet';
import { CharacterProvider } from './context/CharacterContext';
import './App.css';

function App() {
  return (
    <CharacterProvider>
      <div className="app">
        <header className="app__header">
          <h1>Mythras Character Manager</h1>
          <p className="app__subtitle">
            Track, review, and update your adventurers&apos; sheets with a lightweight
            local tool.
          </p>
        </header>
        <main className="app__main">
          <section className="app__sidebar">
            <CharacterCreator />
            <CharacterList />
          </section>
          <section className="app__content">
            <CharacterSheet />
          </section>
        </main>
      </div>
    </CharacterProvider>
  );
}

export default App;
