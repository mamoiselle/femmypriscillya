/* doremi © 2026 My Little Studio. PolyForm Noncommercial 1.0.0, voir LICENSE.
 * Révision ciblée : leçons 8 à 10 d'une méthode de formation musicale (notes graves en clé de fa,
 * lecture sur deux portées). Visible seulement après avoir ouvert doremi avec ?revision dans l'adresse ;
 * ?revision=off la cache de nouveau. Textes en français seulement (affichés dans toutes les langues).
 */
window.DOREMI_REVISION = {
  group: 'Révision, leçons 8 à 10',
  // Les notes répétées dans une liste sortent plus souvent (les nouvelles notes Ré et Do graves)
  levels: [
    {
      id: 101, badge: 'R1', group: 'revision',
      pools: [{ clef: 'fa', steps: [14, 14, 14, 15, 15, 15, 16, 16, 17, 17, 18, 19, 20, 21, 22, 23, 24] }],
      title: 'Les graves de la clé de fa',
      tip: 'Fa, Mi, Ré et Do sous la clé de fa. Le Do grave est sur la 2e ligne supplémentaire.'
    },
    {
      id: 102, badge: 'R2', group: 'revision', grand: true,
      pools: [{ clef: 'sol', steps: [26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 41, 42, 42] },
              { clef: 'fa', steps: [14, 14, 15, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30] }],
      title: 'Lecture régulière, deux portées',
      tip: 'Les notes passent d’une clé à l’autre, du Do grave au Do aigu. Pars du Do le plus proche.'
    },
    {
      id: 103, badge: 'R3', group: 'revision', grand: true, chrono: true,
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
        body: '<p>D’une ligne à la suivante, on saute une note. Depuis le Do grave, Do, Mi, Sol, Si, Ré.</p><p>En lecture régulière, regarde avant de lire où la musique passe d’une clé à l’autre.</p>'
      }
    ]
  }
};
