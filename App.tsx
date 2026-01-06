
import React, { useState, useEffect } from 'react';
import { LEVELS } from './constants';
import Dashboard from './components/Dashboard';
import LevelCard from './components/LevelCard';

const App: React.FC = () => {
  const [completedAxioms, setCompletedAxioms] = useState<string[]>([]);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [activeLevel, setActiveLevel] = useState<number>(0);

  useEffect(() => {
    const savedProgress = localStorage.getItem('axioms_progress');
    const savedNotes = localStorage.getItem('axioms_notes');
    if (savedProgress) {
      try { setCompletedAxioms(JSON.parse(savedProgress)); } catch (e) { console.error(e); }
    }
    if (savedNotes) {
      try { setNotes(JSON.parse(savedNotes)); } catch (e) { console.error(e); }
    }

    // Intersection Observer to update active level on scroll
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = parseInt(entry.target.id.replace('level-', ''));
          setActiveLevel(id);
        }
      });
    }, { threshold: 0.2, rootMargin: '-10% 0px -70% 0px' });

    LEVELS.forEach(level => {
      const el = document.getElementById(`level-${level.id}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    localStorage.setItem('axioms_progress', JSON.stringify(completedAxioms));
  }, [completedAxioms]);

  useEffect(() => {
    localStorage.setItem('axioms_notes', JSON.stringify(notes));
  }, [notes]);

  const toggleAxiom = (id: string) => {
    setCompletedAxioms(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const saveNote = (id: string, note: string) => {
    setNotes(prev => ({ ...prev, [id]: note }));
  };

  const isLevelUnlocked = (levelIdx: number) => {
    if (levelIdx === 0) return true;
    const prevLevel = LEVELS[levelIdx - 1];
    return prevLevel.axioms.every(axiom => completedAxioms.includes(axiom.id));
  };

  const isLevelCompleted = (levelIdx: number) => {
    return LEVELS[levelIdx].axioms.every(axiom => completedAxioms.includes(axiom.id));
  };

  const scrollToLevel = (id: number) => {
    const el = document.getElementById(`level-${id}`);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#FCFCFC] selection:bg-gray-100 text-[#1A1A1A] overflow-x-hidden">
      {/* Mobile Sticky Level Nav */}
      <nav className="sticky top-0 z-50 bg-[#FCFCFC]/90 backdrop-blur-lg border-b border-gray-100 md:hidden">
        <div className="flex overflow-x-auto no-scrollbar py-4 px-4 gap-6 items-center">
          {LEVELS.map((level, idx) => (
            <button
              key={level.id}
              onClick={() => scrollToLevel(level.id)}
              disabled={!isLevelUnlocked(idx)}
              className={`whitespace-nowrap text-[10px] uppercase tracking-widest transition-all relative py-1 ${
                activeLevel === level.id 
                  ? 'text-anthracite font-bold' 
                  : isLevelUnlocked(idx) ? 'text-gray-400' : 'text-gray-200'
              }`}
            >
              {level.title}
              {activeLevel === level.id && (
                <span className="absolute -bottom-1 left-0 w-full h-px bg-anthracite"></span>
              )}
              {isLevelCompleted(idx) && (
                <span className="absolute -top-1 -right-2 w-1 h-1 bg-green-400 rounded-full"></span>
              )}
            </button>
          ))}
        </div>
      </nav>

      <header className="py-12 md:py-24 px-6 md:px-8 bg-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
             <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
             <span className="text-[9px] text-gray-400 uppercase tracking-widest font-sans">მონაცემები დაცულია ლოკალურად</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-serif font-bold tracking-tight text-anthracite mb-4 md:mb-6 leading-tight">
            ყოფიერების აქსიომები
          </h1>
          <div className="w-10 md:w-12 h-px bg-anthracite mx-auto mb-4 md:mb-6 opacity-30"></div>
          <p className="text-[10px] md:text-xs text-gray-400 uppercase tracking-[0.3em] md:tracking-[0.4em] font-sans">
            DIGITAL REPOSITORY OF WISDOM • კოდექსი
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 md:px-8 pb-32">
        <Dashboard completedAxioms={completedAxioms} notes={notes} />
        
        <div className="mt-16 md:mt-24 space-y-16 md:space-y-20">
          {LEVELS.map((level, idx) => (
            <div id={`level-${level.id}`} key={level.id} className="scroll-mt-24">
              <LevelCard 
                level={level} 
                isUnlocked={isLevelUnlocked(idx)}
                completedAxioms={completedAxioms}
                notes={notes}
                onToggleAxiom={toggleAxiom}
                onSaveNote={saveNote}
              />
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t border-gray-100 py-16 md:py-24 text-center px-6 mt-16 md:mt-20">
        <div className="max-w-md mx-auto">
          <p className="text-gray-400 font-light italic text-xs md:text-sm leading-relaxed px-4">
            "სამყარო არ არის შენს მიღმა. ის შენშია. ყველაფერი, რაც შენ გინდა, უკვე ხარ."
          </p>
          <div className="mt-8 flex flex-col items-center gap-4">
            <p className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-gray-300">
              WABI-SABI MINIMALISM • 2024
            </p>
            <button 
              onClick={() => {
                if(confirm("ნამდვილად გსურთ პროგრესის სრულად წაშლა?")) {
                  localStorage.clear();
                  window.location.reload();
                }
              }}
              className="text-[8px] text-gray-300 hover:text-red-300 uppercase tracking-widest transition-colors"
            >
              პროგრესის განულება
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
