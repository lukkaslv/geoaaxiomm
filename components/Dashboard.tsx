
import React, { useState } from 'react';
import { LEVELS } from '../constants';

interface DashboardProps {
  completedAxioms: string[];
  notes: Record<string, string>;
}

const Dashboard: React.FC<DashboardProps> = ({ completedAxioms, notes }) => {
  const [showChronicle, setShowChronicle] = useState(false);
  
  const totalAxioms = LEVELS.length * 5;
  const progress = Math.round((completedAxioms.length / totalAxioms) * 100);

  // Get all axioms with notes or completions
  const insights = LEVELS.flatMap(level => 
    level.axioms
      .filter(axiom => notes[axiom.id]?.trim() || completedAxioms.includes(axiom.id))
      .map(axiom => ({
        levelTitle: level.title,
        levelId: level.id,
        axiomTitle: axiom.title,
        note: notes[axiom.id],
        isCompleted: completedAxioms.includes(axiom.id)
      }))
  );

  return (
    <div className="space-y-6">
      <div className="bg-[#FCFCFC] p-6 md:p-8 border border-anthracite/5 rounded-sm shadow-sm transition-all duration-700">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-anthracite mb-2 md:mb-3">თქვენი მოგზაურობა</h2>
            <p className="text-xs md:text-sm text-gray-500 font-sans italic max-w-md leading-relaxed px-2 md:px-0">
              თვითშემეცნება არ არის მიზანი, ის არის ყოველდღიური ყოფნის ხარისხი. 
              თითოეული გაცნობიერებული აქსიომა თქვენს შინაგან სამყაროს აფართოებს.
            </p>
          </div>
          <div className="relative flex items-center justify-center w-24 h-24 md:w-28 md:h-28 flex-shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="50%"
                cy="50%"
                r="45%"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="transparent"
                className="text-gray-100"
              />
              <circle
                cx="50%"
                cy="50%"
                r="45%"
                stroke="currentColor"
                strokeWidth="2"
                fill="transparent"
                strokeDasharray="283"
                strokeDashoffset={283 - (283 * progress) / 100}
                className="text-anthracite transition-all duration-1000 ease-out"
                style={{ strokeDasharray: '283%' }}
              />
            </svg>
            <div className="absolute flex flex-col items-center">
               <span className="text-xl md:text-2xl font-serif font-light">{progress}%</span>
               <span className="text-[7px] md:text-[8px] uppercase tracking-widest text-gray-400">სისრულე</span>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mt-8 md:mt-10 pt-6 md:pt-8 border-t border-gray-100">
          <div className="text-center">
            <p className="text-[8px] md:text-[9px] text-gray-400 uppercase tracking-widest mb-1">გაცნობიერებული</p>
            <p className="text-lg md:text-xl font-serif text-anthracite">{completedAxioms.length}</p>
          </div>
          <div className="text-center">
            <p className="text-[8px] md:text-[9px] text-gray-400 uppercase tracking-widest mb-1">ინსაითები</p>
            <p className="text-lg md:text-xl font-serif text-anthracite">{Object.keys(notes).filter(k => notes[k]?.trim()).length}</p>
          </div>
          <div className="text-center col-span-2 md:col-span-1 border-t md:border-t-0 pt-4 md:pt-0">
            <button 
              onClick={() => setShowChronicle(!showChronicle)}
              className="w-full h-full flex flex-col items-center justify-center group"
            >
              <p className="text-[8px] md:text-[9px] text-gray-400 uppercase tracking-widest mb-1 group-hover:text-anthracite transition-colors">პერსონალური კოდექსი</p>
              <p className="text-sm md:text-base font-serif text-anthracite underline decoration-anthracite/10 underline-offset-4 group-hover:decoration-anthracite transition-all">
                {showChronicle ? 'დახურვა' : 'გახსნა'}
              </p>
            </button>
          </div>
        </div>
      </div>

      {/* Chronicle Section */}
      <div className={`overflow-hidden transition-all duration-700 ease-in-out ${showChronicle ? 'max-h-[5000px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-white border border-gray-100 p-6 md:p-10 rounded-sm shadow-sm space-y-12">
          <div className="text-center border-b border-gray-50 pb-8">
            <h3 className="text-2xl md:text-3xl font-serif text-anthracite mb-2">გაცნობიერების ხრონიკა</h3>
            <p className="text-[10px] uppercase tracking-[0.3em] text-gray-300">პერსონალური არქივი • CHRONICLE OF BEING</p>
          </div>

          {insights.length === 0 ? (
            <div className="py-20 text-center space-y-4">
              <div className="w-8 h-px bg-gray-100 mx-auto"></div>
              <p className="text-gray-300 font-serif italic text-sm">არქივი ივსება თქვენი მოგზაურობის კვალდაკვალ...</p>
              <p className="text-[8px] uppercase tracking-widest text-gray-200">დაამატეთ ჩანაწერები აქსიომებში</p>
            </div>
          ) : (
            <div className="space-y-10">
              {insights.map((insight, idx) => (
                <div key={idx} className="group animate-in fade-in slide-in-from-bottom-2 duration-700">
                  <div className="flex flex-col md:flex-row gap-4 md:gap-10">
                    <div className="md:w-1/4 flex-shrink-0">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-[10px] font-serif text-gray-200">L-{insight.levelId}</span>
                        <div className="h-px flex-1 bg-gray-50"></div>
                      </div>
                      <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold leading-tight">
                        {insight.axiomTitle}
                      </p>
                      {insight.isCompleted && (
                        <span className="inline-block mt-2 text-[8px] uppercase tracking-widest text-green-400/70 border border-green-100 px-2 py-0.5 rounded-full">
                          დადასტურებულია
                        </span>
                      )}
                    </div>
                    <div className="flex-1 md:border-l md:border-gray-50 md:pl-10">
                      {insight.note ? (
                        <div className="space-y-4">
                          <h4 className="text-[9px] uppercase tracking-widest text-gray-300 font-bold">გონების ხმა</h4>
                          <p className="text-gray-700 font-light leading-relaxed italic border-l-2 border-gray-50 pl-6 py-1">
                            {insight.note}
                          </p>
                        </div>
                      ) : (
                        <p className="text-gray-300 text-xs font-serif italic">აქსიომა შესწავლილია კომენტარის გარეშე</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="pt-10 border-t border-gray-50 text-center">
             <p className="text-[9px] uppercase tracking-[0.2em] text-gray-300 italic">
               ყოველი სიტყვა არის ნაბიჯი შინისაკენ
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
