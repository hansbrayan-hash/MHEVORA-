// Utilisation réelle de l'application (profil de démonstration fictif, navigateur séparé) avant capture.
const { chromium } = require('playwright');
const QUIZ = {
  'quiz-maths-suites-1': [['arithmétique de raison 3'], ['0'], ['si P(n) est vraie, alors P(n + 1) est vraie'], ['reste valable si l’hérédité est juste'], ['converge']],
  'quiz-chimie-acide-base-1': [['7'], ['Ca × Va = Cb × Vbe'], ['0,075 mol/L'], ['au niveau du bas du ménisque'], ['le saut de pH (méthode des tangentes)']],
  'quiz-physique-cinematique-1': [['v(t) = a·t + v₀'], ['x(t) = a·t² + x₀'], ['10 m/s'], ['v² − v₀² = 2a(x − x₀)']],
  'quiz-philo-methode-1': [['la question qui fait apparaître la difficulté du sujet'], ['thèse, antithèse, dépassement'], ['amener le sujet, poser la problématique, annoncer le plan']],
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const ctx = await chromium.launchPersistentContext(process.argv[2], { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  const p = ctx.pages()[0] ?? (await ctx.newPage());
  await p.goto('http://localhost:8091/', { waitUntil: 'networkidle', timeout: 180000 }); await wait(12000);
  for (const [id, answers] of Object.entries(QUIZ)) {
    await p.goto('http://localhost:8091/entrainement/' + id, { waitUntil: 'networkidle' }); await wait(3000);
    for (const [a] of answers) {
      await wait(4000 + Math.random() * 5000); // temps de lecture
      await p.locator(`[aria-label="${a}"]`).first().click();
      await wait(2500 + Math.random() * 2000);
      await p.getByText(/Question suivante|Voir le bilan/).first().click();
    }
    await wait(3000);
    console.log(id, (await p.innerText('body')).replace(/\s+/g, ' ').match(/\d+ bonnes? réponses? sur \d+/)?.[0]);
  }
  await p.goto('http://localhost:8091/', { waitUntil: 'networkidle' }); await wait(12000);
  console.log((await p.innerText('body')).replace(/\s+/g, ' ').slice(0, 400));
  await ctx.close();
})();
