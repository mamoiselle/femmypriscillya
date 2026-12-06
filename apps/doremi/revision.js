/* doremi © 2026 My Little Studio. PolyForm Noncommercial 1.0.0, voir LICENSE.
 * Révision ciblée : leçons 8 à 10 d'une méthode de formation musicale (notes graves en clé de fa,
 * lecture groupée et régulière sur deux portées, accords de 5, de 6 et de 6/4).
 * Les exercices sont créés au hasard par doremi : ils reprennent les notes et les compétences des leçons,
 * pas les exercices du livre.
 * Visible seulement après avoir ouvert doremi avec ?revision dans l'adresse ; ?revision=off la cache de nouveau.
 * Textes en français seulement (affichés dans toutes les langues).
 */
window.DOREMI_REVISION = {
  group: 'Révision, leçons 8 à 10',
  levels: [
    {
      // Les notes répétées dans la liste sortent plus souvent (les nouvelles notes Ré et Do graves)
      id: 101, badge: 'R1', group: 'revision',
      pools: [{ clef: 'fa', steps: [14, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 20, 21, 22, 23, 24] }],
      title: 'Les graves de la clé de fa',
      tip: 'Fa, Mi, Ré et Do sous la clé de fa. Le Do grave est sur la 2e ligne supplémentaire.'
    },
    {
      // Lecture groupée et régulière : 6 notes à la suite, d'une portée à l'autre, du Do grave au Do aigu
      id: 102, badge: 'R2', group: 'revision', grand: true, seq: 'melody', count: 24,
      pools: [{ clef: 'sol', steps: [26, 28, 30, 32, 34, 36, 38, 40, 42] }, { clef: 'fa', steps: [14, 16, 18, 20, 22, 24, 26, 28, 30] }],
      title: 'Lecture groupée',
      tip: 'Lis les 6 notes à la suite, de gauche à droite, sans t’arrêter. Tu peux les dire une par une ou d’un seul souffle.'
    },
    {
      // Accords de 5, de 6 et de 6/4, à lire de bas en haut
      id: 103, badge: 'R3', group: 'revision', wide: true, seq: 'chord', count: 24,
      pools: [{ clef: 'sol', steps: [28, 30, 32, 34, 36, 38, 40] }, { clef: 'fa', steps: [16, 18, 20, 22, 24, 26, 28] }],
      title: 'Les accords',
      tip: 'Lis les 3 notes de bas en haut. Sur trois lignes ou trois interlignes qui se suivent, c’est un accord de 5.'
    },
    {
      id: 104, badge: 'R4', group: 'revision', grand: true, chrono: true,
      pools: [{ clef: 'sol', steps: [26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 41, 42, 42] },
              { clef: 'fa', steps: [14, 14, 15, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30] }],
      title: 'Chrono révision',
      tip: (s, p) => `${s} secondes avec les notes des leçons 8 à 10. Chaque erreur coûte ${p} secondes.`
    }
  ],
  lesson: {
    id: 101, badge: 'R', color: 'pink', practice: 101,
    figures: [
      {
        type: 'staff', clef: 'fa', notes: [
          { clef: 'fa', step: 17, label: true, col: 0 },
          { clef: 'fa', step: 16, label: true, col: 1 },
          { clef: 'fa', step: 15, label: true, tone: 'pink', col: 2 },
          { clef: 'fa', step: 14, label: true, tone: 'pink', col: 3 }
        ]
      },
      {
        type: 'staff', grand: true, notes: [
          { clef: 'fa', step: 14, label: true, tone: 'pink', col: 0 },
          { clef: 'sol', step: 28, label: '@midC', tone: 'pink', col: 1 },
          { clef: 'sol', step: 42, label: true, tone: 'pink', col: 2 }
        ]
      },
      {
        type: 'staff', clef: 'fa', notes: [
          { clef: 'fa', step: 14, label: true, tone: 'pink', col: 0 },
          { clef: 'fa', step: 16, label: true, col: 1 },
          { clef: 'fa', step: 18, label: true, col: 2 },
          { clef: 'fa', step: 20, label: true, col: 3 },
          { clef: 'fa', step: 22, label: true, col: 4 }
        ]
      },
      {
        // Accord de 5 sur trois lignes (Sol Si Ré), puis sur trois interlignes (Fa La Do)
        type: 'staff', clef: 'sol', notes: [
          { clef: 'sol', step: 32, tone: 'orange', col: 0 }, { clef: 'sol', step: 34, tone: 'orange', col: 0 }, { clef: 'sol', step: 36, tone: 'orange', col: 0 },
          { clef: 'sol', step: 31, tone: 'yellow', col: 1 }, { clef: 'sol', step: 33, tone: 'yellow', col: 1 }, { clef: 'sol', step: 35, tone: 'yellow', col: 1 }
        ]
      },
      {
        // Do Mi Sol : accord de 5, puis de 6 (Mi Sol Do), puis de 6/4 (Sol Do Mi)
        type: 'staff', clef: 'sol', notes: [
          { clef: 'sol', step: 28, tone: 'orange', col: 0 }, { clef: 'sol', step: 30, tone: 'orange', col: 0 }, { clef: 'sol', step: 32, tone: 'orange', col: 0 },
          { clef: 'sol', step: 30, tone: 'yellow', col: 1 }, { clef: 'sol', step: 32, tone: 'yellow', col: 1 }, { clef: 'sol', step: 35, tone: 'yellow', col: 1 },
          { clef: 'sol', step: 32, tone: 'pink', col: 2 }, { clef: 'sol', step: 35, tone: 'pink', col: 2 }, { clef: 'sol', step: 37, tone: 'pink', col: 2 }
        ]
      }
    ],
    title: 'Révision, leçons 8 à 10',
    slides: [
      {
        title: 'Deux nouvelles notes graves',
        body: '<p>Sous la clé de fa, la musique descend plus bas. Juste sous la portée, c’est Fa. Sur la 1re ligne supplémentaire, c’est Mi.</p><p>Leçon 9, le <strong>Ré</strong>, juste sous cette ligne. Leçon 10, le <strong>Do</strong>, sur la 2e ligne supplémentaire.</p>'
      },
      {
        title: 'Trois Do pour se repérer',
        body: '<p>Le Do grave est à 2 lignes sous la clé de fa. Le Do central est sur la petite ligne entre les deux portées. Le Do aigu est à 2 lignes au-dessus de la clé de sol.</p><p>Le Do grave et le Do aigu sont en miroir. Pars du Do le plus proche, puis compte.</p>'
      },
      {
        title: 'Lire plus vite, de ligne en ligne',
        body: '<p>D’une ligne à la suivante, on saute une note. Depuis le Do grave, Do, Mi, Sol, Si, Ré.</p><p>En lecture groupée, ne t’arrête pas à chaque note. Regarde le chemin des notes, et avant de lire, où la musique passe d’une clé à l’autre.</p>'
      },
      {
        title: 'Lire un accord',
        body: '<p>Un accord, ce sont plusieurs notes jouées ensemble, écrites l’une au-dessus de l’autre. On le lit <strong>de bas en haut</strong>.</p><p>Quand les trois notes sont sur trois lignes, ou dans trois interlignes, qui se suivent, c’est un <strong>accord de 5</strong>. On saute une note à chaque fois, comme Sol, Si, Ré.</p>'
      },
      {
        title: 'Accords de 6 et de 6/4',
        body: '<p>Si une note change de famille (une ligne parmi des interlignes, ou l’inverse), l’accord est <strong>renversé</strong>. Il y a alors un écart plus grand entre deux notes.</p><p>Écart plus grand en haut, c’est un <strong>accord de 6</strong> (Mi, Sol, Do). Écart plus grand en bas, c’est un <strong>accord de 6/4</strong> (Sol, Do, Mi). Dans les deux cas, lis de bas en haut.</p>'
      }
    ]
  }
};
