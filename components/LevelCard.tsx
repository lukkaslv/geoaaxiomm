
import React, { useState } from 'react';
import { Level } from '../types';

interface LevelCardProps {
  level: Level;
  isUnlocked: boolean;
  completedAxioms: string[];
  notes: Record<string, string>;
  onToggleAxiom: (id: string) => void;
  onSaveNote: (id: string, note: string) => void;
}

const LevelCard: React.FC<LevelCardProps> = ({ 
  level, 
  isUnlocked, 
  completedAxioms,
  notes,
  onToggleAxiom,
  onSaveNote
}) => {
  const [expandedAxiom, setExpandedAxiom] = useState<string | null>(null);

  return (
    <div className={`mb-12 md:mb-20 transition-all duration-1000 ${!isUnlocked ? 'opacity-30 grayscale pointer-events-none' : 'opacity-100'}`}>
      <div className="flex items-center gap-4 md:gap-6 mb-6 md:mb-10 overflow-hidden">
        <div className="w-8 md:w-16 h-px bg-anthracite/10 flex-shrink-0"></div>
        <div className="flex items-baseline gap-2 md:gap-4 whitespace-nowrap">
          <span className="text-3xl md:text-5xl font-serif text-gray-200/50">{level.id}</span>
          <div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-anthracite leading-none">{level.title}</h2>
            <p className="text-[9px] md:text-xs uppercase tracking-[0.2em] md:tracking-[0.3em] text-gray-400 font-sans mt-1">{level.subtitle}</p>
          </div>
        </div>
        <div className="flex-1 h-px bg-anthracite/10"></div>
      </div>

      <div className="space-y-4 md:space-y-6">
        {level.axioms.map((axiom, idx) => {
          const axiomId = axiom.id;
          const isCompleted = completedAxioms.includes(axiomId);
          const isAxiomUnlocked = isUnlocked && (idx === 0 || completedAxioms.includes(level.axioms[idx - 1].id));
          const isExpanded = expandedAxiom === axiomId;

          return (
            <div 
              key={axiomId}
              className={`group border border-transparent transition-all duration-500 rounded-sm ${
                !isAxiomUnlocked ? 'opacity-40 grayscale' : 'hover:border-gray-100 bg-white shadow-[0_2px_15px_-3px_rgba(0,0,0,0.02)]'
              } ${isExpanded ? 'ring-1 ring-gray-100 shadow-md' : ''}`}
            >
              <div 
                className={`p-5 md:p-8 cursor-pointer`}
                onClick={() => isAxiomUnlocked && setExpandedAxiom(isExpanded ? null : axiomId)}
              >
                <div className="flex items-start gap-4 md:gap-6">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isAxiomUnlocked) onToggleAxiom(axiomId);
                    }}
                    className={`mt-1 w-5 h-5 md:w-6 md:h-6 rounded-full border flex-shrink-0 flex items-center justify-center transition-all duration-500 ${
                      isCompleted ? 'bg-anthracite border-anthracite text-white' : 'border-gray-200 group-hover:border-gray-400'
                    }`}
                  >
                    {isCompleted && <svg className="w-2.5 h-2.5 md:w-3 md:h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>}
                  </button>
                  
                  <div className="flex-1 overflow-hidden">
                    <div className="flex justify-between items-start md:items-center mb-2">
                      <h4 className="text-lg md:text-xl font-serif font-bold text-anthracite transition-colors pr-2 leading-snug">{axiom.title}</h4>
                      <div className="flex items-center gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity flex-shrink-0 pt-1 md:pt-0">
                         <span className="hidden md:inline text-[10px] text-gray-300 uppercase tracking-widest">{isExpanded ? 'დაკეცვა' : 'გაშლა'}</span>
                         <svg className={`w-3 h-3 text-gray-300 transform transition-transform ${isExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" strokeWidth="2" /></svg>
                      </div>
                    </div>
                    <p className="text-sm md:text-base text-gray-500 font-light leading-relaxed">{axiom.essence}</p>
                    
                    {/* Expanded Content */}
                    <div className={`overflow-hidden transition-all duration-700 ease-in-out ${isExpanded ? 'max-h-[1500px] mt-6 md:mt-8 opacity-100' : 'max-h-0 opacity-0'}`}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 pt-6 md:pt-8 border-t border-gray-50">
                        <section>
                          <h5 className="text-[9px] md:text-[10px] uppercase tracking-widest text-gray-400 mb-3 md:mb-4 font-bold">სიღრმე</h5>
                          <p className="text-sm md:text-base text-gray-700 leading-relaxed font-light italic">{axiom.depth}</p>
                        </section>
                        <section>
                          <h5 className="text-[9px] md:text-[10px] uppercase tracking-widest text-gray-400 mb-3 md:mb-4 font-bold">პრაქტიკა</h5>
                          <p className="text-sm md:text-base text-gray-700 leading-relaxed font-light">{axiom.practice}</p>
                        </section>
                      </div>
                      
                      <div className="mt-8 md:mt-10 pt-6 md:pt-8 border-t border-gray-50">
                        <h5 className="text-[9px] md:text-[10px] uppercase tracking-widest text-gray-400 mb-3 md:mb-4 font-bold">თქვენი ჩანაწერი</h5>
                        <textarea
                          onClick={(e) => e.stopPropagation()}
                          placeholder="დაწერეთ თქვენი ფიქრები ან დაკვირვებები ამ აქსიომაზე..."
                          className="w-full p-4 md:p-6 bg-gray-50/50 border-none rounded-sm font-sans text-sm focus:ring-1 focus:ring-anthracite/10 transition-all min-h-[140px] md:min-h-[120px] resize-none"
                          value={notes[axiomId] || ''}
                          onChange={(e) => onSaveNote(axiomId, e.target.value)}
                        />
                        <div className="flex flex-col md:flex-row justify-end items-center mt-6 gap-4">
                          <button 
                             onClick={(e) => { e.stopPropagation(); onToggleAxiom(axiomId); }}
                             className={`w-full md:w-auto px-8 py-3 md:py-2 text-[10px] uppercase tracking-widest transition-all ${isCompleted ? 'bg-gray-100 text-gray-500' : 'bg-anthracite text-white hover:bg-black'}`}
                          >
                            {isCompleted ? 'შესწავლილია' : 'დავასრულე პრაქტიკა'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {!isAxiomUnlocked && (
                     <div className="mt-1 opacity-20 flex-shrink-0">
                        <svg className="w-4 h-4 md:w-5 md:h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" strokeWidth="1.5" /></svg>
                     </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LevelCard;
