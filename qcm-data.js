// Données QCM / Vrai-Faux - Le Réflexe Prépa
// Format: { chapitreNum: { title, questions: [ {type:'qcm'|'vf', question, choices?, answer, explanation} ] } }
window.QCM_DATA = {
  1: {
    title: "Intégrales généralisées",
    questions: [
      {
        type: "vf",
        question: "Si $f$ est positive et continue par morceaux sur $[a,+\\infty[$, alors $\\int_a^{+\\infty} f(t)\\,dt$ converge si et seulement si $x \\mapsto \\int_a^x f(t)\\,dt$ est majorée.",
        answer: true,
        explanation: "Vrai. Pour une fonction positive, $H(x)=\\int_a^x f(t)\\,dt$ est croissante. Elle admet donc une limite finie en $+\\infty$ si et seulement si elle est majorée."
      },
      {
        type: "qcm",
        question: "L'intégrale de Riemann $\\int_1^{+\\infty} \\frac{1}{t^{\\alpha}}\\,dt$ converge si et seulement si :",
        choices: [
          "$\\alpha < 1$",
          "$\\alpha = 1$",
          "$\\alpha \\ge 1$",
          "$\\alpha > 1$"
        ],
        answer: 3,
        explanation: "En $+\\infty$, le critère de Riemann donne la convergence si et seulement si $\\alpha > 1$."
      },
      {
        type: "qcm",
        question: "L'intégrale $\\int_0^{1} \\frac{1}{t^{\\alpha}}\\,dt$ converge si et seulement si :",
        choices: [
          "$\\alpha < 1$",
          "$\\alpha \\le 1$",
          "$\\alpha = 1$",
          "$\\alpha > 1$"
        ],
        answer: 0,
        explanation: "En une borne finie (ici $0$), le critère de Riemann est inversé : convergence si et seulement si $\\alpha < 1$."
      },
      {
        type: "qcm",
        question: "Quelle est la nature de l'intégrale $\\int_1^{+\\infty} \\frac{1}{\\sqrt{t}}\\,dt$ ?",
        choices: [
          "Convergente, car $\\alpha = 2 > 1$",
          "Divergente, car $\\alpha = 1/2 \\le 1$",
          "Convergente, car $\\alpha = 1/2 < 1$",
          "Divergente, car $\\alpha = 2 > 1$"
        ],
        answer: 1,
        explanation: "On a $\\frac{1}{\\sqrt{t}}=\\frac{1}{t^{1/2}}$ avec $\\alpha=1/2$. En $+\\infty$, l'intégrale de Riemann diverge lorsque $\\alpha \\le 1$."
      },
      {
        type: "vf",
        question: "L'intégrale $\\int_0^{1} \\frac{1}{\\sqrt{t}}\\,dt$ est convergente.",
        answer: true,
        explanation: "Vrai. Ici $\\alpha=1/2 < 1$, donc l'intégrale de Riemann en $0$ converge."
      },
      {
        type: "qcm",
        question: "On considère $f(t)=\\frac{1}{t^2+t}$ sur $[1,+\\infty[$. Quel argument du cours donne la convergence de $\\int_1^{+\\infty} f(t)\\,dt$ ?",
        choices: [
          "$f(t) \\sim_{+\\infty} \\frac{1}{t}$ et $\\int_1^{+\\infty} \\frac{dt}{t}$ converge",
          "$f$ est prolongeable par continuité en $1$",
          "$f(t) \\sim_{+\\infty} \\frac{1}{t^2}$ et $\\int_1^{+\\infty} \\frac{dt}{t^2}$ converge",
          "$f(t) \\le \\frac{1}{t}$ donc l'intégrale converge"
        
        ],
        answer: 2,
        explanation: "On a $f(t)=\\frac{1}{t^2+t}\\sim_{+\\infty}\\frac{1}{t^2}$ (fonctions positives). Comme $\\int_1^{+\\infty}\\frac{dt}{t^2}$ converge (Riemann, $\\alpha=2>1$), le critère par équivalents conclut."
      },
      {
        type: "vf",
        question: "Si $0 \\le f(x) \\le g(x)$ sur $[a,+\\infty[$ et si $\\int_a^{+\\infty} g(t)\\,dt$ converge, alors $\\int_a^{+\\infty} f(t)\\,dt$ converge.",
        answer: true,
        explanation: "Vrai. C'est le théorème de comparaison pour les fonctions positives : la convergence de la plus grande impose la convergence de la plus petite."
      },
      {
        type: "qcm",
        question: "Soient $f,g$ positives sur $[a,+\\infty[$ avec $f(x)=o_{+\\infty}(g(x))$. Que peut-on conclure ?",
        choices: [
          "Si $\\int_a^{+\\infty} f$ converge, alors $\\int_a^{+\\infty} g$ converge",
          "Les deux intégrales ont toujours même nature",
          "Si $\\int_a^{+\\infty} g$ converge, alors $\\int_a^{+\\infty} f$ converge",
          "Si $\\int_a^{+\\infty} g$ diverge, alors $\\int_a^{+\\infty} f$ diverge"
        
        ],
        answer: 2,
        explanation: "Pour des fonctions positives, $f=o(g)$ donne $f(x)\\le g(x)$ au voisinage de $+\\infty$ (à partir d'un certain rang). Donc la convergence de $g$ entraîne celle de $f$."
      },
      {
        type: "vf",
        question: "Si $\\int_a^{+\\infty} |f(t)|\\,dt$ converge, alors $\\int_a^{+\\infty} f(t)\\,dt$ converge.",
        answer: true,
        explanation: "Vrai. C'est le théorème d'absolue convergence : l'absolue convergence implique la convergence, avec l'inégalité $\\left|\\int_a^{+\\infty} f(t)\\,dt\\right| \\le \\int_a^{+\\infty} |f(t)|\\,dt$."
      },
      {
        type: "qcm",
        question: "L'intégrale $\\int_1^{+\\infty} \\frac{\\sin(t)}{t^2}\\,dt$ est :",
        choices: [
          "Absolument convergente",
          "Divergente",
          "Convergente, mais pas absolument convergente",
          "Faussement généralisée en $+\\infty$"
        
        ],
        answer: 0,
        explanation: "On a $\\left|\\frac{\\sin(t)}{t^2}\\right| \\le \\frac{1}{t^2}$ sur $[1,+\\infty[$. Or $\\int_1^{+\\infty}\\frac{dt}{t^2}$ converge (Riemann, $\\alpha=2>1$). Donc l'intégrale est absolument convergente (et en particulier convergente)."
      },
      {
        type: "qcm",
        question: "L'intégrale $\\int_0^{1} \\frac{\\sin(t)}{t}\\,dt$ est :",
        choices: [
          "Divergente car $1/t$ n'est pas intégrable en $0$",
          "Faussement généralisée en $0$",
          "Absolument convergente seulement sur $[1,+\\infty[$",
          "Divergente car $\\sin(t)$ oscille"
        
        ],
        answer: 1,
        explanation: "Comme $\\frac{\\sin(t)}{t} \\xrightarrow[t\\to 0]{} 1$, la fonction se prolonge par continuité en $0$. L'intégrale est donc faussement généralisée en $0$ (et convergente)."
      },
      {
        type: "vf",
        question: "L'intégrale $\\int_0^{+\\infty} e^{-t}\\,dt$ est convergente.",
        answer: true,
        explanation: "Vrai. En $0$ il n'y a pas de problème (fonction continue). En $+\\infty$, $e^{-t}=o(1/t^2)$ et $\\int_1^{+\\infty}\\frac{dt}{t^2}$ converge, donc par comparaison/négligeabilité l'intégrale converge."
      },
      {
        type: "qcm",
        question: "Pour étudier la nature de $\\int_0^{+\\infty} \\frac{1}{(1+t)\\sqrt{t}}\\,dt$, on doit examiner :",
        choices: [
          "Uniquement la borne $+\\infty$",
          "Uniquement la borne $0$",
          "Aucune borne : la fonction est continue sur $[0,+\\infty[$",
          "Les bornes $0$ et $+\\infty$"
        
        ],
        answer: 3,
        explanation: "Il y a deux problèmes : en $0$, car $\\frac{1}{(1+t)\\sqrt{t}} \\sim_0 \\frac{1}{t^{1/2}}$ (terme en $\\sqrt{t}$ au dénominateur) ; et en $+\\infty$, car $\\frac{1}{(1+t)\\sqrt{t}} \\sim_{+\\infty} \\frac{1}{t^{3/2}}$. On doit donc étudier séparément les deux bornes."
      },
      {
        type: "qcm",
        question: "La nature de $\\int_0^{+\\infty} \\frac{1}{(1+t)\\sqrt{t}}\\,dt$ est :",
        choices: [
          "Divergente en $0$",
          "Convergente",
          "Divergente en $+\\infty$",
          "Divergente en $0$ et en $+\\infty$"
        
        ],
        answer: 1,
        explanation: "En $0$ : $\\frac{1}{(1+t)\\sqrt{t}} \\sim \\frac{1}{t^{1/2}}$ et $\\int_0^1 \\frac{dt}{t^{1/2}}$ converge. En $+\\infty$ : $\\sim \\frac{1}{t^{3/2}}$ et $\\int_1^{+\\infty} \\frac{dt}{t^{3/2}}$ converge. Les deux problèmes sont convergents, donc l'intégrale converge."
      },
      {
        type: "vf",
        question: "Si $f(t)\\sim_{t\\to b} g(t)$ avec $g$ positive, alors $f$ est intégrable sur $[a,b[$ si et seulement si $g$ l'est.",
        answer: true,
        explanation: "Vrai. C'est le critère par équivalents pour l'intégrabilité (avec $g$ positive), très utilisé en pratique pour se ramener aux intégrales de Riemann."
      }
    ]
  },
  2: {
    title: "Compléments d'Algèbre Linéaire",
    questions: [
      {
        type: "qcm",
        question: "Soient $E_1, \\dots, E_p$ des sous-espaces vectoriels de $E$, avec $p \\in \\mathbb{N}^*$. Quelle est la définition exacte de la somme $\\sum_{k=1}^p E_k$ ?",
        choices: [
          "$\\bigcup_{k=1}^p E_k$, c'est-à-dire la réunion des sous-espaces $E_k$",
          "$\\{x_1 + \\dots + x_p \\mid \\forall k \\in \\llbracket 1,p \\rrbracket,\\ x_k \\in E_k\\}$",
          "$\\{x_1 + \\dots + x_p \\mid \\forall k \\in \\llbracket 1,p \\rrbracket,\\ x_k \\in E_k,\\ x_k \\neq 0\\}$",
          "$\\{x_1 + \\dots + x_p \\mid \\exists k \\in \\llbracket 1,p \\rrbracket,\\ x_k \\in E_k\\}$"
        ],
        answer: 1,
        explanation: "C'est la Définition 1 : chaque terme $x_k$ doit appartenir à $E_k$, sans obligation d'être non nul. La réunion $\\bigcup_{k=1}^p E_k$ n'est pas en général un sous-espace vectoriel, le quantificateur $\\exists$ est trop faible et l'exclusion de $0$ ferait perdre le vecteur nul."
      },
      {
        type: "qcm",
        question: "D'après la Proposition 1 du cours, quelle propriété caractérise $\\sum_{k=1}^p E_k$ parmi les sous-espaces vectoriels de $E$ ?",
        choices: [
          "C'est le plus grand sous-espace vectoriel de $E$ contenu dans $\\bigcup_{k=1}^p E_k$",
          "C'est l'intersection $E_1 \\cap \\dots \\cap E_p$",
          "C'est le plus petit sous-espace vectoriel de $E$ contenant $E_1, \\dots, E_p$ : si $F$ est un sous-espace contenant tous les $E_k$, alors $\\sum_{k=1}^p E_k \\subset F$",
          "C'est le plus petit sous-espace contenant uniquement $E_1$ et $E_p$"
        ],
        answer: 2,
        explanation: "La Proposition 1 affirme que la somme est un sous-espace contenant chaque $E_i$ et qu'elle est le plus petit sous-espace de $E$ contenant $E_1, \\dots, E_p$. L'intersection est au contraire le plus grand sous-espace contenu dans tous les $E_k$, et négliger les $E_k$ intermédiaires donne un sous-espace trop petit."
      },
      {
        type: "vf",
        question: "Pour $p \\ge 3$, si deux quelconques des sous-espaces $E_1, \\dots, E_p$ ont une intersection réduite à $\\{0\\}$, alors $E_1, \\dots, E_p$ sont en somme directe.",
        answer: false,
        explanation: "Faux : le Théorème 1 signale explicitement que pour $p > 2$ la condition $\\forall i \\neq j,\\ E_i \\cap E_j = \\{0\\}$ est nécessaire mais insuffisante. Le bon critère est $E_i \\cap \\left(\\sum_{k=1}^{i-1} E_k\\right) = \\{0\\}$ pour tout $i \\in \\llbracket 2,p \\rrbracket$ (ou l'unicité de la décomposition de $0$), plus exigeant que les intersections deux à deux."
      },
      {
        type: "qcm",
        question: "Que signifie exactement que les sous-espaces $E_1, \\dots, E_p$ de $E$ sont en somme directe (Définition 2) ?",
        choices: [
          "Chaque élément de $E$ s'écrit d'au moins une manière comme somme $\\sum_{k=1}^p x_k$ avec $x_k \\in E_k$",
          "Les ensembles $E_1, \\dots, E_p$ sont deux à deux disjoints et leur réunion est égale à $E$",
          "Pour tout $x \\in \\sum_{k=1}^p E_k$, il existe un unique $p$-uplet $(x_1, \\dots, x_p) \\in E_1 \\times \\dots \\times E_p$ tel que $x = \\sum_{k=1}^p x_k$",
          "Pour tout $x \\in E$, il existe un unique indice $k$ tel que $x \\in E_k$"
        ],
        answer: 2,
        explanation: "La Définition 2 repose sur l'unicité du $p$-uplet de décomposition, pour tout élément de la somme (qui n'est pas nécessairement tout $E$). La disjointesse au sens ensembliste est impossible puisque tous les $E_k$ contiennent $0$, et une simple existence de décomposition ne donne pas une somme directe."
      },
      {
        type: "qcm",
        question: "Soient $E_1, \\dots, E_p$ des sous-espaces vectoriels de dimension finie de $E$. Que donne le Théorème 2 du cours ?",
        choices: [
          "$\\dim\\left(\\sum_{k=1}^p E_k\\right) = \\sum_{k=1}^p \\dim(E_k)$",
          "$\\dim\\left(\\sum_{k=1}^p E_k\\right) \\ge \\sum_{k=1}^p \\dim(E_k)$",
          "$\\sum_{k=1}^p E_k$ est de dimension finie uniquement si $E$ est lui-même de dimension finie",
          "$\\sum_{k=1}^p E_k$ est de dimension finie et $\\dim\\left(\\sum_{k=1}^p E_k\\right) \\le \\sum_{k=1}^p \\dim(E_k)$"
        ],
        answer: 3,
        explanation: "Le Théorème 2 donne la finitude et l'inégalité $\\dim\\left(\\sum_{k=1}^p E_k\\right) \\le \\sum_{k=1}^p \\dim(E_k)$, sans supposer $E$ de dimension finie. L'égalité n'est pas automatique : elle caractérise la somme directe par le Théorème 3 ; l'inégalité inversée est fausse."
      },
      {
        type: "qcm",
        question: "Soient $E_1, \\dots, E_p$ des sous-espaces de dimension finie de $E$. Selon le Théorème 3, quelle propriété est équivalente au fait que $\\sum_{k=1}^p E_k$ soit directe ?",
        choices: [
          "$\\dim\\left(\\sum_{k=1}^p E_k\\right) < \\sum_{k=1}^p \\dim(E_k)$",
          "Pour tous $i \\neq j$, $E_i \\cap E_j = \\{0\\}$",
          "$\\dim\\left(\\bigoplus_{k=1}^p E_k\\right) = \\sum_{k=1}^p \\dim(E_k)$, ce qui équivaut à ce que la concaténation de bases des $E_k$ soit une base de la somme",
          "$\\sum_{k=1}^p \\dim(E_k) \\le \\dim(E)$"
        ],
        answer: 2,
        explanation: "Le Théorème 3 énonce l'équivalence entre somme directe, égalité des dimensions $\\dim\\left(\\bigoplus_{k=1}^p E_k\\right) = \\sum_{k=1}^p \\dim(E_k)$ et concaténation de bases en une base de la somme. Pour $p > 2$, l'annulation des intersections deux à deux ne suffit pas (remarque du Théorème 1), et la simple inégalité avec $\\dim(E)$ ne dit rien sur la directitude."
      },
      {
        type: "vf",
        question: "Si $F$ est un sous-espace stable par $u \\in \\mathcal{L}(E)$, alors nécessairement $u(F) = F$.",
        answer: false,
        explanation: "Faux : la Définition 3 impose seulement $u(F) \\subset F$, c'est-à-dire $\\forall x \\in F,\\ u(x) \\in F$. L'égalité peut échouer, par exemple avec $u = 0$ et $F \\neq \\{0\\}$, où $u(F) = \\{0\\} \\subsetneq F$ ; le piège est de confondre inclusion et égalité."
      },
      {
        type: "qcm",
        question: "Soit $F$ stable par $u \\in \\mathcal{L}(E)$ et soit $\\tilde{u}_F$ l'endomorphisme induit par $u$ sur $F$ (Définition 4). Que stipule la Proposition 3 pour $P \\in \\mathbb{K}[X]$ ?",
        choices: [
          "$F$ n'est stable par $P(u)$ que si $P$ est de degré $1$",
          "$F$ est stable par $P(u)$ et l'endomorphisme induit par $P(u)$ sur $F$ est $\\tilde{u}_F \\circ P(u)$",
          "$F$ est stable par $P(u)$ et, pour tout $k \\in \\mathbb{N}$, $\\widetilde{(u^k)}_F = u^k$",
          "$F$ est stable par $P(u)$ et l'endomorphisme induit par $P(u)$ sur $F$ est $P(\\tilde{u}_F)$"
        ],
        answer: 3,
        explanation: "La Proposition 3 vaut pour tout polynôme $P \\in \\mathbb{K}[X]$ : $F$ est stable par $P(u)$ et l'induit est $P(\\tilde{u}_F)$, en particulier $\\widetilde{(u^k)}_F = (\\tilde{u}_F)^k$. Le degré de $P$ n'est pas limité, et il ne faut pas confondre $P(\\tilde{u}_F)$ avec une composée agissant sur $E$."
      },
      {
        type: "qcm",
        question: "Soient $u, v \\in \\mathcal{L}(E)$. Quelle hypothèse de la Proposition 4 permet d'affirmer que $\\ker(u)$ et $\\mathrm{Im}(u)$ sont stables par $v$ ?",
        choices: [
          "$u \\circ v = v \\circ u$ (commutativité de $u$ et $v$)",
          "$u \\circ v = 0$",
          "$u$ et $v$ ont le même noyau",
          "$\\mathrm{Im}(u) \\subset \\ker(v)$"
        ],
        answer: 0,
        explanation: "La Proposition 4 exige que $u$ et $v$ commutent : alors $\\ker(u)$ et $\\mathrm{Im}(u)$ sont stables par $v$. Les autres conditions ne garantissent pas $v \\circ u = u \\circ v$, donc la conclusion peut échouer ; c'est le piège classique sur l'hypothèse de commutation."
      },
      {
        type: "vf",
        question: "Pour tout polynôme $P \\in \\mathbb{K}[X]$ et tout $u \\in \\mathcal{L}(E)$, les sous-espaces $\\ker(P(u))$ et $\\mathrm{Im}(P(u))$ sont stables par $u$.",
        answer: true,
        explanation: "Vrai : c'est la seconde partie de la Proposition 4, qui ne demande aucune hypothèse de commutation supplémentaire puisque $u$ commute avec $P(u)$. À comparer avec la première partie de la Proposition 4, où un endomorphisme $v$ quelconque ne stabilise $\\ker(u)$ et $\\mathrm{Im}(u)$ que si $u \\circ v = v \\circ u$."
      },
      {
        type: "qcm",
        question: "Soit $A = \\begin{pmatrix} P & Q \\\\ 0 & S \\end{pmatrix} \\in \\mathcal{M}_n(\\mathbb{K})$, avec $P \\in \\mathcal{M}_p(\\mathbb{K})$ et $S \\in \\mathcal{M}_{n-p}(\\mathbb{K})$. Que donne le Théorème 4 ?",
        choices: [
          "$\\det(A) = \\det(P)\\det(S)$",
          "$\\det(A) = \\det(P) + \\det(S)$",
          "$\\det(A) = \\det(P)\\det(S) - \\det(Q)$",
          "$\\det(A) = \\det(P)\\det(S)$ uniquement lorsque $Q = 0$"
        ],
        answer: 0,
        explanation: "Par le Théorème 4, le déterminant d'une matrice triangulaire supérieure par blocs est le produit des déterminants des blocs carrés diagonaux : $\\det(A) = \\det(P)\\det(S)$. Le bloc $Q$ n'intervient pas, donc l'hypothèse $Q = 0$ est inutile ; le piège est de remplacer le produit par une somme ou d'y faire entrer $Q$."
      },
      {
        type: "qcm",
        question: "Dans la multiplication par blocs de la Proposition 5, $\\begin{pmatrix} A_1 & B_1 \\\\ C_1 & D_1 \\end{pmatrix}\\begin{pmatrix} A_2 & B_2 \\\\ C_2 & D_2 \\end{pmatrix}$ avec un découpage compatible, quel est le bloc en haut à gauche du produit ?",
        choices: [
          "$A_1A_2 + B_1C_2$",
          "$A_1A_2 + B_2C_2$",
          "$A_1A_2 + C_1B_2$",
          "$A_1A_2$"
        ],
        answer: 0,
        explanation: "La Proposition 5 applique la règle ligne par colonne : le bloc haut à gauche vaut $A_1A_2 + B_1C_2$. Il faut conserver l'ordre des facteurs et ne pas omettre le terme croisé $B_1C_2$ ; les autres propositions inversent les facteurs ou suppriment ce terme."
      },
      {
        type: "vf",
        question: "Soit $E$ de dimension finie $n$, $F$ un sous-espace de dimension $p$ avec $1 \\le p < n$, et $u \\in \\mathcal{L}(E)$. Il existe une base $\\mathcal{B}$ de $E$ dans laquelle $\\mathrm{Mat}_{\\mathcal{B}}(u) = \\begin{pmatrix} P & Q \\\\ 0 & S \\end{pmatrix}$ (bloc $P$ de taille $p \\times p$) si et seulement si $F$ est stable par $u$.",
        answer: true,
        explanation: "Vrai : c'est exactement le Théorème 5, où la base $\\mathcal{B}$ est adaptée à $F$ (ses $p$ premiers vecteurs forment une base de $F$) et $P$ est la matrice de l'endomorphisme induit $\\tilde{u}_F$. Le piège porte sur l'adaptation de la base à $F$ et sur l'hypothèse de dimension finie de $E$, indispensables à cette équivalence."
      },
      {
        type: "qcm",
        question: "Dans le Théorème 5, lorsque $F$ de dimension $p$ est stable par $u$ et que $\\mathcal{B}$ est une base de $E$ adaptée à $F$, que représente le bloc $P \\in \\mathcal{M}_p(\\mathbb{K})$ ?",
        choices: [
          "La matrice de $u$ restreinte à un supplémentaire de $F$",
          "La matrice de l'endomorphisme induit par $u$ sur un supplémentaire de $F$",
          "La matrice de $u$ dans toute base de $E$, indépendamment du choix de $\\mathcal{B}$",
          "La matrice de l'endomorphisme induit $\\tilde{u}_F$ dans la base de $F$ extraite de $\\mathcal{B}$"
        ],
        answer: 3,
        explanation: "Le Théorème 5 identifie le bloc diagonal $P \\in \\mathcal{M}_p(\\mathbb{K})$ à la matrice de $\\tilde{u}_F$ dans la base de $F$ (Définition 4). Le bloc $S$ concerne la partie complémentaire et $Q$ les composantes hors de $F$ ; la matrice de $u$ dépend bien sûr de la base $\\mathcal{B}$ choisie."
      },
      {
        type: "qcm",
        question: "Soient $E_1, \\dots, E_r$ des sous-espaces vectoriels tels que $E = E_1 \\oplus \\dots \\oplus E_r$. D'après le Corollaire 1, quelle condition équivaut à l'existence d'une base adaptée dans laquelle $\\mathrm{Mat}_{\\mathcal{B}}(u)$ est diagonale par blocs ?",
        choices: [
          "Il suffit que le seul sous-espace $E_1$ soit stable par $u$",
          "Tous les sous-espaces $E_1, \\dots, E_r$ sont stables par $u$",
          "Les $E_k$ sont deux à deux de même dimension",
          "$\\dim(E) = r$"
        ],
        answer: 1,
        explanation: "Le Corollaire 1 donne l'équivalence entre la stabilité de tous les $E_k$ par $u$ et l'existence d'une base adaptée à la somme directe où la matrice est diagonale par blocs, chaque bloc $A_k$ étant la matrice de $\\tilde{u}_{E_k}$. Si un seul $E_k$ est stable, le Théorème 5 donne en général seulement une forme triangulaire supérieure par blocs."
      },
      {
        type: "qcm",
        question: "Dans $E = \\mathbb{R}^3$ muni de la base canonique $(e_1, e_2, e_3)$, on pose $E_1 = \\mathrm{Vect}(e_1)$, $E_2 = \\mathrm{Vect}(e_2)$ et $E_3 = \\mathrm{Vect}(e_1 + e_2)$. Que peut-on conclure à l'aide du Théorème 1 et du Théorème 3 ?",
        choices: [
          "Les intersections deux à deux sont triviales, mais la somme n'est pas directe : $E_3 \\cap (E_1 + E_2) = E_3 \\neq \\{0\\}$, et $\\dim(E_1 + E_2 + E_3) = 2 < 3$",
          "La somme est directe car les intersections $E_i \\cap E_j$ sont toutes réduites à $\\{0\\}$",
          "La somme est directe car $\\dim(E_1) + \\dim(E_2) + \\dim(E_3) = 3 = \\dim(E)$",
          "$\\dim(E_1 + E_2 + E_3) = 3$ et la somme est directe"
        ],
        answer: 0,
        explanation: "Le critère (3) du Théorème 1 pour $i = 3$ exige $E_3 \\cap (E_1 + E_2) = \\{0\\}$, ce qui échoue puisque $e_1 + e_2$ appartient à $E_1 + E_2$. Le Théorème 3 confirme que la somme n'est pas directe car $\\dim(E_1 + E_2 + E_3) = 2 \\neq 3$ ; cet exemple illustre que des intersections deux à deux triviales ne suffisent pas quand $p > 2$."
      },
      {
        type: "vf",
        question: "Soient $E_1, \\dots, E_p$ des sous-espaces de dimension finie de $E$. Si $\\dim\\left(\\sum_{k=1}^p E_k\\right) = \\sum_{k=1}^p \\dim(E_k)$, alors $E_1, \\dots, E_p$ sont en somme directe.",
        answer: true,
        explanation: "Vrai : c'est l'implication (2) $\\Rightarrow$ (1) de l'équivalence du Théorème 3. Avec le Théorème 2, l'inégalité $\\dim\\left(\\sum_{k=1}^p E_k\\right) \\le \\sum_{k=1}^p \\dim(E_k)$ devient une égalité exactement en cas de somme directe ; le piège est d'oublier que ces deux résultats supposent la dimension finie des $E_k$."
      },
      {
        type: "qcm",
        question: "Soient $E_1 = \\mathrm{Vect}(\\mathcal{G}_1)$ et $E_2 = \\mathrm{Vect}(\\mathcal{G}_2)$ de dimension finie. Quelle affirmation combine correctement la Proposition 2 et le Théorème 3 ?",
        choices: [
          "$E_1 + E_2 = \\mathrm{Vect}(\\mathcal{G}_1 \\cap \\mathcal{G}_2)$ et $\\dim(E_1 + E_2) = \\dim(E_1)\\dim(E_2)$",
          "$E_1 + E_2 = \\mathrm{Vect}(\\mathcal{G}_1 \\cup \\mathcal{G}_2)$ ; de plus la somme est directe si et seulement si la concaténation de bases de $E_1$ et $E_2$ est une base de $E_1 + E_2$",
          "$E_1 + E_2 = \\mathrm{Vect}(\\mathcal{G}_1 \\cup \\mathcal{G}_2)$, donc $\\dim(E_1 + E_2) = \\mathrm{card}(\\mathcal{G}_1) + \\mathrm{card}(\\mathcal{G}_2)$ dans tous les cas",
          "$E_1 + E_2 = \\mathrm{Vect}(\\mathcal{G}_1 \\cup \\mathcal{G}_2)$ uniquement si $\\mathcal{G}_1$ et $\\mathcal{G}_2$ sont des bases de $E$"
        ],
        answer: 1,
        explanation: "La Proposition 2 donne $E_1 + E_2 = \\mathrm{Vect}(\\mathcal{G}_1 \\cup \\mathcal{G}_2)$ (réunion, pas intersection, et sans exiger que $\\mathcal{G}_1, \\mathcal{G}_2$ soient des bases de $E$). Le Théorème 3 caractérise la somme directe par la concaténation de bases en une base de la somme ; l'addition des cardinaux des familles génératrices est fausse dès qu'il y a des relations, même si le résultat est vrai pour des bases en somme directe."
      }
    ]
  },
  3: {
    title: "Réduction des endomorphismes",
    questions: [
      {
        type: "qcm",
        question: "Soit $u \\in \\mathcal{L}(E)$ et $\\lambda \\in \\mathbb{K}$. Quelle est la définition exacte de « $\\lambda$ est une valeur propre de $u$ » (Définition 1) ?",
        choices: [
          "Il existe $x \\in E$ tel que $u(x) = \\lambda x$",
          "Il existe un vecteur $x \\in E$ non nul tel que $u(x) = \\lambda x$",
          "Pour tout $x \\in E$ non nul, $u(x) = \\lambda x$",
          "Il existe $x \\in E$ non nul tel que $u(x) = x + \\lambda$"
        ],
        answer: 1,
        explanation: "La Définition 1 exige l'existence d'un vecteur propre $x \\neq 0$ vérifiant $u(x) = \\lambda x$ ; un tel $x$ est dit vecteur propre relatif à $\\lambda$. Sans la condition $x \\neq 0$, tout $\\lambda$ conviendrait avec $x = 0$, et l'assertion « pour tout $x$ » décrirait $u = \\lambda \\mathrm{id}_E$."
      },
      {
        type: "qcm",
        question: "D'après la Proposition 1, pour $x \\in E \\setminus \\{0\\}$, que signifie « $x$ est un vecteur propre de $u$ » ?",
        choices: [
          "$x$ appartient à $\\ker(u)$",
          "La droite $\\mathrm{Vect}(x)$ est stable par $u$ et $u(x) = 0$",
          "La droite $\\mathrm{Vect}(x)$ est égale à $\\mathrm{Im}(u)$",
          "La droite $\\mathrm{Vect}(x)$ est stable par $u$"
        ],
        answer: 3,
        explanation: "La Proposition 1 établit l'équivalence entre $x$ vecteur propre et la stabilité de $\\mathrm{Vect}(x)$ par $u$, c'est-à-dire $u(\\mathrm{Vect}(x)) \\subset \\mathrm{Vect}(x)$. La valeur propre associée peut être non nulle, donc imposer $u(x) = 0$ ou confondre cette droite avec $\\mathrm{Im}(u)$ est faux."
      },
      {
        type: "vf",
        question: "Toute famille de vecteurs propres d'un endomorphisme $u \\in \\mathcal{L}(E)$ est libre.",
        answer: false,
        explanation: "Faux : la Proposition 3 assure la liberté uniquement pour une famille de vecteurs propres relatifs à des valeurs propres distinctes. Si plusieurs vecteurs sont associés à la même valeur propre $\\lambda$, ils appartiennent au sous-espace propre $\\ker(u - \\lambda \\mathrm{id}_E)$ et peuvent être liés."
      },
      {
        type: "qcm",
        question: "Soient $u, v \\in \\mathcal{L}(E)$ tels que $u \\circ v = v \\circ u$. Que permet d'affirmer la Proposition 4 du cours ?",
        choices: [
          "Les sous-espaces propres de $u$ sont égaux aux sous-espaces propres de $v$",
          "Tout vecteur non nul de $E$ est vecteur propre de $u$ et de $v$",
          "$u$ et $v$ ont nécessairement le même spectre",
          "Les sous-espaces propres de $u$ sont stables par $v$"
        ],
        answer: 3,
        explanation: "La Proposition 4 dit que la commutation $u \\circ v = v \\circ u$ rend les sous-espaces propres de $u$ stables par $v$ (et réciproquement). Elle n'impose ni l'égalité des sous-espaces propres, ni celle des spectres : il ne faut pas confondre stabilité et égalité."
      },
      {
        type: "qcm",
        question: "Soient $\\mathbb{K} \\subset \\mathbb{K}'$ deux sous-corps de $\\mathbb{C}$ et $A \\in \\mathcal{M}_n(\\mathbb{K})$. Que dit le paragraphe 1.2.2 du cours sur $\\mathrm{Sp}_{\\mathbb{K}}(A)$ et $\\mathrm{Sp}_{\\mathbb{K}'}(A)$ ?",
        choices: [
          "$\\mathrm{Sp}_{\\mathbb{K}'}(A) \\subset \\mathrm{Sp}_{\\mathbb{K}}(A)$, avec égalité systématique",
          "$\\mathrm{Sp}_{\\mathbb{K}}(A) \\subset \\mathrm{Sp}_{\\mathbb{K}'}(A)$, mais l'égalité n'est pas toujours vraie",
          "$\\mathrm{Sp}_{\\mathbb{K}}(A) = \\mathrm{Sp}_{\\mathbb{K}'}(A)$ dès que $A$ est carrée",
          "$\\mathrm{Sp}_{\\mathbb{K}}(A)$ et $\\mathrm{Sp}_{\\mathbb{K}'}(A)$ sont toujours disjoints"
        ],
        answer: 1,
        explanation: "Un vecteur propre à coefficients dans $\\mathbb{K}$ est encore un vecteur propre dans l'extension $\\mathbb{K}'$, d'où $\\mathrm{Sp}_{\\mathbb{K}}(A) \\subset \\mathrm{Sp}_{\\mathbb{K}'}(A)$. L'inclusion peut être stricte si $A$ admet une valeur propre dans $\\mathbb{K}'$ absente de $\\mathbb{K}$ ; le piège est d'inverser l'inclusion ou de croire à une égalité automatique."
      },
      {
        type: "vf",
        question: "Deux matrices semblables ont le même spectre et des sous-espaces propres de même dimension.",
        answer: true,
        explanation: "Vrai : c'est le Corollaire 1. Par la Proposition 5, le changement de base conserve les valeurs propres et les dimensions des noyaux $\\ker(A - \\lambda I_n)$ ; en revanche les vecteurs propres eux-mêmes changent de coordonnées, ce qu'il ne faut pas confondre avec une identité des sous-espaces."
      },
      {
        type: "qcm",
        question: "Pour $A \\in \\mathcal{M}_n(\\mathbb{K})$, comment le cours définit-il le polynôme caractéristique $\\chi_A$ et quel est son lien avec les valeurs propres ?",
        choices: [
          "$\\chi_A(X) = \\det(X I_n - A)$, et ses racines sont exactement les valeurs propres de $A$",
          "$\\chi_A(X) = \\det(A - X I_n)$, et ses racines sont les valeurs propres de $A$ avec le signe opposé",
          "$\\chi_A(X) = \\det(A - X I_n)$, et ses racines sont les vecteurs propres de $A$",
          "$\\chi_A(X) = \\det(X I_n + A)$, et $\\chi_A(0) = \\det(A)$"
        ],
        answer: 0,
        explanation: "La Définition 5 pose $\\chi_A(x) = \\det(x I_n - A)$ (et $\\chi_u(x) = \\det(x \\mathrm{id}_E - u)$), et ses racines sont exactement les valeurs propres, conformément à la Proposition 6. L'expression $\\det(A - X I_n) = (-1)^n \\chi_A(X)$ n'est pas la définition du cours, et les racines sont des scalaires, jamais des vecteurs."
      },
      {
        type: "qcm",
        question: "Soit $T \\in \\mathcal{M}_n(\\mathbb{K})$ triangulaire supérieure de diagonale $(t_{11}, \\dots, t_{nn})$ et $u \\in \\mathcal{L}(E)$ avec $\\dim E = n$. Quelle affirmation regroupe correctement les Propositions 7 et 8 ?",
        choices: [
          "$\\chi_T = \\prod_{j=1}^n (X + t_{jj})$ et $\\chi_u$ est de degré $n - 1$",
          "$\\chi_T = \\prod_{j=1}^n (X - t_{jj})$ et $\\chi_u$ est unitaire de degré $n$, de coefficient constant $(-1)^n \\det(u)$",
          "$\\chi_T = \\prod_{j=1}^n (X - t_{jj})$ et le coefficient constant de $\\chi_u$ est $\\det(u)$",
          "$\\chi_T = \\sum_{j=1}^n (X - t_{jj})$ et $\\chi_u$ est de degré $n$ mais non nécessairement unitaire"
        ],
        answer: 1,
        explanation: "La Proposition 7 donne $\\chi_T = \\prod_{j=1}^n (X - t_{jj})$ pour une matrice triangulaire, et la Proposition 8 donne un polynôme unitaire de degré $n$ de coefficient constant $(-1)^n \\det(u)$. Les pièges sont le signe devant $t_{jj}$ ou devant $\\det(u)$, la somme au lieu du produit et le degré."
      },
      {
        type: "qcm",
        question: "Soit $\\lambda$ une valeur propre de $u \\in \\mathcal{L}(E)$, avec $\\dim E = n$, d'ordre de multiplicité $m$ dans $\\chi_u$. Que disent la Proposition 9 et le Corollaire 2 du sous-espace propre $E_\\lambda = \\ker(u - \\lambda \\mathrm{id}_E)$ ?",
        choices: [
          "$\\dim(E_\\lambda) \\le m$ ; en particulier, si $m = 1$, alors $\\dim(E_\\lambda) = 1$",
          "$\\dim(E_\\lambda) \\ge m$ ; en particulier, si $m = 1$, alors $\\dim(E_\\lambda) \\ge 1$",
          "$\\dim(E_\\lambda) = m$ pour toute valeur propre $\\lambda$",
          "$\\dim(E_\\lambda) \\le 1$ dès que $\\lambda$ est valeur propre"
        ],
        answer: 0,
        explanation: "La Proposition 9 donne $\\dim(E_\\lambda) \\le m$ : la multiplicité dans $\\chi_u$ majore la dimension du sous-espace propre. Si $m = 1$, le Corollaire 2 impose $\\dim(E_\\lambda) = 1$ car $\\lambda$ est valeur propre donc $E_\\lambda \\neq \\{0\\}$ ; l'égalité $\\dim(E_\\lambda) = m$ pour tout $\\lambda$ est la condition de diagonalisabilité du Corollaire 3, pas un fait général."
      },
      {
        type: "vf",
        question: "Pour qu'un endomorphisme $u$ d'un espace $E$ de dimension $n$ soit diagonalisable, il faut nécessairement qu'il admette $n$ valeurs propres distinctes.",
        answer: false,
        explanation: "Faux : la Proposition 12 donne $n$ valeurs propres distinctes comme condition suffisante, et non nécessaire. Par exemple $\\mathrm{id}_E$ est diagonalisable dans toute base alors que son seul spectre est $\\{1\\}$ ; le vrai critère nécessaire et suffisant est le Théorème 1 (somme des dimensions des sous-espaces propres égale à $n$)."
      },
      {
        type: "qcm",
        question: "Soit $u \\in \\mathcal{L}(E)$ avec $\\dim E = n$. D'après le Théorème 1, quelle assertion est équivalente à la diagonalisabilité de $u$ ?",
        choices: [
          "Le polynôme caractéristique $\\chi_u$ est scindé sur $\\mathbb{K}$",
          "Tous les sous-espaces propres de $u$ sont de dimension $1$",
          "La somme (directe) des sous-espaces propres de $u$ est égale à $E$, c'est-à-dire la somme de leurs dimensions vaut $n$",
          "$u$ admet $n$ valeurs propres distinctes"
        ],
        answer: 2,
        explanation: "Le Théorème 1 énonce l'équivalence entre diagonalisabilité, égalité $E = \\bigoplus_{\\lambda} E_\\lambda$ et $\\sum_{\\lambda \\in \\mathrm{Sp}(u)} \\dim(E_\\lambda) = n$. Le scindage de $\\chi_u$ ne caractérise que la trigonalisabilité (Théorème 3), et $n$ valeurs propres distinctes n'est qu'une condition suffisante (Proposition 12)."
      },
      {
        type: "qcm",
        question: "Quelle condition nécessaire et suffisante de diagonalisabilité donne le Corollaire 3 (et l'assertion (iv) du Théorème 2 pour une matrice) ?",
        choices: [
          "$\\chi_u$ est irréductible sur $\\mathbb{K}$",
          "$\\chi_u$ est scindé sur $\\mathbb{K}$ et toutes ses racines sont simples",
          "$\\chi_u$ est scindé sur $\\mathbb{K}$ et, pour chaque valeur propre, la dimension du sous-espace propre associé est égale à l'ordre de multiplicité de cette valeur propre",
          "$\\det(u) \\neq 0$ et $\\chi_u$ est scindé sur $\\mathbb{K}$"
        ],
        answer: 2,
        explanation: "Il faut et il suffit que $\\chi_u$ soit scindé sur $\\mathbb{K}$ et que $\\dim(E_\\lambda)$ égale la multiplicité de $\\lambda$ pour chaque valeur propre (Corollaire 3, Théorème 2). La Proposition 9 ne donnant que $\\dim(E_\\lambda) \\le m$, le scindage seul ne suffit pas ; ni l'invertibilité ni la simplicité de toutes les racines ne sont exigées."
      },
      {
        type: "vf",
        question: "Soit $u \\in \\mathcal{L}(E)$ avec $\\dim E = n$ finie. Alors $u$ est trigonalisable si et seulement si son polynôme caractéristique $\\chi_u$ est scindé sur $\\mathbb{K}$.",
        answer: true,
        explanation: "Vrai : c'est le Théorème 3 (théorème de trigonalisabilité). Sur $\\mathbb{C}$, tout polynôme étant scindé, tout endomorphisme est trigonalisable ; en revanche la diagonalisation demande de plus l'égalité entre dimension des sous-espaces propres et multiplicité (Corollaire 3)."
      },
      {
        type: "qcm",
        question: "Soit $u \\in \\mathcal{L}(E)$, $\\dim E = n$, dont le polynôme caractéristique $\\chi_u$ est scindé sur $\\mathbb{K}$. D'après la Proposition 13 et le Corollaire 4, quelle affirmation est exacte ?",
        choices: [
          "La trace de $u$ est la somme de ses valeurs propres comptées avec leur ordre de multiplicité, et le coefficient de degré $n - 1$ de $\\chi_u$ est $-\\mathrm{tr}(u)$",
          "La trace de $u$ est le produit de ses valeurs propres, et $\\chi_u = X^n + \\mathrm{tr}(u)X^{n-1} + \\dots + \\det(u)$",
          "La trace de $u$ est égale au coefficient constant de $\\chi_u$, soit $(-1)^n \\det(u)$",
          "La somme des valeurs propres comptées avec multiplicité est égale à $\\det(u)$"
        ],
        answer: 0,
        explanation: "Le Corollaire 4 donne $\\chi_u = X^n - \\mathrm{tr}(u)X^{n-1} + \\dots + (-1)^n \\det(u)$ et, lorsque $\\chi_u$ est scindé, $\\mathrm{tr}(u)$ est la somme des valeurs propres comptées avec multiplicité (valeurs portées sur la diagonale d'une matrice triangulaire par la Proposition 13). Le piège est de confondre somme et produit, ou de se tromper sur les signes des coefficients."
      },
      {
        type: "qcm",
        question: "Soit $u \\in \\mathcal{L}(E)$ nilpotent, avec $\\dim E = n \\ge 1$. Que concluent le Corollaire 5 et la Proposition 16 ?",
        choices: [
          "$u$ est toujours diagonalisable et son indice de nilpotence vaut exactement $n$",
          "$\\mathrm{Sp}(u) = \\varnothing$ et $u$ est diagonalisable si et seulement si $u$ est inversible",
          "$u$ est diagonalisable dès que $\\mathrm{Sp}(u) = \\{0\\}$, et son indice de nilpotence est strictement supérieur à $n$",
          "$u$ est diagonalisable si et seulement si $u = 0$, et son indice de nilpotence est au plus $n$"
        ],
        answer: 3,
        explanation: "La Proposition 14 donne $\\mathrm{Sp}(u) = \\{0\\}$, le Corollaire 5 affirme qu'un nilpotent est diagonalisable si et seulement s'il est nul, et la Proposition 16 borne son indice de nilpotence par $n = \\dim(E)$. Les pièges sont de croire que $\\mathrm{Sp}(u) = \\{0\\}$ suffit à la diagonalisabilité ou que l'indice atteint toujours $n$."
      },
      {
        type: "qcm",
        question: "Soit $u \\in \\mathcal{L}(E)$ avec $\\dim E = n$ finie. Quelle est la caractérisation de la nilpotence énoncée dans la Proposition 15 ?",
        choices: [
          "$u$ est nilpotent si et seulement si $u$ est trigonalisable et $\\mathrm{Sp}(u) = \\{0\\}$",
          "$u$ est nilpotent si et seulement si $\\mathrm{Sp}(u) = \\{0\\}$",
          "$u$ est nilpotent si et seulement si $u$ est diagonalisable et $\\mathrm{Sp}(u) = \\{0\\}$",
          "$u$ est nilpotent si et seulement si $\\chi_u(0) \\neq 0$ et $u$ est trigonalisable"
        ],
        answer: 0,
        explanation: "La Proposition 15 requiert les deux conditions : $u$ trigonalisable (c'est-à-dire $\\chi_u$ scindé sur $\\mathbb{K}$, Théorème 3) et $\\mathrm{Sp}(u) = \\{0\\}$. Le spectre seul ne suffit pas sans l'hypothèse de scindage ; être diagonalisable avec $\\mathrm{Sp}(u) = \\{0\\}$ équivaut à $u = 0$ (Corollaire 5), trop restrictif, et un nilpotent a $\\det(u) = 0$ donc $\\chi_u(0) = 0$ (Proposition 8)."
      },
      {
        type: "vf",
        question: "D'après le théorème spectral du cours, toute matrice de $\\mathcal{M}_n(\\mathbb{R})$ dont le polynôme caractéristique est scindé sur $\\mathbb{R}$ est diagonalisable.",
        answer: false,
        explanation: "Faux : le Théorème 4 (théorème spectral) affirme seulement que toute matrice symétrique de $\\mathcal{M}_n(\\mathbb{R})$ est diagonalisable. D'après le Théorème 3, un polynôme caractéristique scindé garantit uniquement la trigonalisabilité ; la diagonalisabilité exige en plus l'égalité entre dimension des sous-espaces propres et multiplicité (Théorème 2)."
      },
      {
        type: "qcm",
        question: "Soit $u \\in \\mathcal{L}(E)$ avec $\\dim E = 3$ et $\\chi_u = (X - 1)^2(X + 2)$. Quelle est la trace de $u$ ?",
        choices: [
          "$-2$",
          "$4$",
          "$0$",
          "$2$"
        ],
        answer: 2,
        explanation: "Le polynôme $\\chi_u$ est scindé, donc par le Corollaire 4 la trace est la somme des valeurs propres comptées avec multiplicité : $1 + 1 + (-2) = 0$ ; on retrouve aussi le coefficient nul de $X^2$ dans $\\chi_u = X^3 - \\mathrm{tr}(u)X^2 + \\dots + (-1)^3\\det(u)$. La valeur $2$ est le terme constant ($-\\det(u)$), $4$ provient d'une erreur de signe sur $-2$ et $-2$ confond une valeur propre avec la trace."
      }
    ]
  },
  4: {
    title: "Structures algébriques",
    questions: [
      {
        type: "qcm",
        question: "Soit $(G, \\cdot)$ un ensemble muni d'une loi de composition interne. Laquelle des propositions suivantes caractérise exactement le fait que $(G,\\cdot)$ soit un groupe ?",
        choices: [
          "La loi est commutative, associative et admet un élément neutre.",
          "La loi est associative, admet un élément neutre dans $G$ et tout élément de $G$ admet un symétrique dans $G$.",
          "La loi est associative, admet un élément neutre dans $G$ et tout élément de $G$ est simplifiable.",
          "La loi est associative, commutative et tout élément de $G$ admet un symétrique dans $G$."
        ],
        answer: 1,
        explanation: "C'est la définition du cours : un groupe est un ensemble muni d'une loi interne associative, possédant un élément neutre, et tel que tout élément admet un symétrique. La commutativité est une propriété supplémentaire (groupe abélien), pas une condition de groupe."
      },
      {
        type: "vf",
        question: "Dans un groupe $(G,\\cdot)$, si $a\\cdot b = a\\cdot c$, alors on peut conclure que $b=c$.",
        answer: true,
        explanation: "Vrai. C'est la propriété de simplification à gauche : tout élément d'un groupe est simplifiable à gauche et à droite. On obtient $b=c$ en composant à gauche par le symétrique $a^{-1}$."
      },
      {
        type: "qcm",
        question: "Soit $(G,\\cdot)$ un groupe et $H$ une partie de $G$. La caractérisation du cours dit que $H$ est un sous-groupe de $G$ si et seulement si :",
        choices: [
          "$H$ contient le neutre de $G$ et est stable par la loi $\\cdot$ seulement.",
          "$H$ est non vide, stable par la loi $\\cdot$ et stable par passage au symétrique.",
          "$H$ est non vide et stable par passage au symétrique seulement.",
          "$H$ est stable par la loi $\\cdot$ et tout élément de $H$ admet un symétrique dans $G$ (pas forcément dans $H$)."
        ],
        answer: 1,
        explanation: "La proposition du cours donne exactement trois conditions : $H \\neq \\emptyset$, stabilité par la loi ($\\forall (x,x')\\in H^2, x\\cdot x' \\in H$) et stabilité par passage au symétrique ($\\forall x\\in H, x^{-1}\\in H$). Le symétrique doit appartenir à $H$."
      },
      {
        type: "qcm",
        question: "Soit $(G,\\cdot)$ un groupe et $(H_i)_{i\\in I}$ une famille de sous-groupes de $G$. Que peut-on affirmer en général ?",
        choices: [
          "La réunion $\\bigcup_{i\\in I} H_i$ est toujours un sous-groupe de $G$.",
          "Ni l'intersection ni la réunion ne sont en général des sous-groupes.",
          "L'intersection $\\bigcap_{i\\in I} H_i$ est un sous-groupe de $G$.",
          "L'intersection $\\bigcap_{i\\in I} H_i$ est un sous-groupe seulement si la famille est finie."
        ],
        answer: 2,
        explanation: "Le cours affirme que l'intersection de toute famille de sous-groupes est un sous-groupe de $G$, sans hypothèse de finitude. En revanche, une réunion de sous-groupes n'est en général pas un sous-groupe."
      },
      {
        type: "qcm",
        question: "Dans $(\\mathbb{Z},+)$, quel est le sous-groupe engendré par un élément $a\\in\\mathbb{Z}$ ?",
        choices: [
          "$\\{a^n \\mid n\\in \\mathbb{Z}\\}$.",
          "$\\{k \\in \\mathbb{Z} \\mid k \\text{ divise } a\\}$.",
          "$a\\mathbb{Z}=\\{k a \\mid k\\in \\mathbb{Z}\\}$.",
          "$\\{0, a, 2a, \\ldots\\}$."
        ],
        answer: 2,
        explanation: "Comme $\\mathbb{Z}$ est noté additivement, le sous-groupe engendré par $a$ est $\\langle a \\rangle = \\{n a \\mid n\\in \\mathbb{Z}\\}$, noté usuellement $a\\mathbb{Z}$. La notation $a^n$ correspond à une loi multiplicative, et on doit prendre tous les entiers relatifs $n\\in\\mathbb{Z}$."
      },
      {
        type: "vf",
        question: "Soient $(G,\\cdot)$ et $(G',\\vee)$ deux groupes de neutres $e$ et $e'$, et $f$ un morphisme de groupes de $G$ dans $G'$. Alors $f(e)=e'$ et pour tout $x\\in G$, $f(x^{-1}) = f(x)^{-1}$.",
        answer: true,
        explanation: "Vrai. Ce sont les deux premières propriétés du cours sur les morphismes de groupes : l'image du neutre est le neutre, et l'image du symétrique est le symétrique de l'image. La troisième donne $f(x^n)=f(x)^n$ pour $n\\in\\mathbb{N}$."
      },
      {
        type: "qcm",
        question: "Soit $f : (G,\\cdot) \\to (G',\\vee)$ un morphisme de groupes de neutres $e$ et $e'$. Laquelle des équivalences suivantes est correcte ?",
        choices: [
          "$f$ est injectif $\\Leftrightarrow \\mathrm{Im}(f)=\\{e'\\}$.",
          "$f$ est injectif $\\Leftrightarrow \\ker(f)=G$.",
          "$f$ est surjectif $\\Leftrightarrow \\ker(f)=\\{e\\}$.",
          "$f$ est injectif $\\Leftrightarrow \\ker(f)=\\{e\\}$."
        ],
        answer: 3,
        explanation: "Le cours donne la caractérisation : $f$ est injectif si et seulement si $\\ker(f)=\\{e\\}$. La surjectivité, elle, équivaut à $\\mathrm{Im}(f)=G'$. Attention à ne pas confondre noyau (dans $G$) et image (dans $G'$)."
      },
      {
        type: "qcm",
        question: "On considère le morphisme de groupes $f : (\\mathbb{Z},+) \\to (\\mathbb{Z}/6\\mathbb{Z},+)$ défini par $f(k)=\\overline{k}$. Quel est son noyau ?",
        choices: [
          "$6\\mathbb{Z}=\\{6m \\mid m\\in\\mathbb{Z}\\}$.",
          "$\\{\\overline{0}\\}$.",
          "$\\mathbb{Z}/6\\mathbb{Z}$.",
          "$\\{0,1,2,3,4,5\\}$."
        ],
        answer: 0,
        explanation: "Le noyau est $\\ker(f)=\\{k\\in\\mathbb{Z} \\mid \\overline{k}=\\overline{0}\\}=\\{k\\in\\mathbb{Z} \\mid 6 \\text{ divise } k\\}=6\\mathbb{Z}$. C'est un sous-groupe de $\\mathbb{Z}$ (l'ensemble de départ), pas un sous-ensemble de $\\mathbb{Z}/6\\mathbb{Z}$."
      },
      {
        type: "vf",
        question: "Tout groupe monogène est cyclique.",
        answer: false,
        explanation: "Faux. Un groupe monogène est un groupe engendré par un élément. Il est cyclique seulement s'il est monogène et fini. Par exemple $(\\mathbb{Z},+)$ est monogène (engendré par $1$) mais infini, donc non cyclique."
      },
      {
        type: "qcm",
        question: "Soit $n\\in\\mathbb{N}^*$. Lequel des énoncés suivants est exact concernant le groupe $(\\mathbb{Z}/n\\mathbb{Z},+)$ ?",
        choices: [
          "Il est cyclique et engendré par $\\overline{k}$ si et seulement si $k$ divise $n$.",
          "Il est cyclique et engendré par $\\overline{k}$ dès que $k \\wedge n = 1$.",
          "Il est cyclique mais seul $\\overline{1}$ l'engendre.",
          "Il n'est cyclique que lorsque $n$ est premier."
        ],
        answer: 1,
        explanation: "La proposition du cours affirme que $\\mathbb{Z}/n\\mathbb{Z}$ est un groupe cyclique engendré par tout élément $\\overline{k}$ tel que $k \\wedge n = 1$. Il peut donc avoir plusieurs générateurs, et cela ne dépend pas du fait que $n$ soit premier."
      },
      {
        type: "qcm",
        question: "Soit $(G,\\cdot)$ un groupe de neutre $e$ et $a\\in G$ un élément d'ordre fini $d$. Laquelle des assertions est vraie ?",
        choices: [
          "Pour tout entier $n$, $a^n=e \\Leftrightarrow n \\mid d$.",
          "$d$ est le plus grand entier $n$ tel que $a^n=e$.",
          "Pour tout entier $n$, $a^n=e \\Leftrightarrow d \\mid n$.",
          "$a^d$ est un générateur de $\\langle a \\rangle$."
        ],
        answer: 2,
        explanation: "Le cours donne : $d=\\min\\{n\\in\\mathbb{N}^* \\mid a^n=e\\}$ et, pour tout entier $n$, $a^n=e \\Leftrightarrow d \\mid n$. Le sens de la divisibilité est donc $d$ divise $n$, et non l'inverse."
      },
      {
        type: "vf",
        question: "Dans un anneau $(A,+,\\times)$, l'égalité $a\\times b = 0_A$ implique toujours $a=0_A$ ou $b=0_A$.",
        answer: false,
        explanation: "Faux. Cette propriété caractérise les anneaux intègres. Un anneau quelconque peut admettre des diviseurs de zéro : par exemple dans $\\mathbb{Z}/6\\mathbb{Z}$, on a $\\overline{2}\\times \\overline{3}=\\overline{0}$ alors que $\\overline{2}\\neq \\overline{0}$ et $\\overline{3}\\neq \\overline{0}$."
      },
      {
        type: "qcm",
        question: "Soit $(A,+,\\times)$ un anneau commutatif. Laquelle des propriétés suivantes définit un idéal $I$ de $A$ ?",
        choices: [
          "$(I,+)$ est un sous-groupe de $(A,+)$ et $I$ est absorbant : $\\forall a\\in I, \\forall x\\in A, a\\times x\\in I$.",
          "$(I,+)$ est un sous-groupe de $(A,+)$ et $I$ est stable par produit interne : $\\forall (a,b)\\in I^2, a\\times b\\in I$.",
          "$I$ contient $1_A$ et est stable par $+$ et par $\\times$.",
          "$I$ est un sous-anneau de $A$."
        ],
        answer: 0,
        explanation: "C'est la définition du cours : un idéal est un sous-groupe additif stable par produit externe (absorption par tout élément de $A$). Un idéal ne contient $1_A$ que dans le cas trivial $I=A$, ce qui le distingue d'un sous-anneau."
      },
      {
        type: "qcm",
        question: "Dans $(\\mathbb{Z},+,\\times)$, quels sont les idéaux ?",
        choices: [
          "Les parties de la forme $a\\mathbb{Z}=\\{a k \\mid k\\in\\mathbb{Z}\\}$ avec $a\\in\\mathbb{N}$.",
          "Uniquement $\\{0\\}$ et $\\mathbb{Z}$.",
          "Les sous-groupes finis de $(\\mathbb{Z},+)$.",
          "Les parties de la forme $\\{k\\in\\mathbb{Z} \\mid k \\ge a\\}$ avec $a\\in\\mathbb{N}$."
        ],
        answer: 0,
        explanation: "Le cours affirme que les idéaux de $\\mathbb{Z}$ sont exactement les $a\\mathbb{Z}$ pour $a\\in\\mathbb{N}$. Cela découle du fait que les sous-groupes de $(\\mathbb{Z},+)$ sont de cette forme et que ces sous-groupes sont aussi absorbants pour la multiplication."
      },
      {
        type: "vf",
        question: "Soient $m,n\\in\\mathbb{N}^*$ premiers entre eux. Le théorème chinois fournit un isomorphisme d'anneaux entre $\\mathbb{Z}/mn\\mathbb{Z}$ et $(\\mathbb{Z}/m\\mathbb{Z})\\times(\\mathbb{Z}/n\\mathbb{Z})$.",
        answer: true,
        explanation: "Vrai. Sous l'hypothèse $m\\wedge n=1$, l'application $\\varphi : \\overline{k}^{[mn]} \\mapsto (\\overline{k}^{[m]}, \\overline{k}^{[n]})$ est un isomorphisme d'anneaux. L'hypothèse « premiers entre eux » est indispensable."
      },
      {
        type: "qcm",
        question: "Soit $n\\ge 2$ un entier. Quand l'anneau $(\\mathbb{Z}/n\\mathbb{Z},+,\\times)$ est-il un corps ?",
        choices: [
          "Si et seulement si $n$ est un nombre premier.",
          "Si et seulement si $n$ est une puissance d'un nombre premier.",
          "Si et seulement si $n$ est impair.",
          "Pour tout entier $n\\ge 2$."
        ],
        answer: 0,
        explanation: "Le corollaire du cours indique que $\\mathbb{Z}/n\\mathbb{Z}$ est un corps si et seulement si $n$ est premier. Dans ce cas on le note $\\mathbb{F}_p$. Si $n$ est composé, il existe des diviseurs de zéro donc ce n'est pas un corps."
      },
      {
        type: "qcm",
        question: "Soit $n\\in\\mathbb{N}^*$ et $a\\in\\mathbb{Z}$ premier avec $n$. Quel énoncé est le théorème d'Euler du cours ?",
        choices: [
          "$a^{n} \\equiv a \\pmod{n}$.",
          "$a^{n-1} \\equiv 1 \\pmod{n}$ pour tout $n\\ge 2$.",
          "$\\varphi(a^n) \\equiv 1 \\pmod{n}$.",
          "$a^{\\varphi(n)} \\equiv 1 \\pmod{n}$."
        ],
        answer: 3,
        explanation: "Le théorème d'Euler affirme : si $a\\wedge n=1$, alors $a^{\\varphi(n)} \\equiv 1 \\pmod{n}$. L'énoncé $a^{n-1}\\equiv 1\\pmod{n}$ n'est valable en général que sous des hypothèses plus fortes (par exemple $n$ premier et $a$ non multiple de $n$, petit théorème de Fermat)."
      },
      {
        type: "qcm",
        question: "Soient $A,B\\in\\mathbb{K}[X]$ avec $A\\neq 0$. Que garantit la division euclidienne de $B$ par $A$ ?",
        choices: [
          "Il existe un unique couple $(Q,R)\\in\\mathbb{K}[X]^2$ tel que $B=AQ+R$ et $\\deg(R) \\le \\deg(A)$",
          "Il existe un couple $(Q,R)\\in\\mathbb{K}[X]^2$ tel que $B=AQ+R$, mais il n'est pas unique en général",
          "Il existe un unique couple $(Q,R)\\in\\mathbb{K}[X]^2$ tel que $B=AQ+R$ et $\\deg(Q) < \\deg(B)$",
          "Il existe un unique couple $(Q,R)\\in\\mathbb{K}[X]^2$ tel que $B=AQ+R$ et $\\deg(R) < \\deg(A)$"
        ],
        answer: 3,
        explanation: "C'est le théorème de division euclidienne dans $\\mathbb{K}[X]$ (cours, section polynômes) : pour $A\\neq 0$, le quotient $Q$ et le reste $R$ existent et sont uniques avec la condition stricte $\\deg(R) < \\deg(A)$ (avec la convention $\\deg(0)=-\\infty$). L'inégalité large ou l'unicité manquante sont des pièges classiques."
      }
    ]
  },
  5: {
    title: "Polynômes d'endomorphismes ou de matrices",
    questions: [
      {
        type: "qcm",
        question: "Soit $u\\in\\mathcal{L}(E)$ et $P=\\sum_{k=0}^{q} a_k X^k \\in \\mathbb{K}[X]$. Comment est défini l'endomorphisme $P(u)$ ?",
        choices: [
          "$P(u)=\\sum_{k=0}^{q} a_k^k u$, par distributivité",
          "$P(u)=\\sum_{k=0}^{q} a_k u^k$, avec la convention $u^0=\\mathrm{Id}_E$",
          "$P(u)=\\sum_{k=0}^{q} u(a_k) X^k$, en appliquant $u$ aux coefficients",
          "$P(u)$ n'est défini que si $u$ est inversible"
        ],
        answer: 1,
        explanation: "C'est la définition du cours : on substitue l'endomorphisme $u$ à l'indéterminée $X$, en posant $u^0=\\mathrm{Id}_E$ et $u^k=u\\circ\\cdots\\circ u$. Les coefficients $a_k\\in\\mathbb{K}$ restent des scalaires. Cette définition vaut aussi pour une matrice $A\\in\\mathcal{M}_n(\\mathbb{K})$ avec $A^0=I_n$."
      },
      {
        type: "vf",
        question: "Si $z$ est un vecteur propre de $u\\in\\mathcal{L}(E)$ associé à la valeur propre $\\lambda$, alors pour tout $P\\in\\mathbb{K}[X]$, $z$ est vecteur propre de $P(u)$ associé à la valeur propre $\\lambda$.",
        answer: false,
        explanation: "Faux. On a bien $P(u)(z)=P(\\lambda)z$ (car $u^k(z)=\\lambda^k z$), mais la valeur propre associée est $P(\\lambda)$, pas $\\lambda$ (sauf cas particulier). Le vecteur propre $z$ est le même, mais la valeur propre est transformée par le polynôme $P$."
      },
      {
        type: "qcm",
        question: "Soit $u\\in\\mathcal{L}(E)$ et $P$ un polynôme annulateur de $u$. Que peut-on dire des valeurs propres de $u$ ?",
        choices: [
          "Toute valeur propre de $u$ est racine de $P$",
          "Toute racine de $P$ est valeur propre de $u$",
          "Les valeurs propres de $u$ sont exactement les racines de $P$",
          "$P$ n'a aucun lien avec les valeurs propres de $u$ si $E$ est de dimension infinie"
        ],
        answer: 0,
        explanation: "Corollaire du cours : si $u(z)=\\lambda z$ avec $z\\neq 0$, alors $0=P(u)(z)=P(\\lambda)z$, donc $P(\\lambda)=0$. La réciproque est fausse en général : une racine d'un polynôme annulateur n'est pas forcément valeur propre (contre-exemple classique : $P$ peut avoir des racines supplémentaires)."
      },
      {
        type: "qcm",
        question: "Pour $u\\in\\mathcal{L}(E)$ fixé, l'application $\\varphi : \\mathbb{K}[X] \\to \\mathcal{L}(E)$, $P \\mapsto P(u)$ vérifie :",
        choices: [
          "C'est une application linéaire mais pas un morphisme d'anneaux",
          "C'est un morphisme d'algèbres, d'image $\\mathbb{K}[u]$ et de noyau un idéal de $\\mathbb{K}[X]$",
          "C'est un morphisme d'anneaux dont le noyau est toujours réduit à $\\{0\\}$",
          "C'est un isomorphisme d'algèbres dès que $E$ est de dimension finie"
        ],
        answer: 1,
        explanation: "Théorème du cours : $\\varphi$ est un morphisme d'algèbres. Son image est $\\mathbb{K}[u]=\\{P(u)\\mid P\\in\\mathbb{K}[X]\\}$, sous-algèbre commutative de $\\mathcal{L}(E)$. Son noyau est un idéal de $\\mathbb{K}[X]$ (l'idéal annulateur de $u$), non réduit à $\\{0\\}$ en dimension finie."
      },
      {
        type: "qcm",
        question: "Soit $u\\in\\mathcal{L}(E)$ avec $E$ de dimension finie. Que peut-on affirmer sur l'idéal annulateur de $u$ ?",
        choices: [
          "Il est réduit à $\\{0\\}$ car $(\\mathrm{Id},u,u^2,\\ldots)$ est toujours libre",
          "Il admet plusieurs générateurs unitaires distincts",
          "Il est égal à $\\mathbb{K}[X]$ tout entier",
          "Il n'est pas réduit à $\\{0\\}$ et admet un unique générateur unitaire, appelé polynôme minimal $\\pi_u$"
        ],
        answer: 3,
        explanation: "Définition du cours : en dimension finie $n$, la famille $(\\mathrm{Id},u,\\ldots,u^{n^2})$ est liée dans $\\mathcal{L}(E)$ (de dimension $n^2$), donc il existe un polynôme annulateur non nul. L'idéal annulateur est alors un idéal non nul de $\\mathbb{K}[X]$, qui est principal, engendré par un unique polynôme unitaire $\\pi_u$."
      },
      {
        type: "vf",
        question: "Le polynôme minimal $\\pi_u$ divise tout polynôme annulateur de $u$.",
        answer: true,
        explanation: "Vrai. Par définition, $\\pi_u$ est le générateur unitaire de l'idéal annulateur $I(u)=\\{P\\in\\mathbb{K}[X]\\mid P(u)=0\\}$. Ainsi $P(u)=0$ si et seulement si $\\pi_u$ divise $P$. C'est la propriété fondamentale qui permet de comparer $\\pi_u$ aux autres polynômes annulateurs."
      },
      {
        type: "qcm",
        question: "Soit $u\\in\\mathcal{L}(E)$ de polynôme minimal de degré $d$. Quelle est la dimension de $\\mathbb{K}[u]$ ?",
        choices: [
          "$\\dim(\\mathbb{K}[u])=n$ où $n=\\dim(E)$",
          "$\\dim(\\mathbb{K}[u])=d+1$ car on va jusqu'au degré $d$",
          "$\\mathbb{K}[u]$ est de dimension infinie",
          "$\\dim(\\mathbb{K}[u])=d$ et $(\\mathrm{Id}_E,u,\\ldots,u^{d-1})$ en est une base"
        ],
        answer: 3,
        explanation: "Proposition du cours : si $\\deg(\\pi_u)=d$, alors $(\\mathrm{Id}_E,u,\\ldots,u^{d-1})$ est libre (sinon on aurait un annulateur non nul de degré strictement inférieur à $d$) et génératrice de $\\mathbb{K}[u]$ (par division euclidienne par $\\pi_u$). Donc $\\dim(\\mathbb{K}[u])=d$."
      },
      {
        type: "qcm",
        question: "Que dit le théorème de Cayley-Hamilton pour une matrice $A\\in\\mathcal{M}_n(\\mathbb{K})$ ?",
        choices: [
          "Le polynôme minimal de $A$ est égal au polynôme caractéristique de $A$",
          "Toute racine du polynôme caractéristique annule $A$",
          "Le polynôme caractéristique $\\chi_A$ est un polynôme annulateur de $A$ : $\\chi_A(A)=0$",
          "$\\chi_A(A)$ est la matrice diagonale des valeurs propres"
        ],
        answer: 2,
        explanation: "Théorème de Cayley-Hamilton (version matricielle) : $\\chi_A(A)=0$. On en déduit que $\\pi_A$ divise $\\chi_A$ et que $\\deg(\\pi_A)\\le n$. Attention : $\\pi_A$ n'est pas toujours égal à $\\chi_A$ (par exemple pour l'identité, $\\pi_{\\mathrm{Id}}=X-1$ mais $\\chi_{\\mathrm{Id}}=(X-1)^n$)."
      },
      {
        type: "vf",
        question: "Soit $A\\in\\mathcal{M}_n(\\mathbb{K})$. Le polynôme minimal $\\pi_A$ a le même degré que le polynôme caractéristique $\\chi_A$.",
        answer: false,
        explanation: "Faux. On sait seulement que $\\pi_A$ divise $\\chi_A$, donc $\\deg(\\pi_A)\\le \\deg(\\chi_A)=n$. L'égalité est possible (matrice compagnon) mais pas générale. Exemple : $A=I_n$ avec $n\\ge 2$ donne $\\deg(\\pi_A)=1$ et $\\deg(\\chi_A)=n$."
      },
      {
        type: "qcm",
        question: "Soient $P_1,\\ldots,P_q\\in\\mathbb{K}[X]$ deux à deux premiers entre eux et $P=P_1\\cdots P_q$. Pour $u\\in\\mathcal{L}(E)$, on a :",
        choices: [
          "$\\ker(P(u))=\\bigcap_{k=1}^{q}\\ker(P_k(u))$",
          "$\\ker(P(u))=\\sum_{k=1}^{q}\\ker(P_k(u))$ mais la somme n'est pas forcément directe",
          "$\\ker(P(u))=\\bigoplus_{k=1}^{q}\\ker(P_k(u))$ (lemme de décomposition des noyaux)",
          "L'égalité nécessite que $P$ soit le polynôme caractéristique de $u$"
        ],
        answer: 2,
        explanation: "C'est le lemme de décomposition des noyaux : si les $P_k$ sont deux à deux premiers entre eux, les noyaux $\\ker(P_k(u))$ sont en somme directe et leur somme vaut $\\ker(P(u))$. L'hypothèse « premiers entre eux » est essentielle ; le résultat vaut pour tout polynôme annulateur ou non."
      },
      {
        type: "qcm",
        question: "Soit $u\\in\\mathcal{L}(E)$, $E$ de dimension finie. Laquelle de ces caractérisations de la diagonalisabilité est correcte ?",
        choices: [
          "$u$ est diagonalisable ssi son polynôme caractéristique est scindé",
          "$u$ est diagonalisable ssi $\\chi_u(u)=0$",
          "$u$ est diagonalisable ssi $u$ admet un polynôme annulateur scindé à racines simples",
          "$u$ est diagonalisable ssi $\\pi_u=\\chi_u$"
        ],
        answer: 2,
        explanation: "Théorème du cours : $u$ est diagonalisable ssi il admet un polynôme annulateur scindé à racines simples, ce qui équivaut aussi à $\\pi_u$ scindé à racines simples. Un polynôme caractéristique scindé garantit seulement la trigonalisation. Cayley-Hamilton $\\chi_u(u)=0$ est toujours vrai en dimension finie."
      },
      {
        type: "qcm",
        question: "On considère $u\\in\\mathcal{L}(E)$ de dimension finie. Si $F$ est un sous-espace stable par $u$ et si $u$ est diagonalisable, que dire de l'endomorphisme induit $\\tilde u_F$ ?",
        choices: [
          "$\\tilde u_F$ est diagonalisable",
          "$\\tilde u_F$ est diagonalisable seulement si $F$ est un sous-espace propre",
          "$\\tilde u_F$ n'est pas forcément diagonalisable",
          "$\\tilde u_F$ est nilpotent"
        ],
        answer: 0,
        explanation: "Proposition du cours : si $u$ est diagonalisable, il admet un polynôme annulateur scindé à racines simples $P$. Comme $F$ est stable, $P(\\tilde u_F)=0$ aussi, donc $\\tilde u_F$ admet un polynôme annulateur scindé à racines simples : il est diagonalisable."
      },
      {
        type: "vf",
        question: "Deux endomorphismes diagonalisables qui commutent sont diagonalisables dans une même base.",
        answer: true,
        explanation: "Vrai. C'est la propriété de codiagonalisation (cours) : si $u$ et $v$ sont diagonalisables et commutent, alors les sous-espaces propres de $u$ sont stables par $v$, les induits de $v$ y sont diagonalisables, et on recolle une base commune de diagonalisation. La réciproque est vraie aussi : deux endomorphismes diagonalisables dans une même base commutent."
      },
      {
        type: "qcm",
        question: "Soit $u\\in\\mathcal{L}(E)$ et $\\lambda$ une valeur propre de multiplicité $\\alpha$ dans $\\chi_u$. Le sous-espace caractéristique de $u$ associé à $\\lambda$ est :",
        choices: [
          "$\\ker((u-\\lambda \\mathrm{Id})^{\\alpha})$",
          "$\\ker(u-\\lambda \\mathrm{Id})$",
          "$\\ker((u-\\lambda \\mathrm{Id})^{n})$ où $n=\\dim(E)$ uniquement, sans lien avec $\\alpha$",
          "$\\mathrm{Im}((u-\\lambda \\mathrm{Id})^{\\alpha})$"
        ],
        answer: 0,
        explanation: "Définition du cours : le sous-espace caractéristique associé à la valeur propre $\\lambda$ de multiplicité $\\alpha$ est $\\ker((u-\\lambda \\mathrm{Id})^{\\alpha})$. Il contient le sous-espace propre $\\ker(u-\\lambda \\mathrm{Id})$ et sa dimension vaut $\\alpha$ (proposition du cours)."
      },
      {
        type: "qcm",
        question: "Soit $u\\in\\mathcal{L}(E)$ dont le polynôme caractéristique est scindé sur $\\mathbb{K}$. Quelle propriété est vraie ?",
        choices: [
          "Les sous-espaces caractéristiques sont en somme directe et leur somme vaut $E$",
          "Les sous-espaces propres sont en somme directe et leur somme vaut toujours $E$",
          "Les sous-espaces caractéristiques sont toujours égaux aux sous-espaces propres",
          "$u$ est nécessairement diagonalisable"
        ],
        answer: 0,
        explanation: "Proposition du cours : la somme des sous-espaces caractéristiques est directe, et elle vaut $E$ si et seulement si $\\chi_u$ est scindé sur $\\mathbb{K}$. Les sous-espaces propres, eux, ne donnent $E$ que dans le cas diagonalisable. Sous-espace propre et caractéristique coïncident seulement en multiplicité 1 (ou cas diagonalisable)."
      },
      {
        type: "vf",
        question: "Si $\\chi_u$ est scindé sur $\\mathbb{K}$, alors $u$ s'écrit de façon unique sous la forme $u=d+n$ avec $d$ diagonalisable, $n$ nilpotent et $d\\circ n=n\\circ d$ (décomposition de Dunford).",
        answer: true,
        explanation: "Vrai (résultat de cours, souvent présenté comme corollaire/théorème selon la fiche). Le scindage de $\\chi_u$ permet de travailler sur les sous-espaces caractéristiques ; la restriction de $u$ y est $\\lambda \\mathrm{Id}+n_\\lambda$ avec $n_\\lambda$ nilpotent. On obtient $d$ diagonalisable et $n$ nilpotent qui commutent."
      },
      {
        type: "qcm",
        question: "Soit $A\\in\\mathcal{M}_n(\\mathbb{K})$ telle que $A^2=A$. Que peut-on en déduire ?",
        choices: [
          "$A$ n'est pas diagonalisable car $X^2-X$ n'est pas le polynôme caractéristique",
          "$A$ est inversible",
          "$A$ est nilpotente",
          "$A$ est diagonalisable car $X^2-X=X(X-1)$ est annulateur scindé à racines simples"
        ],
        answer: 3,
        explanation: "Le polynôme $P=X^2-X=X(X-1)$ annule $A$ et est scindé à racines simples ($0$ et $1$). Le théorème de diagonalisabilité du cours s'applique : $A$ est diagonalisable, et ses valeurs propres possibles sont parmi $\\{0,1\\}$. C'est l'application directe classique du critère par polynôme annulateur."
      },
      {
        type: "qcm",
        question: "Soit $u\\in\\mathcal{L}(E)$ (dimension finie) de polynôme minimal $\\pi_u=(X-2)^2(X+1)$. Laquelle des affirmations est correcte ?",
        choices: [
          "$u$ est diagonalisable car $\\pi_u$ est scindé",
          "$u$ n'est pas diagonalisable, ses valeurs propres sont $2$ et $-1$, et $\\chi_u$ est scindé",
          "La seule valeur propre de $u$ est $2$",
          "$u$ est inversible car $0$ n'est pas racine de $\\pi_u$, mais $u$ est diagonalisable"
        ],
        answer: 1,
        explanation: "Les valeurs propres sont exactement les racines de $\\pi_u$ (et aussi de $\\chi_u$) : ici $2$ et $-1$, donc $0$ n'est pas valeur propre et $u$ est inversible. Mais $\\pi_u$ a une racine double $(2)$, donc il n'est pas à racines simples : $u$ n'est pas diagonalisable. Comme $\\pi_u$ divise $\\chi_u$ et $\\pi_u$ est scindé, $\\chi_u$ l'est aussi."
      }
    ]
  },
  6: {
    title: "Espaces vectoriels normés",
    questions: [
      {
        type: "qcm",
        question: "Pourquoi $N(f) = \\int_0^1 |f(t)|\\,dt$ définit-il une norme sur $\\mathcal{C}([0,1],\\mathbb{R})$, mais pas sur l'espace vectoriel de toutes les fonctions de $[0,1]$ dans $\\mathbb{R}$ ?",
        choices: [
          "L'inégalité triangulaire n'est vérifiée que par les fonctions continues",
          "L'homogénéité impose $f \\ge 0$",
          "L'intégrale n'est pas finie pour certaines fonctions continues",
          "La séparation peut échouer pour une fonction non continue non nulle"
        
        ],
        answer: 3,
        explanation: "La séparation exige que $N(f)=0 \\Rightarrow f=0$. Sur les fonctions quelconques, une fonction non nulle nulle partout sauf en un point donne $\\int_0^1 |f(t)|\\,dt = 0$. Sur $\\mathcal{C}([0,1],\\mathbb{R})$, une fonction continue positive d'intégrale nulle est identiquement nulle. L'homogénéité et l'inégalité triangulaire restent vraies dans tous les cas."
      },
      {
        type: "qcm",
        question: "Dans un espace vectoriel normé réel, soit $x \\neq 0$. Le vecteur unitaire associé à $-3x$ est :",
        choices: [
          "$-\\dfrac{x}{\\|x\\|}$",
          "$\\dfrac{x}{\\|x\\|}$",
          "$-\\dfrac{3x}{\\|x\\|}$",
          "$\\dfrac{3x}{\\|x\\|}$"
        
        ],
        answer: 0,
        explanation: "Le vecteur unitaire associé à $u \\neq 0$ est $\\frac{u}{\\|u\\|}$. Ici $\\frac{-3x}{\\|-3x\\|} = \\frac{-3x}{3\\|x\\|} = -\\frac{x}{\\|x\\|}$ par homogénéité de la norme ($|-3|=3$). Les vecteurs $\\frac{3x}{\\|x\\|}$ et $-\\frac{3x}{\\|x\\|}$ ont pour norme $3$, pas $1$."
      },
      {
        type: "vf",
        question: "Pour tous vecteurs $x$ et $y$ d'un espace vectoriel normé, on a $\\|x\\| - \\|y\\| \\le \\|x - y\\|$.",
        answer: true,
        explanation: "Vrai. Par l'inégalité triangulaire, $\\|x\\| = \\|(x-y)+y\\| \\le \\|x-y\\| + \\|y\\|$, d'où $\\|x\\| - \\|y\\| \\le \\|x-y\\|$. En échangeant les rôles de $x$ et $y$, on obtient $\\|y\\| - \\|x\\| \\le \\|y-x\\| = \\|x-y\\|$, ce qui réunit les deux inégalités en $|\\|x\\|-\\|y\\|| \\le \\|x-y\\|$ (un des 'seconds côtés' de l'inégalité triangulaire du cours)."
      },
      {
        type: "vf",
        question: "Soit $A$ une partie non vide d'un espace vectoriel normé. Si la distance $d(x,A) = \\inf_{y \\in A} \\|x-y\\|$ vaut $0$, alors $x \\in A$.",
        answer: false,
        explanation: "Faux. $d(x,A)=0$ signifie qu'il y a dans $A$ des points arbitrairement proches de $x$, pas nécessairement $x$ lui-même. Contre-exemple dans $\\mathbb{R}$ muni de $|\\cdot|$ : pour $A = ]0,1]$ et $x = 0$, on a $d(0,A) = \\inf_{y \\in ]0,1]} y = 0$ alors que $0 \\notin A$. En revanche $d(x,A)=0$ équivaut à dire que $x$ est adhérent à $A$."
      },
      {
        type: "qcm",
        question: "Pour tout vecteur $x = (x_1, \\dots, x_n) \\in \\mathbb{K}^n$, quelle inégalité entre les normes $\\|\\cdot\\|_1, \\|\\cdot\\|_2, \\|\\cdot\\|_\\infty$ est toujours vraie ?",
        choices: [
          "$\\|x\\|_1 \\le \\|x\\|_2 \\le \\|x\\|_\\infty$",
          "$\\|x\\|_2 \\le \\|x\\|_\\infty \\le \\|x\\|_1$",
          "$\\|x\\|_\\infty \\le \\|x\\|_2 \\le \\|x\\|_1$",
          "$\\|x\\|_\\infty \\le \\|x\\|_1 \\le \\|x\\|_2$"
        
        ],
        answer: 2,
        explanation: "On a $\\|x\\|_2^2 = \\sum_{k=1}^n |x_k|^2 \\ge \\max_k |x_k|^2 = \\|x\\|_\\infty^2$, donc $\\|x\\|_\\infty \\le \\|x\\|_2$. Ensuite $\\|x\\|_1^2 = \\left(\\sum |x_k|\\right)^2 = \\sum |x_k|^2 + \\sum_{i \\neq j} |x_i||x_j| \\ge \\sum |x_k|^2 = \\|x\\|_2^2$ (les $|x_k|$ sont positifs), donc $\\|x\\|_2 \\le \\|x\\|_1$."
      },
      {
        type: "qcm",
        question: "Pour $x = (1, 1, \\dots, 1) \\in \\mathbb{R}^n$, que vaut le rapport $\\dfrac{\\|x\\|_1}{\\|x\\|_\\infty}$ ?",
        choices: [
          "$1$",
          "$\\sqrt{n}$",
          "$n$",
          "$\\dfrac{1}{n}$"
        
        ],
        answer: 2,
        explanation: "On calcule directement à partir des définitions : $\\|x\\|_1 = 1 + \\dots + 1 = n$ ($n$ termes) et $\\|x\\|_\\infty = \\max(1, \\dots, 1) = 1$. Le rapport vaut donc $n$. À $n$ fixé, cela reste une constante finie (les normes sont équivalentes en dimension finie), mais elle croît avec la dimension."
      },
      {
        type: "qcm",
        question: "On munit $E = \\mathbb{R}^2 \\times \\mathbb{R}$ de la norme produit du cours associée à $\\|\\cdot\\|_1$ sur $\\mathbb{R}^2$ et à $|\\cdot|$ sur $\\mathbb{R}$. Que vaut la norme de $X = ((3, -1), 2)$ ?",
        choices: [
          "$3$",
          "$4$",
          "$6$",
          "$8$"
        
        ],
        answer: 1,
        explanation: "La norme produit du cours est le maximum des normes des composantes : $\\|X\\| = \\max(\\|(3,-1)\\|_1, |2|)$. Or $\\|(3,-1)\\|_1 = |3| + |-1| = 4$ et $|2| = 2$, donc $\\|X\\| = \\max(4,2) = 4$ (et non la somme $6$, qui correspondrait à une autre norme sur le produit)."
      },
      {
        type: "vf",
        question: "Le théorème d'équivalence des normes permet d'affirmer que $\\|f\\|_1 = \\int_0^1 |f(t)|\\,dt$ et $\\|f\\|_\\infty = \\sup_{t \\in [0,1]} |f(t)|$ sont équivalentes sur $\\mathcal{C}([0,1], \\mathbb{R})$.",
        answer: false,
        explanation: "Faux. Le théorème du cours affirme l'équivalence de toutes les normes uniquement sur un espace vectoriel de dimension finie. Or $\\mathcal{C}([0,1],\\mathbb{R})$ est de dimension infinie (les fonctions $t \\mapsto t^k$ forment une famille libre infinie) : on ne peut donc pas invoquer ce théorème pour conclure."
      },
      {
        type: "qcm",
        question: "Pour $n \\in \\mathbb{N}^*$, on considère $f_n : [0,1] \\to \\mathbb{R}$ définie par $f_n(t) = t^n$, avec $\\|f\\|_1 = \\int_0^1 |f(t)|\\,dt$ et $\\|f\\|_\\infty = \\sup_{t \\in [0,1]} |f(t)|$. Que vaut la limite du couple $(\\|f_n\\|_1, \\|f_n\\|_\\infty)$ ?",
        choices: [
          "$(1, 1)$",
          "$(0, 0)$",
          "$(1, 0)$",
          "$(0, 1)$"
        
        ],
        answer: 3,
        explanation: "Sur $[0,1]$, on a $f_n(t) = t^n \\ge 0$. D'une part $\\|f_n\\|_1 = \\int_0^1 t^n\\,dt = \\frac{1}{n+1} \\xrightarrow[n \\to +\\infty]{} 0$. D'autre part la fonction $t \\mapsto t^n$ est croissante sur $[0,1]$, donc $\\|f_n\\|_\\infty = \\sup_{t \\in [0,1]} t^n = f_n(1) = 1$ pour tout $n$, et la seconde coordonnée tend vers $1$."
      },
      {
        type: "qcm",
        question: "Soient $N_1$ et $N_2$ deux normes sur un espace vectoriel $E$ telles que $N_1$ soit dominée par $N_2$. Si une suite $(u_n)$ de $E$ converge vers $L$ pour la norme $N_2$, alors :",
        choices: [
          "$(u_n)$ converge aussi vers $L$ pour la norme $N_1$",
          "$(u_n)$ converge pour la norme $N_1$, mais vers une limite différente de $L$ en général",
          "$(u_n)$ converge pour $N_1$ si et seulement si $N_2$ est aussi dominée par $N_1$",
          "On ne peut rien affirmer concernant la convergence pour $N_1$"
        
        ],
        answer: 0,
        explanation: "C'est la proposition du cours sur la convergence pour une norme dominée. $N_1$ dominée par $N_2$ signifie qu'il existe $\\lambda > 0$ tel que $N_1(x) \\le \\lambda N_2(x)$ pour tout $x$. En appliquant cela à $u_n - L$ : $N_1(u_n - L) \\le \\lambda N_2(u_n - L)$. Le membre de droite tend vers $0$, donc $N_1(u_n - L) \\to 0$, c'est-à-dire $u_n \\to L$ pour $N_1$."
      },
      {
        type: "vf",
        question: "Si une suite $(u_n)$ d'un espace vectoriel normé admet une valeur d'adhérence $a$, alors la suite converge vers $a$.",
        answer: false,
        explanation: "Faux. Une valeur d'adhérence est la limite d'une suite extraite, ce qui ne dit rien sur le reste de la suite. Exemple dans $\\mathbb{R}$ : $u_n = (-1)^n$ diverge mais admet $1$ et $-1$ comme valeurs d'adhérence. C'est la réciproque qui est vraie (proposition du cours) : si $u_n \\to L$, toute suite extraite converge aussi vers $L$, donc $L$ est la seule valeur d'adhérence."
      },
      {
        type: "qcm",
        question: "Dans un espace vectoriel normé, laquelle de ces affirmations sur les ouverts et les fermés est correcte ?",
        choices: [
          "Toute intersection d'ouverts est un ouvert, mais une réunion infinie d'ouverts peut ne pas être un ouvert.",
          "Toute réunion d'ouverts est un ouvert, mais une intersection infinie d'ouverts peut ne pas être un ouvert.",
          "Toute réunion de fermés est un fermé, et toute intersection de fermés est un fermé.",
          "Toute boule fermée de rayon strictement positif est un ouvert."
        
        ],
        answer: 1,
        explanation: "Le cours énonce la stabilité des ouverts par réunion quelconque et par intersection finie (pas infinie) : par exemple dans $\\mathbb{R}$, $\\bigcap_{n \\ge 1} \\left]-\\frac{1}{n}, \\frac{1}{n}\\right[ = \\{0\\}$, qui n'est pas un ouvert. Symétriquement, les fermés sont stables par intersection quelconque et par réunion finie, mais pas par réunion infinie."
      },
      {
        type: "qcm",
        question: "Soit $A$ une partie d'un espace vectoriel normé $(E, \\|\\cdot\\|)$. Quelle propriété caractérise le fait que $A$ soit un fermé de $E$ ?",
        choices: [
          "Toute suite convergente d'éléments de $A$ a sa limite dans $A$.",
          "Toute suite d'éléments de $A$ converge vers un élément de $A$.",
          "Toute suite d'éléments de $A$ admet une suite extraite qui converge vers un élément de $A$.",
          "Toute suite convergente d'éléments de $E \\setminus A$ a sa limite dans $E \\setminus A$."
        
        ],
        answer: 0,
        explanation: "C'est la caractérisation séquentielle des fermés (corollaire du cours) : on ne demande pas qu'une suite quelconque converge, seulement que si une suite de points de $A$ converge, sa limite reste dans $A$. L'énoncé sur les suites de $E \\setminus A$ caractérise au contraire le fait que $E \\setminus A$ soit fermé, c'est-à-dire que $A$ soit ouvert."
      },
      {
        type: "vf",
        question: "Deux normes équivalentes $N_1$ et $N_2$ sur un espace vectoriel $E$ ont exactement les mêmes ouverts et les mêmes fermés.",
        answer: true,
        explanation: "Vrai. Le cours établit l'invariance de la topologie pour deux normes équivalentes : une partie $A$ est ouverte (resp. fermée) pour $N_1$ si et seulement si elle l'est pour $N_2$, et l'intérieur comme l'adhérence sont également les mêmes. Concrètement, toute boule de centre $a$ pour l'une des normes contient une boule de centre $a$ pour l'autre."
      },
      {
        type: "qcm",
        question: "Dans $\\mathbb{R}$ muni de la valeur absolue, que valent l'intérieur $\\mathring{\\mathbb{Q}}$ et l'adhérence $\\overline{\\mathbb{Q}}$ de $\\mathbb{Q}$ ?",
        choices: [
          "$\\mathring{\\mathbb{Q}} = \\mathbb{Q}$ et $\\overline{\\mathbb{Q}} = \\mathbb{R}$",
          "$\\mathring{\\mathbb{Q}} = \\emptyset$ et $\\overline{\\mathbb{Q}} = \\mathbb{Q}$",
          "$\\mathring{\\mathbb{Q}} = \\mathbb{R}$ et $\\overline{\\mathbb{Q}} = \\mathbb{R}$",
          "$\\mathring{\\mathbb{Q}} = \\emptyset$ et $\\overline{\\mathbb{Q}} = \\mathbb{R}$"
        
        ],
        answer: 3,
        explanation: "Un rationnel $r$ n'est pas intérieur à $\\mathbb{Q}$ car toute boule ouverte de centre $r$ contient des irrationnels : donc $\\mathring{\\mathbb{Q}} = \\emptyset$. Pour tout réel $x$ et tout rayon $r > 0$, la boule $]x-r, x+r[$ contient au moins un rationnel, donc tout $x \\in \\mathbb{R}$ est adhérent à $\\mathbb{Q}$ et $\\overline{\\mathbb{Q}} = \\mathbb{R}$ ($\\mathbb{Q}$ est dense dans $\\mathbb{R}$)."
      },
      {
        type: "qcm",
        question: "Pour deux parties quelconques $A$ et $B$ d'un espace vectoriel normé, quelle relation est toujours vraie ?",
        choices: [
          "$\\overline{A} \\cap \\overline{B} \\subset \\overline{A \\cap B}$",
          "$\\mathring{A \\cup B} \\subset \\mathring{A} \\cup \\mathring{B}$",
          "$\\overline{A \\cap B} \\subset \\overline{A} \\cap \\overline{B}$",
          "$\\mathring{A \\cap B} \\supset \\mathring{A} \\cup \\mathring{B}$"
        
        ],
        answer: 2,
        explanation: "Comme $A \\cap B \\subset A$ et $A \\cap B \\subset B$, la croissance du passage à l'adhérence donne $\\overline{A \\cap B} \\subset \\overline{A}$ et $\\overline{A \\cap B} \\subset \\overline{B}$, d'où l'inclusion proposée. Pour les autres options : la croissance de l'intérieur donne $\\mathring{A \\cap B} \\subset \\mathring{A} \\cap \\mathring{B}$, ce qui invalide l'option $\\mathring{A \\cap B} \\supset \\mathring{A} \\cup \\mathring{B}$ en général (prendre $A = [0,1]$, $B = [-1,0]$). Et pour les fermés, avec $A = ]0,1[$ et $B = ]1,2[$ dans $\\mathbb{R}$, $\\overline{A} \\cap \\overline{B} = \\{1\\}$ mais $\\overline{A \\cap B} = \\emptyset$ ; enfin avec $A = ]0,1[$, $B = [1,2]$, on a $1 \\in \\mathring{A \\cup B}$ mais $1 \\notin \\mathring{A} \\cup \\mathring{B}$."
      },
      {
        type: "qcm",
        question: "Dans $\\mathbb{R}$ muni de la valeur absolue, soit $A = \\left[0, \\tfrac{1}{2}\\right[ \\,\\cup\\, \\left]\\tfrac{1}{2}, 1\\right[$. Quelle est la frontière $\\text{Fr}(A)$ ?",
        choices: [
          "$\\{0, 1\\}$",
          "$\\{0, \\tfrac{1}{2}, 1\\}$",
          "$\\{\\tfrac{1}{2}\\}$",
          "$[0, 1]$"
        
        ],
        answer: 1,
        explanation: "Par définition du cours, $\\text{Fr}(A) = \\overline{A} \\setminus \\mathring{A}$. On a $\\overline{A} = [0,1]$ et $\\mathring{A} = \\left]0, \\tfrac{1}{2}\\right[ \\,\\cup\\, \\left]\\tfrac{1}{2}, 1\\right[$ ($0$ n'est pas intérieur car $A \\subset [0,1]$, et $\\tfrac{1}{2} \\notin A$). Ainsi $\\text{Fr}(A) = \\{0, \\tfrac{1}{2}, 1\\}$. Remarque : $0 \\in A$ appartient bien à la frontière de $A$."
      },
      {
        type: "qcm",
        question: "Dans $\\mathbb{R}$ muni de la valeur absolue, soit $A = [0, 2]$ et $V = [0, 1[$ (partie de $A$). Laquelle de ces affirmations est correcte ?",
        choices: [
          "$V$ est un ouvert relatif de $A$, mais n'est pas un ouvert de $\\mathbb{R}$.",
          "$V$ est un ouvert de $\\mathbb{R}$.",
          "$V$ n'est ni un ouvert de $\\mathbb{R}$ ni un ouvert relatif de $A$.",
          "$V$ est un fermé de $\\mathbb{R}$, et donc un fermé relatif de $A$."
        
        ],
        answer: 0,
        explanation: "Le cours caractérise les ouverts relatifs de $A$ comme les intersections de $A$ avec un ouvert de $\\mathbb{R}$ : ici $V = A \\cap \\left]-1, 1\\right[$, donc $V$ est un ouvert relatif de $A$. Mais $V$ n'est pas un ouvert de $\\mathbb{R}$, car $0 \\in V$ n'y est pas intérieur (toute boule $]-\\varepsilon, \\varepsilon[$ contient des négatifs). Ce n'est pas non plus un fermé de $\\mathbb{R}$ : $1$ est adhérent à $V$ sans appartenir à $V$."
      }
    ]
  },
  7: {
    title: "Continuité et compacité",
    questions: [
      {
        type: "qcm",
        question: "Soit $f : A \\subset E \\to F$, $a \\in \\overline{A}$ et $L \\in F$. Laquelle de ces écritures est la définition correcte de $\\lim_{x \\to a} f(x) = L$ ?",
        choices: [
          "$\\forall \\alpha > 0,\\; \\exists \\epsilon > 0 \\text{ tel que } \\forall x \\in A,\\; \\|x-a\\|_E \\le \\alpha \\Rightarrow \\|f(x)-L\\|_F \\le \\epsilon$",
          "$\\exists \\alpha > 0,\\; \\forall \\epsilon > 0,\\; \\forall x \\in A,\\; \\|x-a\\|_E \\le \\alpha \\Rightarrow \\|f(x)-L\\|_F \\le \\epsilon$",
          "$\\forall \\epsilon > 0,\\; \\exists \\alpha > 0 \\text{ tel que } \\forall x \\in E,\\; \\|x-a\\|_E \\le \\alpha \\Rightarrow \\|f(x)-L\\|_F \\le \\epsilon$",
          "$\\forall \\epsilon > 0,\\; \\exists \\alpha > 0 \\text{ tel que } \\forall x \\in A,\\; \\|x-a\\|_E \\le \\alpha \\Rightarrow \\|f(x)-L\\|_F \\le \\epsilon$"
        
        ],
        answer: 3,
        explanation: "C'est la définition du cours : pour tout seuil $\\epsilon>0$ on trouve un voisinage de rayon $\\alpha>0$ tel que les points de $A$ (et seulement de $A$) dans ce voisinage ont une image $\\epsilon$-proche de $L$. Inverser $\\epsilon$ et $\\alpha$ change totalement le sens, et la variable $x$ doit parcourir $A$, pas tout l'espace $E$."
      },
      {
        type: "qcm",
        question: "Soit $f : A \\subset E \\to F$ et $a \\in \\overline{A}$. On suppose que $\\lim_{x \\to a} f(x) = L$. Que peut-on conclure si $a \\in A$ ?",
        choices: [
          "$f$ est prolongeable par continuité en $a$ en posant $f(a)=L$",
          "On ne peut rien conclure sans hypothèse supplémentaire sur $f$",
          "$L = f(a)$ et $f$ est continue en $a$",
          "$L$ peut être différent de $f(a)$"
        
        
        ],
        answer: 2,
        explanation: "Le cours distingue deux cas. Si $a \\in A$, la définition impose $L = f(a)$ (en prenant $x=a$ dans le voisinage), ce qui signifie exactement que $f$ est continue en $a$. Le cas « prolongeable par continuité » correspond au second cas, $a \\in \\overline{A} \\setminus A$."
      },
      {
        type: "vf",
        question: "Soit $f : A \\subset E \\to F$ et $a \\in \\overline{A}$. La caractérisation séquentielle affirme que $\\lim_{x \\to a} f(x)=L$ si et seulement si, pour toute suite $(u_n)$ de $A$ convergeant vers $a$, la suite $(f(u_n))$ converge vers $L$.",
        answer: true,
        explanation: "Vrai. C'est la proposition 1 du cours (caractérisation séquentielle). Elle permet de montrer qu'une limite n'existe pas en exhibant deux suites de $A$ tendant vers $a$ dont les images ont des limites différentes, ou d'obtenir une limite en ramenant le problème à des suites."
      },
      {
        type: "qcm",
        question: "Soit $f=(f_1, \\dots, f_p)$ une fonction de $A \\subset E$ dans un produit $F = F_1 \\times \\cdots \\times F_p$ muni de la norme produit, et $a \\in \\overline{A}$. Quelle assertion est correcte ?",
        choices: [
          "$f$ admet une limite en $a$ si et seulement si au moins une composante $f_k$ admet une limite en $a$",
          "Il suffit que $f_1$ ait une limite pour que $f$ ait une limite",
          "$f$ admet la limite $L=(L_1,\\dots,L_p)$ en $a$ si et seulement si chaque composante $f_k$ admet la limite $L_k$ en $a$",
          "La convergence de $f$ dépend de la norme produit choisie, même en dimension finie"
        
        
        ],
        answer: 2,
        explanation: "C'est la proposition du cours sur la limite dans un espace produit : la convergence a lieu composante par composante. Toutes les composantes doivent converger (vers les composantes correspondantes de $L$), et la réciproque est vraie. En dimension finie, le choix de la norme produit ne change pas la notion de convergence (normes équivalentes)."
      },
      {
        type: "qcm",
        question: "Soient $f$ et $g$ deux fonctions continues de $A \\subset E$ dans $F$. On suppose que $f$ et $g$ coïncident sur une partie $D$ dense dans $A$. Que peut-on conclure ?",
        choices: [
          "$f = g$ sur $D$ seulement",
          "$f = g$ sur $A$ seulement si $A$ est compact",
          "On ne peut rien conclure sans hypothèse de dimension finie",
          "$f = g$ sur $A$"
        
        ],
        answer: 3,
        explanation: "C'est le principe de prolongement par densité (proposition du cours) : deux fonctions continues qui coïncident sur une partie dense coïncident sur tout $A$. La densité donne, pour tout $x \\in A$, une suite de $D$ tendant vers $x$, et la continuité transmet l'égalité à la limite."
      },
      {
        type: "qcm",
        question: "Soit $f : A \\subset E \\to F$. Laquelle de ces caractérisations de la continuité de $f$ sur $A$ est donnée par le cours ?",
        choices: [
          "L'image réciproque par $f$ de tout ouvert (resp. fermé) de $F$ est un ouvert relatif (resp. fermé relatif) de $A$",
          "L'image directe par $f$ de tout ouvert de $A$ est un ouvert de $F$",
          "L'image réciproque par $f$ de toute boule de $F$ est une boule de $A$",
          "L'image directe par $f$ de tout fermé de $A$ est un fermé de $F$"
        
        
        ],
        answer: 0,
        explanation: "Le cours caractérise la continuité globale par les images réciproques : $f$ est continue sur $A$ ssi $f^{-1}(\\Omega)$ est un ouvert relatif de $A$ pour tout ouvert $\\Omega$ de $F$ (et de même pour les fermés). Les images directes d'ouverts ou de fermés ne sont en général ni ouvertes ni fermées."
      },
      {
        type: "vf",
        question: "Si $f : A \\subset E \\to F$ est lipschitzienne sur $A$, alors $f$ est uniformément continue sur $A$.",
        answer: true,
        explanation: "Vrai. Si $\\|f(x)-f(y)\\_F \\le k \\|x-y\\|_E$, alors pour $\\epsilon>0$ il suffit de prendre $\\alpha = \\epsilon/k$ (pour $k>0$) : $\\|x-y\\_E \\le \\alpha$ implique $\\|f(x)-f(y)\\_F \\le \\epsilon$. C'est la première implication de la chaîne du cours : lipschitzienne $\\Rightarrow$ uniformément continue $\\Rightarrow$ continue."
      },
      {
        type: "vf",
        question: "Toute fonction continue sur $A$ est uniformément continue sur $A$.",
        answer: false,
        explanation: "Faux. La réciproque de « uniformément continue $\\Rightarrow$ continue » est fausse en général. Contre-exemple classique : $f(x)=x^2$ est continue sur $\\mathbb{R}$ mais pas uniformément continue sur $\\mathbb{R}$ (l'écart $|f(x+\\delta)-f(x)|$ grandit avec $x$). Le théorème de Heine donne cependant cette réciproque lorsque $A$ est compacte."
      },
      {
        type: "qcm",
        question: "Soit $A$ une partie non vide d'un espace vectoriel normé $E$. Que dit le cours sur l'application $x \\mapsto d(x,A)$ ?",
        choices: [
          "Elle est continue sur $E$ mais pas nécessairement lipschitzienne",
          "Elle est $1$-lipschitzienne sur $E$",
          "Elle est lipschitzienne seulement si $A$ est compacte",
          "Elle est uniformément continue sur $A$ mais pas sur $E$"
        
        
        ],
        answer: 1,
        explanation: "Proposition du cours : $|d(x,A)-d(y,A)| \\le \\|x-y\\|_E$ pour tous $x,y \\in E$. La constante de Lipschitz vaut $1$, sans hypothèse sur $A$ (autre que non vide). En particulier $x \\mapsto d(x,A)$ est uniformément continue, donc continue, sur $E$ tout entier."
      },
      {
        type: "qcm",
        question: "Soit $u \\in \\mathcal{L}(E,F)$ une application linéaire. Laquelle de ces assertions N'est PAS équivalente aux autres (dans le cours) ?",
        choices: [
          "$u$ est continue en $0_E$",
          "$u$ est lipschitzienne sur $E$",
          "Il existe $k \\ge 0$ tel que $\\forall x \\in E,\\; \\|u(x)\\|_F \\le k \\|x\\|_E$",
          "$u$ est bornée sur $E$"
        
        ],
        answer: 3,
        explanation: "Le cours donne l'équivalence : continue en $0$ $\\Leftrightarrow$ continue sur $E$ $\\Leftrightarrow$ lipschitzienne $\\Leftrightarrow$ bornée sur la boule unité fermée $\\Leftrightarrow$ $\\exists k, \\|u(x)\\| \\le k\\|x\\|$. Une application linéaire non nulle n'est jamais bornée sur $E$ tout entier (car $\\|u(n x)\\| = n\\|u(x)\\| \\to +\\infty$), alors qu'elle peut être continue. C'est « bornée sur la boule unité » qui compte."
      },
      {
        type: "qcm",
        question: "Soit $u \\in \\mathcal{L}_C(E,F)$ une application linéaire continue. Quelle inégalité fondamentale relie $u$, sa norme subordonnée et un vecteur $x$ ?",
        choices: [
          "$\\|u(x)\\|_F = \\||u\\|| \\, \\|x\\|_E$ pour tout $x \\in E$",
          "$\\|u(x)\\|_F \\le \\|u\\| \\, \\|x\\|_E$ pour tout $x$ de la boule unité seulement",
          "$\\|u(x)\\|_F \\le \\||u\\|| \\, \\|x\\|_E$ pour tout $x \\in E$",
          "$\\||u\\|| \\le \\|u(x)\\|_F \\, \\|x\\|_E$ pour tout $x \\neq 0$"
        
        
        ],
        answer: 2,
        explanation: "Par définition $\\||u\\|| = \\sup_{x \\neq 0} \\frac{\\|u(x)\\|_F}{\\|x\\|_E}$, ce qui équivaut à $\\|u(x)\\|_F \\le \\||u\\|| \\|x\\|_E$ pour tout $x \\in E$ (et aussi pour $x=0$). L'égalité pour tout $x$ est fausse en général (ce serait une isométrie très particulière)."
      },
      {
        type: "vf",
        question: "Dans un espace vectoriel normé quelconque, toute partie fermée et bornée est compacte.",
        answer: false,
        explanation: "Faux en général. Le cours dit : « toute partie compacte est fermée et bornée ». La réciproque « fermée et bornée $\\Rightarrow$ compacte » n'est vraie qu'en dimension finie (théorème du cours). En dimension infinie, un fermé borné peut ne pas être compact (par exemple la boule unité fermée d'un espace de dimension infinie)."
      },
      {
        type: "qcm",
        question: "Soit $A$ une partie compacte non vide de $E$ et $f : A \\to \\mathbb{R}$ une fonction continue. Que garantit le théorème des bornes atteintes ?",
        choices: [
          "$f$ est bornée sur $A$ et atteint un minimum global et un maximum global sur $A$",
          "$f$ est bornée sur $A$ mais n'atteint pas nécessairement ses bornes",
          "$f$ atteint ses bornes seulement si $A$ est un intervalle fermé",
          "$f$ admet un maximum global sur $A$, mais pas forcément de minimum"
        
        
        ],
        answer: 0,
        explanation: "Comme $f$ est continue et $A$ compacte, $f(A)$ est un compact de $\\mathbb{R}$, donc un fermé borné non vide : il admet un plus petit et un plus grand élément. Ainsi $f$ est bornée et atteint ses deux bornes sur $A$. L'hypothèse « intervalle fermé » est le cas réel particulier, mais le théorème du cours est général (compact non vide)."
      },
      {
        type: "qcm",
        question: "Quelle est la bonne formulation du théorème de Heine (cours) ?",
        choices: [
          "Toute application uniformément continue sur une partie compacte est lipschitzienne sur cette partie",
          "Toute application continue sur une partie compacte est uniformément continue sur cette partie",
          "Toute application continue sur une partie bornée est uniformément continue sur cette partie",
          "Toute application continue sur une partie fermée est uniformément continue sur cette partie"
        
        
        ],
        answer: 1,
        explanation: "Le théorème de Heine du cours affirme : continu sur un compact $\\Rightarrow$ uniformément continu. La compacité (et pas seulement fermé ou borné) est l'hypothèse clé. La réciproque et l'implication vers lipschitzienne sont fausses en général."
      },
      {
        type: "qcm",
        question: "En dimension finie, laquelle de ces propriétés est une conséquence du cours ?",
        choices: [
          "Toute application linéaire de $E$ vers $F$ est bornée sur $E$",
          "Toute application linéaire de $E$ vers $F$ est continue",
          "Toute partie bornée de $E$ est compacte",
          "Toute application continue de $E$ vers $F$ est lipschitzienne"
        
        ],
        answer: 1,
        explanation: "Le cours indique qu'en dimension finie $\\mathcal{L}(E,F)=\\mathcal{L}_C(E,F)$ : toute application linéaire est continue. En revanche une application linéaire non nulle n'est pas bornée sur $E$ entier, une partie bornée n'est compacte que si elle est aussi fermée, et une application continue n'est pas forcément lipschitzienne (ex. $x \\mapsto x^2$ sur $\\mathbb{R}$)."
      },
      {
        type: "qcm",
        question: "Quelles sont les parties connexes par arcs de $\\mathbb{R}$ ?",
        choices: [
          "Les parties ouvertes de $\\mathbb{R}$",
          "Les parties fermées et bornées de $\\mathbb{R}$",
          "Les intervalles de $\\mathbb{R}$",
          "Les parties convexes de $\\mathbb{R}$ uniquement de la forme $[a,b]$"
        
        
        ],
        answer: 2,
        explanation: "Le cours (proposition) énonce que les connexes par arcs de $\\mathbb{R}$ sont exactement les intervalles. Toute partie convexe de $\\mathbb{R}$ est un intervalle, mais la réciproque de l'option formulée est maladroite ; l'énoncé exact du cours est bien « les intervalles ». Les ouverts ou les fermés bornés ne sont pas tous des intervalles."
      },
      {
        type: "qcm",
        question: "Soit $f : A \\subset E \\to \\mathbb{R}$ continue, avec $A$ connexe par arcs. Que peut-on affirmer ?",
        choices: [
          "$f(A)$ est un intervalle de $\\mathbb{R}$ (théorème des valeurs intermédiaires généralisé)",
          "$f(A)$ est un segment $[m,M]$ de $\\mathbb{R}$",
          "$f$ est bornée sur $A$",
          "$f$ atteint ses bornes sur $A$"
        
        
        ],
        answer: 0,
        explanation: "Image continue d'un connexe par arcs = connexe par arcs ; dans $\\mathbb{R}$ les connexes par arcs sont les intervalles. Donc $f(A)$ est un intervalle : $f$ prend toute valeur intermédiaire entre deux valeurs atteintes. On ne peut pas conclure que c'est un segment ni que $f$ est bornée/atteint ses bornes sans compacité."
      }
    ]
  },
  8: {
    title: "Fonctions vectorielles d'une variable réelle",
    questions: [
      {
        type: "qcm",
        question: "Soit $f : I \\to E$ où $E$ est de dimension finie, et $a \\in I$. Comment définit-on la dérivée de $f$ en $a$ ?",
        choices: [
          "$f$ est dérivable en $a$ si $\\dfrac{f(a+t)-f(a)}{t}$ est bornée au voisinage de $0$",
          "$f$ est dérivable en $a$ si chaque application coordonnée admet une limite en $a$",
          "$f$ est dérivable en $a$ si $\\|f(t)-f(a)\\| \\le |t-a|$ au voisinage de $a$",
          "$f$ est dérivable en $a$ si $\\dfrac{f(t)-f(a)}{t-a}$ admet une limite dans $E$ quand $t \\to a$, et cette limite est $f'(a)$"
        
        
        ],
        answer: 3,
        explanation: "C'est la définition 1 du cours : dérivabilité en $a$ = existence dans $E$ de la limite du taux d'accroissement $\\frac{f(t)-f(a)}{t-a}$ quand $t \\to a$. Les applications coordonnées servent ensuite à caractériser cette dérivabilité (proposition 1), mais la définition est donnée par le taux d'accroissement vectoriel."
      },
      {
        type: "qcm",
        question: "Soit $f : I \\to E$ et $\\mathcal{B}=(e_1,\\dots,e_n)$ une base de $E$, avec $f = \\sum_{i=1}^{n} f_i e_i$. Quelle affirmation est correcte ?",
        choices: [
          "$f$ est dérivable en $a$ ssi chaque $f_i$ l'est, et alors $f'(a)=\\sum_{i=1}^{n} f_i'(a) e_i$",
          "$f$ est dérivable en $a$ ssi au moins une $f_i$ l'est",
          "Si $f$ est dérivable en $a$, alors $f'(a)=\\sum_{i=1}^{n} f_i(a) e_i$",
          "La dérivabilité de $f$ en $a$ ne dépend pas de la base mais la valeur de $f'(a)$ en dépend"
        
        
        ],
        answer: 0,
        explanation: "Proposition 1 du cours : la dérivabilité équivaut à la dérivabilité de toutes les coordonnées dans une base, et la dérivée s'obtient en dérivant coordonnée par coordonnée. La valeur de $f'(a)$ est un vecteur de $E$ intrinsèque (indépendant de la base), même si on la calcule via les coordonnées."
      },
      {
        type: "vf",
        question: "Soit $f : I \\to E$ et $a \\in I$. $f$ est dérivable en $a$ avec $f'(a)=L$ si et seulement si $f(t)=f(a) + (t-a)L + (t-a)\\varepsilon(t)$ au voisinage de $a$, avec $\\lim_{t\\to a}\\varepsilon(t)=0$.",
        answer: true,
        explanation: "Vrai. C'est le développement limité à l'ordre 1 (proposition 2), équivalent à la dérivabilité en $a$. Il entraîne en particulier que $f$ est continue en $a$ (le terme $(t-a)(L+\\varepsilon(t))$ tend vers $0$)."
      },
      {
        type: "qcm",
        question: "Soit $B : E \\times F \\to G$ bilinéaire, $f : I \\to E$ et $g : I \\to F$ dérivables en $a$. Quelle est la dérivée de $h : t \\mapsto B(f(t), g(t))$ en $a$ ?",
        choices: [
          "$h'(a) = B(f'(a), g'(a))$",
          "$h'(a) = B(f'(a), g(a)) - B(f(a), g'(a))$",
          "$h'(a) = B(f(a), g(a)) + B(f'(a), g'(a))$",
          "$h'(a) = B(f'(a), g(a)) + B(f(a), g'(a))$"
        
        
        ],
        answer: 3,
        explanation: "C'est la formule du cours pour la composition par une application bilinéaire (proposition 5), analogue à la formule de dérivation d'un produit : on dérive un facteur à la fois. Elle se généralise aux applications $p$-linéaires (proposition 6) par une somme sur l'indice dérivé."
      },
      {
        type: "qcm",
        question: "Soit $A : I \\to \\mathcal{M}_n(\\mathbb{K})$ dérivable, de colonnes $C_1(t), \\dots, C_n(t)$, et $\\Delta(t)=\\det(A(t))$. Quelle formule donne $\\Delta'(t)$ ?",
        choices: [
          "$\\Delta'(t)=\\det(C_1'(t), \\dots, C_n'(t))$",
          "$\\Delta'(t)=\\sum_{k=1}^{n} \\det(C_1(t), \\dots, C_{k-1}(t), C_k'(t), C_{k+1}(t), \\dots, C_n(t))$",
          "$\\Delta'(t)=n \\, \\det(C_1(t), \\dots, C_{n-1}(t), C_n'(t))$",
          "$\\Delta'(t)=\\sum_{k=1}^{n} \\det(A(t))^{(k)}$"
        
        
        ],
        answer: 1,
        explanation: "Le déterminant est $n$-linéaire par rapport aux colonnes : on applique la formule de dérivation d'une composée multilinéaire. On obtient une somme de $n$ déterminants où seule la $k$-ième colonne est dérivée à chaque fois. On ne dérive surtout pas toutes les colonnes simultanément."
      },
      {
        type: "qcm",
        question: "Soit $f : I \\to E$ dérivable et $\\varphi : J \\to I$ dérivable ($J$ intervalle de $\\mathbb{R}$). Quelle est la dérivée de $f \\circ \\varphi$ ?",
        choices: [
          "$(f \\circ \\varphi)'(a) = f'(\\varphi'(a))$",
          "$(f \\circ \\varphi)'(a) = f'(\\varphi(a))$",
          "$(f \\circ \\varphi)'(a) = \\varphi'(a) \\, f'(\\varphi(a))$",
          "$(f \\circ \\varphi)'(a) = \\varphi(a) \\, f'(\\varphi(a))$"
        
        ],
        answer: 2,
        explanation: "Proposition 7 du cours : $(f\\circ\\varphi)' = \\varphi' \\cdot (f'\\circ\\varphi)$. Le facteur $\\varphi'(a)$ est un scalaire réel qui multiplie le vecteur $f'(\\varphi(a)) \\in E$. L'ordre est naturel ici (scalaire devant vecteur) ; oublier $\\varphi'(a)$ est l'erreur classique."
      },
      {
        type: "vf",
        question: "Si $u : E \\to F$ est une application linéaire et $f : I \\to E$ est dérivable en $a$, alors $u \\circ f$ est dérivable en $a$ et $(u \\circ f)'(a) = u(f'(a))$.",
        answer: true,
        explanation: "Vrai. C'est la proposition 4 : composer par une application linéaire (constante) revient à « faire sortir » la dérivée. Il n'y a pas de terme de dérivée de $u$ car $u$ est linéaire. Sur un intervalle on obtient $(u\\circ f)' = u\\circ f'$, et la propriété passe aux classes $\\mathcal{C}^1$."
      },
      {
        type: "qcm",
        question: "Soit $B : E \\times F \\to G$ bilinéaire, et $f,g$ de classe $\\mathcal{C}^k$ sur $I$. Quelle formule donne la dérivée $k$-ième de $B(f,g)$ ?",
        choices: [
          "$(B\\circ(f,g))^{(k)} = B\\!\\left(f^{(k)}, g^{(k)}\\right)$",
          "$(B\\circ(f,g))^{(k)} = \\sum_{j=0}^{k} B\\!\\left(f^{(j)}, g^{(j)}\\right)$",
          "$(B\\circ(f,g))^{(k)} = \\sum_{j=0}^{k} \\binom{k}{j} B\\!\\left(f^{(j)}, g^{(j)}\\right)$",
          "$(B\\circ(f,g))^{(k)} = \\sum_{j=0}^{k} \\binom{k}{j} B\\!\\left(f^{(j)}, g^{(k-j)}\\right)$"
        
        
        ],
        answer: 3,
        explanation: "C'est la formule de Leibniz du cours (proposition 8), même forme que pour le produit de deux fonctions scalaires : on répartit les $k$ dérivations entre les deux arguments, d'où $f^{(j)}$ et $g^{(k-j)}$ avec le coefficient binomial $\\binom{k}{j}$."
      },
      {
        type: "qcm",
        question: "Comment est définie l'intégrale d'une fonction $f : [a,b] \\to E$ continue par morceaux, dans une base $\\mathcal{B}=(e_1,\\dots,e_n)$ de $E$ ?",
        choices: [
          "$\\displaystyle \\int_a^b f(t)\\,dt = \\left(\\int_a^b \\|f(t)\\|\\,dt\\right) \\sum_{i=1}^{n} e_i$",
          "$\\displaystyle \\int_a^b f(t)\\,dt = \\sum_{i=1}^{n} \\left(\\int_a^b f_i(t)\\,dt\\right) e_i$, où les $f_i$ sont les coordonnées de $f$",
          "$\\displaystyle \\int_a^b f(t)\\,dt$ est définie seulement si $E=\\mathbb{R}^n$ muni de la base canonique",
          "$\\displaystyle \\int_a^b f(t)\\,dt = \\sum_{i=1}^{n} \\int_a^b f_i(t) e_i\\,dt$ mais seulement pour $f$ continue"
        
        ],
        answer: 1,
        explanation: "Définition 5 du cours : on intègre coordonnée par coordonnée dans la base $\\mathcal{B}$. Les $f_i$ sont continues par morceaux car $f$ l'est. (On montre ensuite que cette valeur ne dépend pas de la base choisie, mais la définition est posée ainsi.)"
      },
      {
        type: "vf",
        question: "Pour une fonction $f : [a,b] \\to E$ continue par morceaux, on a l'inégalité $\\left\\|\\int_a^b f(t)\\,dt\\right\\| \\le \\int_a^b \\|f(t)\\|\\,dt$.",
        answer: true,
        explanation: "Vrai. C'est l'inégalité de la moyenne (proposition 13). Elle généralise l'inégalité triangulaire aux intégrales vectorielles. On en déduit la majoration par la norme infinie : $\\left\\|\\int_a^b f(t)\\,dt\\right\\| \\le (b-a)\\|f\\|_\\infty$ (corollaire 2)."
      },
      {
        type: "qcm",
        question: "Soit $f : I \\to E$ continue et $a \\in I$. Que dit le théorème fondamental de l'analyse (cours) ?",
        choices: [
          "$F_a : x \\mapsto \\int_a^x f(t)\\,dt$ est une primitive de $f$ sur $I$, mais il peut en exister d'autres nulles en $a$",
          "Toute primitive de $f$ sur $I$ est de la forme $x \\mapsto \\int_a^x f(t)\\,dt$ sans constante",
          "$F_a : x \\mapsto \\int_a^x f(t)\\,dt$ est l'unique primitive de $f$ sur $I$ qui s'annule en $a$",
          "$f$ admet une primitive sur $I$ seulement si $f$ est de classe $\\mathcal{C}^1$"
        
        
        ],
        answer: 2,
        explanation: "Théorème 1 : $F_a$ est une primitive de $f$ et $F_a(a)=0$. L'unicité vient du fait que deux primitives sur un intervalle diffèrent d'une constante, donc une seule peut s'annuler en $a$. La continuité de $f$ suffit (pas besoin de $\\mathcal{C}^1$)."
      },
      {
        type: "qcm",
        question: "Soit $f \\in \\mathcal{C}^1(I,E)$ telle que $\\|f'(t)\\| \\le M$ pour tout $t \\in I$. Quelle inégalité obtient-on ?",
        choices: [
          "$\\forall (a,b) \\in I^2,\\; \\|f(b)-f(a)\\| \\le M |b-a|$ (inégalité des accroissements finis)",
          "$\\forall (a,b) \\in I^2,\\; \\|f(b)-f(a)\\| = M |b-a|$",
          "$\\forall (a,b) \\in I^2,\\; \\|f(b)-f(a)\\| \\le M (b-a)^2$",
          "L'inégalité n'est valable que si $E = \\mathbb{R}$"
        
        
        ],
        answer: 0,
        explanation: "C'est l'inégalité des accroissements finis (proposition 14), obtenue via le théorème fondamental et l'inégalité de la moyenne : $\\|f(b)-f(a)\\| = \\|\\int_a^b f'(t)\\,dt\\| \\le |\\int_a^b \\|f'(t)\\|\\,dt| \\le M|b-a|$. Elle est valable pour des fonctions vectorielles ($E$ de dimension finie), contrairement à l'égalité des accroissements finis."
      },
      {
        type: "qcm",
        question: "Soit $f \\in \\mathcal{C}^{n+1}(I,E)$ et $(a,b)\\in I^2$. Quel est le reste dans la formule de Taylor avec reste intégral ?",
        choices: [
          "$\\displaystyle \\int_a^b \\frac{(b-t)^{n+1}}{(n+1)!} f^{(n+1)}(t)\\,dt$",
          "$\\displaystyle \\frac{(b-a)^{n+1}}{(n+1)!} f^{(n+1)}(a)$",
          "$\\displaystyle \\int_a^b \\frac{(b-t)^n}{n!} f^{(n)}(t)\\,dt$",
          "$\\displaystyle \\int_a^b \\frac{(b-t)^n}{n!} f^{(n+1)}(t)\\,dt$"
        
        ],
        answer: 3,
        explanation: "La formule de Taylor avec reste intégral (proposition 15) s'écrit $f(b)=\\sum_{k=0}^{n} \\frac{(b-a)^k}{k!} f^{(k)}(a) + \\int_a^b \\frac{(b-t)^n}{n!} f^{(n+1)}(t)\\,dt$. L'exposant sur $(b-t)$ est $n$ et la dérivée dans l'intégrale est d'ordre $n+1$."
      },
      {
        type: "vf",
        question: "La formule de Taylor-Young donne, pour $f \\in \\mathcal{C}^n(I,E)$, un développement limité de $f$ à l'ordre $n$ en $a$ : $f(x)=\\sum_{k=0}^{n} \\frac{(x-a)^k}{k!} f^{(k)}(a) + o_{x\\to a}((x-a)^n)$.",
        answer: true,
        explanation: "Vrai. C'est la proposition 16 du cours. L'hypothèse est $f$ de classe $\\mathcal{C}^n$ (et non $\\mathcal{C}^{n+1}$ comme pour le reste intégral). Le reste est un « petit o » de $(x-a)^n$, ce qui donne un développement limité local en $a$."
      },
      {
        type: "qcm",
        question: "Pour $f \\in \\mathcal{C}^{n+1}(I,E)$, $M$ majorant $\\|f^{(n+1)}(t)\\|$ entre $a$ et $b$, l'inégalité de Taylor-Lagrange majore $\\left\\|f(b)-\\sum_{k=0}^{n} \\frac{(b-a)^k}{k!} f^{(k)}(a)\\right\\|$ par :",
        choices: [
          "$\\dfrac{|b-a|^{n}}{n!} M$",
          "$\\dfrac{|b-a|^{n+1}}{n!} M$",
          "$\\dfrac{|b-a|^{n+1}}{(n+1)!} M$",
          "$\\dfrac{(b-a)^{n+1}}{(n+1)!} \\|f^{(n+1)}(a)\\|$"
        
        
        ],
        answer: 2,
        explanation: "Corollaire 4 : on majore le reste intégral $\\int_a^b \\frac{(b-t)^n}{n!} f^{(n+1)}(t)\\,dt$ en norme par $M \\int_a^b \\frac{|b-t|^n}{n!}\\,dt = M \\frac{|b-a|^{n+1}}{(n+1)!}$. Attention à l'exposant $n+1$ et au facteur $(n+1)!$ au dénominateur."
      },
      {
        type: "vf",
        question: "Soit $f : I \\to E$ continue par morceaux. Les sommes de Riemann $R_n(f)=\\frac{b-a}{n}\\sum_{k=0}^{n-1} f\\!\\left(a+k\\frac{b-a}{n}\\right)$ convergent vers $\\int_a^b f(t)\\,dt$ quand $n \\to +\\infty$.",
        answer: true,
        explanation: "Vrai. C'est la proposition 12 du cours, qui étend aux fonctions vectorielles continues par morceaux le résultat connu pour les fonctions scalaires. C'est aussi un outil pratique pour relier limites de sommes et intégrales."
      }
    ]
  },
  9: {
    title: "Suites et séries de fonctions",
    questions: [
      {
        type: "qcm",
        question: "Soit $(f_n)$ une suite de fonctions définies sur $A$ dans $F$ et soit $f$ une fonction définie sur $A$. Quelle est la traduction par quantificateurs de la convergence uniforme de $(f_n)$ vers $f$ sur $A$ (Proposition 1) ?",
        choices: [
          "$\\forall\\varepsilon>0,\\ \\exists n_0\\in\\mathbb{N},\\ \\forall n\\ge n_0,\\ \\forall x\\in A,\\ \\|f_n(x)-f(x)\\|\\le\\varepsilon$.",
          "$\\forall x\\in A,\\ \\forall\\varepsilon>0,\\ \\exists n_0\\in\\mathbb{N},\\ \\forall n\\ge n_0,\\ \\|f_n(x)-f(x)\\|\\le\\varepsilon$, avec un rang $n_0$ pouvant dépendre de $x$.",
          "$\\forall\\varepsilon>0,\\ \\exists n_0\\in\\mathbb{N},\\ \\forall n\\ge n_0,\\ \\exists x\\in A,\\ \\|f_n(x)-f(x)\\|\\le\\varepsilon$.",
          "$\\exists n_0\\in\\mathbb{N},\\ \\forall n\\ge n_0,\\ \\forall x\\in A,\\ \\|f_n(x)-f(x)\\|=0$."
        ],
        answer: 0,
        explanation: "La Proposition 1 impose un rang $n_0$ indépendant de $x$ : c'est la différence essentielle avec la convergence simple, où $n_0$ peut dépendre du point. La Définition 3 ajoute que les fonctions $f_n-f$ sont bornées sur $A$ à partir d'un certain rang et que $\\lim_{n\\to+\\infty}\\|f_n-f\\|_\\infty=0$."
      },
      {
        type: "qcm",
        question: "D'après la Proposition 2, quelle implication est toujours vraie entre convergence uniforme et convergence simple d'une suite de fonctions sur $A$ ?",
        choices: [
          "La convergence simple sur $A$ entraîne la convergence uniforme sur $A$, vers la même limite.",
          "Les deux modes de convergence sont équivalents dès que $A$ est borné.",
          "La convergence simple sur $A$ entraîne la convergence uniforme sur tout segment inclus dans $A$.",
          "La convergence uniforme vers $f$ sur $A$ entraîne la convergence simple vers $f$ sur $A$."
        ],
        answer: 3,
        explanation: "La Proposition 2 énonce uniquement l'implication uniforme ⇒ simple : pour chaque $x$ fixé, l'inégalité uniforme donne la convergence de $(f_n(x))$. La réciproque est fausse en général, car la convergence simple autorise un rang $n_0$ qui dépend de $x$."
      },
      {
        type: "vf",
        question: "Si une suite de fonctions $(f_n)$ converge simplement vers $f$ sur $A$, alors elle converge uniformément vers $f$ sur $A$.",
        answer: false,
        explanation: "Faux. La Proposition 2 donne seulement l'implication réciproque (uniforme ⇒ simple). La convergence simple ne fournit pas un rang $n_0$ indépendant de $x$, exigé par la Proposition 1 pour que $\\lim_{n\\to+\\infty}\\|f_n-f\\|_\\infty=0$."
      },
      {
        type: "qcm",
        question: "Soit $(f_n)$ une suite de fonctions continues en un point $a\\in A$, convergeant uniformément vers $f$ sur un voisinage de $a$. Que peut-on conclure (Proposition 4 et Théorème 1) ?",
        choices: [
          "$f$ est continue en $a$.",
          "$f$ est continue en $a$ seulement si la convergence est normale sur tout $A$.",
          "$(f_n)$ converge nécessairement uniformément sur tout $A$.",
          "$f$ est différentiable en $a$ et $f'(a)=\\lim_{n\\to+\\infty}f_n'(a)$."
        ],
        answer: 0,
        explanation: "La Proposition 4 (et le Théorème 1 sur $A$) affirme que la limite uniforme de fonctions continues en $a$ est continue en $a$. Le piège est de croire qu'une convergence seulement simple suffit : elle ne préserve pas la continuité. Aucune dérivabilité n'est demandée ni obtenue."
      },
      {
        type: "qcm",
        question: "Dans le Théorème 2 (double limite), $a$ est adhérent à $A$ hors de $A$, $(f_n)$ converge uniformément vers $f$ sur $A$ et chaque $f_n$ admet une limite $L_n$ en $a$. Quelle est la conclusion ?",
        choices: [
          "La suite $(L_n)$ converge vers une limite $L$ et $\\lim_{x\\to a}f(x)=L$.",
          "La suite $(L_n)$ diverge forcément et $f$ n'admet pas de limite en $a$.",
          "$\\lim_{x\\to a}f(x)=\\lim_{n\\to+\\infty}L_n$ uniquement si $(f_n)$ converge uniformément sur $A\\cup\\{a\\}$.",
          "$\\lim_{n\\to+\\infty}f_n(a)=\\lim_{x\\to a}f(x)$, car $a$ appartient à $A$."
        ],
        answer: 0,
        explanation: "Le Théorème 2 permet d'intervertir les deux passages à la limite : la convergence uniforme sur $A$ entraîne la convergence de $(L_n)$ vers une limite $L$ et la limite de $f$ en $a$ vaut $L$. L'hypothèse porte sur $A$ sans imposer $a\\in A$, et l'uniformité est indispensable."
      },
      {
        type: "vf",
        question: "Si $(f_n)$ est une suite de fonctions continues de $[a,b]$ dans $F$ convergeant uniformément vers $f$ sur $[a,b]$, alors $\\lim_{n\\to+\\infty}\\int_a^b f_n(t)\\mathrm{d}t=\\int_a^b f(t)\\mathrm{d}t$.",
        answer: true,
        explanation: "Vrai. C'est le Corollaire 3, conséquence du Théorème 3 de primitivation de la limite uniforme. La continuité des $f_n$ et l'uniformité sur le segment $[a,b]$ sont les hypothèses exactes : une convergence simple ne permettrait pas l'interversion."
      },
      {
        type: "qcm",
        question: "Quelles hypothèses du Théorème 4 permettent d'affirmer que la limite simple $f$ de $(f_n)$ est de classe $\\mathcal{C}^1$ sur $I$ avec $f'=\\varphi$ ?",
        choices: [
          "Chaque $f_n$ est $\\mathcal{C}^1$ sur $I$ et $(f_n)$ converge uniformément vers $f$ sur $I$.",
          "Chaque $f_n$ est continue sur $I$, $(f_n)$ converge simplement vers $f$ et $(f_n')$ converge simplement vers $\\varphi$.",
          "Chaque $f_n$ est $\\mathcal{C}^1$ sur $I$ et $(f_n')$ converge uniformément vers $\\varphi$ sur $I$, sans hypothèse sur la convergence de $(f_n)$.",
          "Chaque $f_n$ est $\\mathcal{C}^1$ sur $I$, $(f_n)$ converge simplement vers $f$ et $(f_n')$ converge uniformément vers $\\varphi$ sur tout segment inclus dans $I$."
        ],
        answer: 3,
        explanation: "Le Théorème 4 exige précisément $\\mathcal{C}^1$ pour chaque $f_n$, convergence simple de $(f_n)$ et convergence uniforme des dérivées sur tout segment inclus dans $I$ ; la convergence uniforme de $(f_n)$ sur ces segments en résulte alors. L'erreur classique est d'inverser les rôles : uniformité sur $(f_n)$ et simple sur $(f_n')$ ne suffisent pas."
      },
      {
        type: "qcm",
        question: "Dans le Théorème 5 (convergence dominée sur un intervalle quelconque $I$), quelle condition permet d'intervertir limite et $\\int_I$ sans convergence uniforme ?",
        choices: [
          "Il existe pour chaque $n$ une fonction $\\varphi_n$ intégrable sur $I$ telle que $\\|f_n(t)\\|\\le\\varphi_n(t)$, sans condition sur $\\sup_n\\varphi_n$.",
          "Il existe $\\varphi$ continue par morceaux et intégrable sur $I$ telle que $\\|f_n(t)\\|\\le\\varphi(t)$ pour tout $n$ et tout $t\\in I$, avec convergence simple vers une fonction $f$ continue par morceaux.",
          "Il suffit que $(f_n)$ converge uniformément sur tout segment inclus dans $I$, sans domination sur $I$ entier.",
          "Il suffit que $(f_n)$ converge simplement vers $f$ et que chaque $f_n$ soit intégrable sur $I$."
        ],
        answer: 1,
        explanation: "Le Théorème 5 demande une domination $\\varphi$ intégrable sur $I$, indépendante de $n$, ainsi que la continuité par morceaux de chaque $f_n$ et de la limite simple $f$. Une domination qui dépend de $n$, ou l'absence de domination sur un intervalle non compact, ne permet pas de conclure."
      },
      {
        type: "vf",
        question: "Pour que la limite $f$ d'une suite $(f_n)$ de fonctions $\\mathcal{C}^1$ vérifie $f'=\\lim_{n\\to+\\infty}f_n'$, il suffit que $(f_n)$ converge uniformément vers $f$ et que $(f_n')$ converge simplement.",
        answer: false,
        explanation: "Faux. Le Théorème 4 demande l'inverse : convergence simple de $(f_n)$ et convergence uniforme des dérivées $(f_n')$ sur tout segment inclus dans $I$. La convergence uniforme des fonctions ne contrôle pas les dérivées, et la convergence simple de celles-ci ne garantit pas l'interversion."
      },
      {
        type: "qcm",
        question: "Selon la Définition 5, quand une série de fonctions $\\sum u_n$ est-elle dite normalement convergente sur $A$ ?",
        choices: [
          "Lorsque $\\sum u_n(x)$ converge absolument pour tout $x\\in A$, sans autre condition.",
          "Lorsque la suite $(u_n)$ converge uniformément vers $0$ sur $A$.",
          "Lorsque, à partir d'un certain rang, les $u_n$ sont bornées sur $A$ et que la série $\\sum\\|u_n\\|_\\infty$ converge.",
          "Lorsque $\\sum\\|u_n\\|_\\infty$ diverge mais que $\\sum u_n$ converge uniformément sur $A$."
        ],
        answer: 2,
        explanation: "La Définition 5 exige les deux conditions : bornitude de $u_n$ sur $A$ dès un certain rang (pour que $\\|u_n\\|_\\infty$ existe) et convergence de la série numérique $\\sum\\|u_n\\|_\\infty$. La convergence absolue en chaque point (Proposition 5) n'est qu'une conséquence, pas une définition équivalente."
      },
      {
        type: "qcm",
        question: "Que garantit la Proposition 5 pour une série $\\sum u_n$ normalement convergente sur $A$ ?",
        choices: [
          "La réciproque : toute série uniformément convergente sur $A$ est normalement convergente.",
          "La convergence uniforme de la série des dérivées $\\sum u_n'$ sur $A$.",
          "La convergence de $\\sum u_n$ en un seul point de $A$.",
          "La convergence uniforme sur $A$ et, pour tout $x\\in A$, la convergence absolue de $\\sum u_n(x)$."
        ],
        answer: 3,
        explanation: "La Proposition 5 donne normale ⇒ uniforme et absolue en chaque point, par comparaison avec $\\sum\\|u_n\\|_\\infty$. La réciproque est fausse : l'uniformité peut être obtenue sans que $\\sum\\|u_n\\|_\\infty$ converge, et aucune dérivabilité n'est requise."
      },
      {
        type: "vf",
        question: "Si $\\sum u_n$ est une série de fonctions $\\mathcal{C}^1$ sur $I$, converge simplement sur $I$ et si $\\sum u_n'$ converge uniformément sur tout segment inclus dans $I$, alors la somme est $\\mathcal{C}^1$ sur $I$ et sa dérivée vaut $\\sum_{n=0}^{+\\infty}u_n'$.",
        answer: true,
        explanation: "Vrai. Ce sont exactement les trois hypothèses du Théorème 9, qui conclut en outre la convergence uniforme de $\\sum u_n$ sur tout segment inclus dans $I$. Attention : la convergence uniforme de la série elle-même ne remplacerait pas celle de la série des dérivées."
      },
      {
        type: "qcm",
        question: "Dans le Théorème 8 (primitivation de la somme d'une série), quelle convergence est exigée pour la série $\\sum u_n$ de fonctions continues de $I$ ?",
        choices: [
          "Une convergence uniforme sur tout segment inclus dans $I$.",
          "Une convergence simple sur $I$, sans condition supplémentaire.",
          "Une convergence uniforme sur $I$ entier, même si $I$ est non borné.",
          "Une convergence normale sur $I$ entier, qui est la seule possibilité."
        ],
        answer: 0,
        explanation: "Le Théorème 8 demande des $u_n$ continues sur $I$ et une convergence uniforme sur tout segment inclus dans $I$, afin d'obtenir la convergence uniforme vers $H$ de la série $\\sum H_n$ sur ces segments. Une convergence simple ne suffit pas, et l'uniformité globale sur $I$ n'est pas nécessaire."
      },
      {
        type: "qcm",
        question: "Que dit le Théorème 11 (théorème de Weierstrass) ?",
        choices: [
          "Toute fonction continue de $[a,b]$ dans $\\mathbb{K}$ est la limite uniforme d'une suite de fonctions en escalier sur $[a,b]$.",
          "Toute fonction continue de $\\mathbb{R}$ dans $\\mathbb{K}$ est la limite uniforme d'une suite de polynômes sur $\\mathbb{R}$.",
          "Toute fonction continue de $[a,b]$ dans $\\mathbb{K}$ est la limite uniforme d'une suite de fonctions polynomiales sur $[a,b]$.",
          "Toute fonction continue par morceaux de $[a,b]$ est la limite uniforme d'une suite de polynômes sur $[a,b]$."
        ],
        answer: 2,
        explanation: "Le Théorème 11 porte sur une fonction continue sur un segment $[a,b]$ et une approximation uniforme par des polynômes. L'approximation par fonctions en escalier (Proposition 6) concerne les fonctions continues par morceaux, et l'énoncé sur $\\mathbb{R}$ entier est inexact : le résultat est énoncé sur un segment."
      },
      {
        type: "vf",
        question: "D'après le cours, toute fonction continue par morceaux de $[a,b]$ dans $F$ est la limite uniforme d'une suite de fonctions polynomiales sur $[a,b]$.",
        answer: false,
        explanation: "Faux. La Proposition 6 approche uniformément les fonctions continues par morceaux par des fonctions en escalier ; l'approximation par des polynômes (Théorème 11 de Weierstrass) est énoncée pour les fonctions continues sur $[a,b]$. Il ne faut pas confondre les deux énoncés."
      },
      {
        type: "qcm",
        question: "Soit $\\sum u_n$ une série convergeant uniformément vers $f$ sur $A$ et soit $a$ adhérent à $A$ hors de $A$, chaque $u_n$ admettant une limite $L_n$ en $a$. Que conclut le Théorème 7 ?",
        choices: [
          "La série $\\sum L_n$ diverge nécessairement.",
          "$\\lim_{x\\to a}\\left(\\sum_{n=0}^{+\\infty}u_n(x)\\right)=0$, car $a$ n'appartient pas à $A$.",
          "La série $\\sum L_n$ converge et $\\lim_{x\\to a}\\left(\\sum_{n=0}^{+\\infty}u_n(x)\\right)=\\sum_{n=0}^{+\\infty}L_n$.",
          "Il faut de plus que $\\sum u_n$ converge normalement sur $A$ pour intervertir."
        ],
        answer: 2,
        explanation: "Le Théorème 7 est la double limite pour les séries : la convergence uniforme sur $A$ entraîne la convergence de $\\sum L_n$ et l'interversion $\\lim_{x\\to a}\\sum u_n=\\sum L_n$. Ni la convergence normale ni l'appartenance de $a$ à $A$ ne sont requises, mais l'uniformité est indispensable."
      },
      {
        type: "qcm",
        question: "On considère la série $\\sum_{n=0}^{+\\infty}u_n$ avec $u_n(x)=\\frac{x^n}{n!}$ sur $I=\\mathbb{R}$. Pour tout segment $[-R,R]$, on a $\\|u_n\\|_\\infty=\\frac{R^n}{n!}$ et $\\sum\\frac{R^n}{n!}$ converge. Que peut-on en déduire par le Théorème 9 ?",
        choices: [
          "La série converge normalement sur $\\mathbb{R}$ entier, donc uniformément sur $\\mathbb{R}$.",
          "La somme $S$ est $\\mathcal{C}^1$ sur $\\mathbb{R}$ et $S'(x)=\\sum_{n=1}^{+\\infty}\\frac{x^{n-1}}{(n-1)!}=S(x)$ pour tout $x\\in\\mathbb{R}$.",
          "La somme est $\\mathcal{C}^1$ sur $\\mathbb{R}$ mais sa dérivée vaut $\\sum_{n=0}^{+\\infty}\\frac{x^{n+1}}{(n+1)!}$.",
          "Le Théorème 9 ne s'applique pas, car la convergence n'est pas uniforme sur $\\mathbb{R}$ entier."
        ],
        answer: 1,
        explanation: "La convergence normale est vérifiée sur chaque segment $[-R,R]$, donc la série $\\sum u_n'$ y converge uniformément (pour $n\\ge1$, $\\|u_n'\\|_\\infty=\\frac{R^{n-1}}{(n-1)!}$) : le Théorème 9 s'applique sur tout segment, d'où $S\\in\\mathcal{C}^1(\\mathbb{R})$ et $S'=S$. Le piège est de confondre uniformité sur tout segment et uniformité sur $\\mathbb{R}$ entier."
      },
      {
        type: "qcm",
        question: "Sur $I=[0,1]$, posons $u_n(x)=\\frac{x^n}{2^n}$ pour $n\\in\\mathbb{N}$. Comme $\\sum_{n=0}^{+\\infty}\\int_0^1|u_n(x)|\\mathrm{d}x=\\sum_{n=0}^{+\\infty}\\frac{1}{2^n(n+1)}$ converge, le Théorème 10 donne $\\int_0^1\\left(\\sum_{n=0}^{+\\infty}u_n(x)\\right)\\mathrm{d}x=\\sum_{n=0}^{+\\infty}\\frac{1}{2^n(n+1)}$. Quelle est la valeur commune ?",
        choices: [
          "$\\ln 2$",
          "$2\\ln 2$",
          "$2$",
          "$\\frac{1}{2}\\ln 2$"
        ],
        answer: 1,
        explanation: "Pour $x\\in[0,1]$, la série géométrique donne $\\sum_{n=0}^{+\\infty}u_n(x)=\\frac{1}{1-x/2}$, continue sur $[0,1]$. Le Théorème 10 justifie l'intégration terme à terme (les $u_n$ sont continues et intégrables, $\\sum u_n$ converge simplement et $\\sum\\int_I|u_n|$ converge), et $\\int_0^1\\frac{\\mathrm{d}x}{1-x/2}=-2\\ln\\frac{1}{2}=2\\ln 2$."
      }
    ]
  },
  10: {
    title: "Intégrales dépendant d'un paramètre",
    questions: [
      {
        type: "qcm",
        question: "Dans le Théorème 1 (interversion limite et intégrale), $f$ est définie sur $A\\times J$, $a$ est adhérent à $A$, et pour tout $t\\in J$, $\\lim_{x\\to a}f(x,t)=L(t)$ avec $L$ continue par morceaux. Quelle hypothèse de domination permet de conclure $\\lim_{x\\to a}\\int_J f(x,t)\\mathrm{d}t=\\int_J L(t)\\mathrm{d}t$ ?",
        choices: [
          "L'existence d'une constante $M$ telle que $|f(x,t)|\\le M$ pour tout $(x,t)\\in A\\times J$, même si $J$ est de mesure infinie.",
          "L'existence de $\\varphi$ réelle continue par morceaux et intégrable sur $J$ telle que $|f(x,t)|\\le\\varphi(t)$ pour tout $(x,t)\\in A\\times J$.",
          "Une domination $|f(x,t)|\\le\\varphi_x(t)$ où $\\varphi_x$ est intégrable sur $J$ et dépend du paramètre $x$.",
          "La seule continuité de $f$ sur $A\\times J$, sans hypothèse de domination."
        ],
        answer: 1,
        explanation: "Le Théorème 1 (extension du théorème de convergence dominée) exige une domination $\\varphi(t)$ indépendante du paramètre $x$, intégrable sur $J$, en plus de la continuité par morceaux de $t\\mapsto f(x,t)$ pour tout $x$ et de la limite $L$ continue par morceaux. Une borne constante ne suffit pas si $J$ est de mesure infinie, et une domination dépendant de $x$ ne contrôle pas uniformément le passage à la limite."
      },
      {
        type: "qcm",
        question: "Dans le Théorème 1, quelles sont les trois hypothèses exactes qui garantissent que $L$ est intégrable sur $J$ et que $\\lim_{x\\to a}\\int_J f(x,t)\\mathrm{d}t=\\int_J L(t)\\mathrm{d}t$ ?",
        choices: [
          "Pour tout $x\\in A$, $t\\mapsto f(x,t)$ est continue sur $J$ ; $f$ est continue sur $A\\times J$ ; $J$ est compact.",
          "Pour tout $t\\in J$, $x\\mapsto f(x,t)$ est continue sur $A$ ; $t\\mapsto L(t)$ est continue ; $\\int_J|L(t)|\\mathrm{d}t$ converge.",
          "Pour tout $x\\in A$, $t\\mapsto f(x,t)$ est continue par morceaux sur $J$ ; pour tout $t\\in J$, $\\lim_{x\\to a}f(x,t)=L(t)$ avec $L$ continue par morceaux ; $|f(x,t)|\\le\\varphi(t)$ avec $\\varphi$ intégrable sur $J$.",
          "Il suffit que $\\int_J f(x,t)\\mathrm{d}t$ existe pour tout $x\\in A$ et que $t\\mapsto L(t)$ soit intégrable sur $J$."
        ],
        answer: 2,
        explanation: "Le Théorème 1 combine continuité par morceaux en $t$ pour chaque $x$, convergence simple en $x$ vers une limite $L$ continue par morceaux, et domination intégrable indépendante de $x$. La continuité en $x$ n'est pas demandée ici (c'est l'objet du Théorème 2), et la seule intégrabilité de $L$ ne permet pas d'intervertir."
      },
      {
        type: "vf",
        question: "Pour que $F:x\\mapsto\\int_J f(x,t)\\mathrm{d}t$ soit continue sur $A$, le Théorème 2 demande que, pour tout $x\\in A$, $t\\mapsto f(x,t)$ soit continue par morceaux sur $J$, que, pour tout $t\\in J$, $x\\mapsto f(x,t)$ soit continue sur $A$, et qu'il existe $\\varphi$ continue par morceaux et intégrable sur $J$ avec $|f(x,t)|\\le\\varphi(t)$ sur $A\\times J$.",
        answer: true,
        explanation: "Vrai. Ce sont exactement les trois hypothèses i, ii, iii du Théorème 2 de continuité sous le signe $\\int$. Les continuités sont séparées (en $t$ par morceaux, en $x$ sur $A$) et la domination intégrable est indépendante du paramètre $x$."
      },
      {
        type: "qcm",
        question: "Que permet la Variante locale du Théorème 2 pour établir la continuité de $F$ sur $A$ ?",
        choices: [
          "De supprimer toute domination dès que $A$ est compact.",
          "De remplacer la continuité de $x\\mapsto f(x,t)$ par une continuité par morceaux en $x$.",
          "De remplacer la domination par la seule condition $\\sup_{t\\in J}|f(x,t)|<+\\infty$ pour tout $x$.",
          "De remplacer la domination globale sur $A\\times J$ par, pour tout $a\\in A$, un voisinage $V_a$ de $a$ dans $A$ et une fonction $\\varphi_a$ intégrable sur $J$ avec $|f(x,t)|\\le\\varphi_a(t)$ sur $V_a\\times J$."
        ],
        answer: 3,
        explanation: "L'hypothèse iii.bis de la Variante locale du Théorème 2 autorise une domination locale au voisinage de chaque point $a$ de $A$, avec une fonction $\\varphi_a$ intégrable sur $J$. La continuité étant une propriété locale en $x$, cela suffit ; les deux hypothèses de continuité restent inchangées."
      },
      {
        type: "qcm",
        question: "Dans le Corollaire 1 (cas où le paramètre $x$ parcourt un intervalle $I$), quelle condition de domination suffit pour que $F:x\\mapsto\\int_J f(x,t)\\mathrm{d}t$ soit continue sur $I$ ?",
        choices: [
          "Pour tout segment $S$ inclus dans $I$, il existe $\\varphi_S$ continue par morceaux et intégrable sur $J$ telle que $|f(x,t)|\\le\\varphi_S(t)$ sur $S\\times J$.",
          "Il existe $\\varphi$ intégrable sur $J$ telle que $|f(x,t)|\\le\\varphi(t)$ pour tout $(x,t)\\in I\\times J$, ce qui est la seule condition possible.",
          "Il suffit que $\\int_J|f(x,t)|\\mathrm{d}t$ existe pour tout $x\\in I$.",
          "Il faut et il suffit que $J$ soit borné."
        ],
        answer: 0,
        explanation: "Le Corollaire 1 demande une domination intégrable sur $J$ sur chaque segment $S$ inclus dans $I$, en plus des continuités séparées habituelles. Comme la continuité sur $I$ s'étudie localement sur les segments, aucune domination globale sur $I\\times J$ n'est nécessaire."
      },
      {
        type: "qcm",
        question: "Parmi les quatre hypothèses du Théorème 3 (dérivation sous le signe $\\int$), quelle domination est exigée ?",
        choices: [
          "$|f(x,t)|\\le\\varphi(t)$ sur $I\\times J$ avec $\\varphi$ intégrable sur $J$, sans condition sur $\\partial_1 f$.",
          "$|\\partial_1 f(x,t)|\\le\\varphi(x)$ sur $I\\times J$ avec $\\varphi$ intégrable sur $I$.",
          "Pour chaque $x\\in I$, $\\sup_{t\\in J}|\\partial_1 f(x,t)|<+\\infty$, sans fonction dominante commune.",
          "$|\\partial_1 f(x,t)|\\le\\varphi(t)$ sur $I\\times J$ avec $\\varphi$ réelle continue par morceaux et intégrable sur $J$."
        ],
        answer: 3,
        explanation: "Le Théorème 3 (iv) exige une domination de la dérivée par rapport au paramètre, $|\\partial_1 f(x,t)|\\le\\varphi(t)$, où $\\varphi$ est intégrable sur $J$ et indépendante de $x$. Dominer seulement $f$, ou borner $\\partial_1 f$ pour chaque $x$ séparément, ne permet pas de justifier $F'(x)=\\int_J\\partial_1 f(x,t)\\mathrm{d}t$."
      },
      {
        type: "vf",
        question: "Pour dériver $F(x)=\\int_J f(x,t)\\mathrm{d}t$ sous le signe intégral, il suffit que $t\\mapsto f(x,t)$ soit intégrable sur $J$ pour tout $x$ et que $x\\mapsto f(x,t)$ soit de classe $\\mathcal{C}^1$ sur $I$ pour tout $t$.",
        answer: false,
        explanation: "Faux. Le Théorème 3 demande en plus que $t\\mapsto\\partial_1 f(x,t)$ soit continue par morceaux sur $J$ pour tout $x$, et surtout une domination intégrable $|\\partial_1 f(x,t)|\\le\\varphi(t)$ indépendante de $x$ (globale ou locale sur les segments de $I$). Sans cette domination, l'interversion dérivée et intégrale n'est pas justifiée."
      },
      {
        type: "qcm",
        question: "Que dit la Variante locale du Théorème 3 concernant l'hypothèse iv de domination ?",
        choices: [
          "On peut la supprimer entièrement si $I$ est un intervalle ouvert.",
          "Il suffit que, pour tout segment $S$ inclus dans $I$, il existe $\\varphi_S$ continue par morceaux et intégrable sur $J$ avec $|\\partial_1 f(x,t)|\\le\\varphi_S(t)$ sur $S\\times J$.",
          "Il suffit que $|\\partial_1 f(x,t)|\\le\\varphi(t)$ pour un seul $x_0\\in I$.",
          "Il faut une domination $|f(x,t)|\\le\\varphi(t)$ sur $I\\times J$ en plus de celle de $\\partial_1 f$."
        ],
        answer: 1,
        explanation: "L'hypothèse iv.bis remplace la domination globale sur $I\\times J$ par une domination de $\\partial_1 f$ sur chaque produit $S\\times J$, où $S$ est un segment inclus dans $I$, avec $\\varphi_S$ intégrable sur $J$. Les trois autres hypothèses du Théorème 3 restent exigées."
      },
      {
        type: "qcm",
        question: "Dans le Théorème 4 (dérivation multiple, $p\\in\\mathbb{N}^{*}$), quelle régularité du paramètre $x$ est exigée ?",
        choices: [
          "Pour tout $x\\in I$, la fonction $t\\mapsto f(x,t)$ est de classe $\\mathcal{C}^p$ sur $J$.",
          "Pour tout $t\\in J$, la fonction $x\\mapsto f(x,t)$ est de classe $\\mathcal{C}^p$ sur $I$.",
          "Il suffit que, pour tout $t\\in J$, $x\\mapsto f(x,t)$ soit continue sur $I$, la régularité $\\mathcal{C}^p$ étant obtenue comme conclusion.",
          "La fonction $(x,t)\\mapsto f(x,t)$ doit être de classe $\\mathcal{C}^{p+1}$ sur $I\\times J$."
        ],
        answer: 1,
        explanation: "L'hypothèse i du Théorème 4 porte bien sur la variable $x$ : pour tout $t\\in J$, $x\\mapsto f(x,t)$ est $\\mathcal{C}^p$ sur $I$. La régularité $\\mathcal{C}^p$ de $F$ est la conclusion, et la classe $\\mathcal{C}^{p+1}$ sur $I\\times J$ n'est pas demandée."
      },
      {
        type: "qcm",
        question: "Lorsque les quatre hypothèses du Théorème 4 sont vérifiées pour un entier $p\\ge1$, quelle conclusion obtient-on ?",
        choices: [
          "$F$ est de classe $\\mathcal{C}^p$ sur $I$ mais seule la dérivée d'ordre $p$ s'écrit $\\int_J\\partial_1^p f(x,t)\\mathrm{d}t$.",
          "$F^{(k)}(x)=\\int_J\\partial_1^{k+1} f(x,t)\\mathrm{d}t$ pour tout $k=0,\\dots,p-1$.",
          "$F:x\\mapsto\\int_J f(x,t)\\mathrm{d}t$ est de classe $\\mathcal{C}^p$ sur $I$ et, pour tout $k=1,\\dots,p$, $F^{(k)}(x)=\\int_J\\partial_1^k f(x,t)\\mathrm{d}t$.",
          "$F$ est de classe $\\mathcal{C}^{p+1}$ sur $I$ et $F^{(p+1)}(x)=\\int_J\\partial_1^{p+1} f(x,t)\\mathrm{d}t$."
        ],
        answer: 2,
        explanation: "Le Théorème 4 conclut que $F$ est $\\mathcal{C}^p$ sur $I$ et que l'on peut dériver sous le signe $\\int$ jusqu'à l'ordre $p$ : $F^{(k)}(x)=\\int_J\\partial_1^k f(x,t)\\mathrm{d}t$ pour $1\\le k\\le p$. Il ne donne pas de dérivée d'ordre $p+1$, et toutes les dérivées d'ordre $k\\le p$ sont concernées."
      },
      {
        type: "vf",
        question: "Dans le Théorème 4, pour $k=0,\\dots,p-1$ et tout $x\\in I$, la fonction $t\\mapsto\\partial_1^k f(x,t)$ doit être continue par morceaux et intégrable sur $J$.",
        answer: true,
        explanation: "Vrai. C'est exactement l'hypothèse ii du Théorème 4 : les dérivées d'ordre $k < p$ par rapport au paramètre doivent être continues par morceaux et intégrables sur $J$, tandis que la domination par une fonction intégrable ne porte que sur $\\partial_1^p f$."
      },
      {
        type: "qcm",
        question: "Soit $F(x)=\\int_0^1 e^{xt}\\mathrm{d}t$ pour $x\\in\\mathbb{R}$, avec $f(x,t)=e^{xt}$. Sur tout segment $S=[-R,R]$, $|\\partial_1 f(x,t)|=t e^{xt}\\le e^{R}$ pour $(x,t)\\in S\\times[0,1]$, et $t\\mapsto e^{R}$ est intégrable sur $[0,1]$. Que donne le Théorème 3 (avec sa variante locale) ?",
        choices: [
          "$F$ n'est pas dérivable en $0$, car la domination dépend du segment $S$.",
          "$F'(x)=\\int_0^1 e^{xt}\\mathrm{d}t=F(x)$ pour tout $x\\in\\mathbb{R}$.",
          "$F'(0)=\\int_0^1 0\\,\\mathrm{d}t=0$.",
          "$F$ est $\\mathcal{C}^1$ sur $\\mathbb{R}$ et $F'(x)=\\int_0^1 t e^{xt}\\mathrm{d}t$, donc $F'(0)=\\int_0^1 t\\mathrm{d}t=\\frac{1}{2}$."
        ],
        answer: 3,
        explanation: "Les hypothèses du Théorème 3 sont vérifiées sur chaque segment $S=[-R,R]$ grâce à la domination locale par la constante $e^{R}$ intégrable sur $[0,1]$ : $f$ et $\\partial_1 f$ sont continus en $x$, continus par morceaux en $t$, et $|\\partial_1 f|\\le\\varphi_S$. On dérive donc sous le signe $\\int$, ce qui donne $F'(0)=\\int_0^1 t\\mathrm{d}t=\\frac{1}{2}$. Le piège est d'oublier le facteur $t$ issu de $\\partial_1 f$."
      },
      {
        type: "qcm",
        question: "On pose $f(x,t)=\\frac{\\sin(xt)}{1+t^2}$ pour $x\\in\\mathbb{R}$ et $t\\in J=[0,+\\infty[$. Pour tout $(x,t)$, $|f(x,t)|\\le\\varphi(t)=\\frac{1}{1+t^2}$, qui est intégrable sur $J$, et $\\lim_{x\\to0}f(x,t)=0$. Quelle conclusion autorise le Théorème 1 ?",
        choices: [
          "$\\lim_{x\\to0}\\int_0^{+\\infty}\\frac{\\sin(xt)}{1+t^2}\\mathrm{d}t=0$, car la limite $L$ est nulle et $\\varphi$ est une domination intégrable indépendante de $x$.",
          "$\\lim_{x\\to0}\\int_0^{+\\infty}f(x,t)\\mathrm{d}t=+\\infty$, car $J$ est non borné.",
          "Le Théorème 1 ne s'applique pas, car $t\\mapsto f(x,t)$ n'est pas continue sur $J$ pour tout $x$.",
          "$\\lim_{x\\to0}\\int_0^{+\\infty}f(x,t)\\mathrm{d}t=\\int_0^{+\\infty}\\frac{t}{1+t^2}\\mathrm{d}t$."
        ],
        answer: 0,
        explanation: "Pour chaque $x$, $t\\mapsto f(x,t)$ est continue sur $[0,+\\infty[$ ; la limite simple en $x\\to0$ est la fonction nulle $L=0$, continue par morceaux, et $\\varphi(t)=\\frac{1}{1+t^2}$ est intégrable sur $J$ et indépendante de $x$. Le Théorème 1 donne donc la limite nulle. Sans la domination $\\varphi$, le passage à la limite sur un intervalle non compact ne serait pas justifié."
      },
      {
        type: "vf",
        question: "Dans le Théorème 2 de continuité, la variante locale est interdite : la domination $|f(x,t)|\\le\\varphi(t)$ doit obligatoirement être valable sur tout $A\\times J$ avec une même fonction $\\varphi$.",
        answer: false,
        explanation: "Faux. La Variante locale du Théorème 2 (hypothèse iii.bis) permet, pour chaque $a\\in A$, une domination $|f(x,t)|\\le\\varphi_a(t)$ sur $V_a\\times J$, où $V_a$ est un voisinage de $a$ dans $A$ et $\\varphi_a$ est intégrable sur $J$. La conclusion de continuité sur $A$ reste inchangée."
      },
      {
        type: "qcm",
        question: "Quelles sont les hypothèses exactes de continuité du Théorème 2 (avec la domination intégrable en $\\varphi$) ?",
        choices: [
          "Pour tout $x\\in A$, $t\\mapsto f(x,t)$ est continue par morceaux sur $J$ ; pour tout $t\\in J$, $x\\mapsto f(x,t)$ est continue sur $A$.",
          "Pour tout $x\\in A$, $t\\mapsto f(x,t)$ est continue sur $J$ ; pour tout $t\\in J$, $x\\mapsto f(x,t)$ est continue par morceaux sur $A$.",
          "La fonction $f$ est continue sur le produit $A\\times J$, ce qui remplace les deux continuités séparées.",
          "Il suffit que, pour tout $t\\in J$, $x\\mapsto f(x,t)$ soit continue sur $A$, sans condition sur la variable $t$."
        ],
        answer: 0,
        explanation: "Le Théorème 2 impose deux continuités séparées : par morceaux en $t$ pour chaque $x$ (pour définir l'intégrale), et pleine en $x$ sur $A$ pour chaque $t$. Inverser les régularités ou supprimer la continuité en $t$ ne correspond pas aux hypothèses du cours."
      },
      {
        type: "qcm",
        question: "Soit $F(x)=\\int_0^{+\\infty}\\frac{e^{-xt}}{1+t^2}\\mathrm{d}t$ pour $x\\in[0,+\\infty[$. Quel théorème justifie la continuité de $F$ sur $[0,+\\infty[$ et quelle est la valeur de $F(0)$ ?",
        choices: [
          "Le Théorème 2 avec la domination globale $\\varphi(t)=\\frac{1}{1+t^2}$ intégrable sur $[0,+\\infty[$, et $F(0)=\\int_0^{+\\infty}\\frac{\\mathrm{d}t}{1+t^2}=\\frac{\\pi}{2}$.",
          "Le Théorème 3, car $x\\mapsto e^{-xt}$ est $\\mathcal{C}^1$ ; $F(0)=0$.",
          "Le Théorème 1 avec $a=0$ et $\\varphi(t)=e^{-t}$, qui est intégrable ; $F(0)=+\\infty$.",
          "Aucun théorème du chapitre ne s'applique, car il n'existe pas de domination intégrable sur $[0,+\\infty[$."
        ],
        answer: 0,
        explanation: "Pour $x\\ge0$, $0\\le e^{-xt}\\le1$, donc $|f(x,t)|\\le\\frac{1}{1+t^2}$ sur $[0,+\\infty[\\times[0,+\\infty[$ avec $\\frac{1}{1+t^2}$ intégrable ; les continuités séparées sont claires, donc le Théorème 2 donne la continuité de $F$. En $x=0$, $f(0,t)=\\frac{1}{1+t^2}$ et $\\int_0^{+\\infty}\\frac{\\mathrm{d}t}{1+t^2}=\\frac{\\pi}{2}$."
      },
      {
        type: "qcm",
        question: "Soit $F(x)=\\int_0^{+\\infty}e^{-xt}\\mathrm{d}t$ définie pour $x>0$, donc $F(x)=\\frac{1}{x}$. Sur tout segment $S=[\\alpha,+\\infty[$ avec $\\alpha>0$, $|\\partial_1 f(x,t)|=t e^{-xt}\\le t e^{-\\alpha t}$ pour tout $(x,t)\\in S\\times[0,+\\infty[$, et $t\\mapsto t e^{-\\alpha t}$ est intégrable sur $[0,+\\infty[$. Que conclut le Théorème 3 avec sa variante locale ?",
        choices: [
          "$F$ n'est pas dérivable, car il n'existe pas de domination sur tout $]0,+\\infty[\\times[0,+\\infty[$.",
          "$F'(x)=\\int_0^{+\\infty}e^{-xt}\\mathrm{d}t=\\frac{1}{x}$.",
          "$F$ est $\\mathcal{C}^1$ sur $]0,+\\infty[$ et $F'(x)=-\\int_0^{+\\infty}t e^{-xt}\\mathrm{d}t=-\\frac{1}{x^2}$ pour tout $x>0$.",
          "$F'(x)=-\\int_0^{+\\infty}t e^{-xt}\\mathrm{d}t=-\\frac{1}{x}$ pour tout $x>0$."
        ],
        answer: 2,
        explanation: "La variante locale iv.bis du Théorème 3 s'applique sur chaque segment $S=[\\alpha,+\\infty[$ inclus dans $I=]0,+\\infty[$ grâce à la domination $\\varphi_S(t)=t e^{-\\alpha t}$ intégrable sur $[0,+\\infty[$. On peut donc dériver sous le signe $\\int$ : $\\partial_1 f(x,t)=-t e^{-xt}$, d'où $F'(x)=-\\int_0^{+\\infty}t e^{-xt}\\mathrm{d}t=-\\frac{1}{x^2}$, en accord avec $F(x)=\\frac{1}{x}$."
      },
      {
        type: "vf",
        question: "Dans le Théorème 4, la domination par une fonction intégrable sur $J$ ne porte que sur $\\partial_1^p f$ : les dérivées $\\partial_1^k f$ pour $k=0,\\dots,p-1$ sont seulement supposées continues par morceaux et intégrables sur $J$.",
        answer: true,
        explanation: "Vrai. L'hypothèse ii demande à $\\partial_1^k f$ ($k\\le p-1$) d'être continue par morceaux et intégrable sur $J$ pour chaque $x$, tandis que l'hypothèse iv (ou iv.bis sur les segments de $I$) impose une domination intégrable uniquement pour $\\partial_1^p f$. C'est cette dernière qui permet de dériver $p$ fois sous le signe $\\int$."
      }
    ]
  },
  11: {
    title: "Ensembles dénombrables et familles sommables",
    questions: [
      {
        type: "qcm",
        question: "Selon la Définition 1, un ensemble $E$ est dit dénombrable s'il existe :",
        choices: [
          "une injection de $E$ dans $\\mathbb{N}$",
          "une surjection de $\\mathbb{N}$ dans $E$",
          "une bijection de $\\mathbb{N}$ dans une partie finie de $E$",
          "une bijection de $E$ dans $\\mathbb{N}$"
        ],
        answer: 3,
        explanation: "La Définition 1 impose une bijection entre $E$ et $\\mathbb{N}$, donc un ensemble dénombrable est forcément infini. L'injection de $E$ dans $\\mathbb{N}$ et la surjection de $\\mathbb{N}$ dans $E$ ne caractérisent que les ensembles au plus dénombrables (Proposition 2), qui peuvent être finis."
      },
      {
        type: "qcm",
        question: "Parmi les ensembles suivants, lequel n'est pas dénombrable d'après la fiche ?",
        choices: [
          "$\\mathbb{Q}$",
          "$\\mathbb{Z}$",
          "$\\mathbb{R}$",
          "$\\mathbb{N}^{2}$"
        ],
        answer: 2,
        explanation: "La Proposition 5 affirme que $\\mathbb{R}$ n'est pas dénombrable. En revanche $\\mathbb{Z}$ et $\\mathbb{N}^{2}$ sont dénombrables (Corollaire 2), et $\\mathbb{Q}$ l'est aussi (Corollaire 3) : le piège est de confondre densité dans $\\mathbb{R}$ et non-dénombrabilité."
      },
      {
        type: "vf",
        question: "Toute partie d'un ensemble dénombrable est dénombrable.",
        answer: false,
        explanation: "Le Corollaire 1 précise que toute partie INFINIE d'un ensemble dénombrable est dénombrable. Une partie finie n'est pas en bijection avec $\\mathbb{N}$ : elle est seulement au plus dénombrable, d'où le piège sur le mot « toute »."
      },
      {
        type: "qcm",
        question: "D'après la Proposition 2, quelle propriété est équivalente à « $E$ est au plus dénombrable » ?",
        choices: [
          "il existe une bijection de $E$ dans $\\mathbb{N}$",
          "il existe une injection de $E$ dans $\\mathbb{N}$",
          "il existe une surjection de $E$ dans $\\mathbb{N}$",
          "$E$ contient une partie en bijection avec $\\mathbb{N}$"
        ],
        answer: 1,
        explanation: "La Proposition 2 donne l'équivalence entre « $E$ est au plus dénombrable », « il existe une injection de $E$ dans $\\mathbb{N}$ » et « il existe une surjection de $\\mathbb{N}$ dans $E$ ». Le piège est le sens de la surjection : elle part de $\\mathbb{N}$ vers $E$, et non de $E$ vers $\\mathbb{N}$."
      },
      {
        type: "qcm",
        question: "La réunion d'une famille au plus dénombrable d'ensembles au plus dénombrables est :",
        choices: [
          "au plus dénombrable",
          "toujours dénombrable",
          "toujours finie",
          "non dénombrable"
        ],
        answer: 0,
        explanation: "C'est l'énoncé exact de la Proposition 4. Le résultat porte sur « au plus dénombrable » et non sur « dénombrable », car une telle réunion peut rester finie (par exemple une réunion d'ensembles vides) : la conclusion « toujours dénombrable » serait fausse."
      },
      {
        type: "qcm",
        question: "Selon la Proposition 3, le produit cartésien d'un nombre fini non nul d'ensembles dénombrables est :",
        choices: [
          "non dénombrable",
          "dénombrable",
          "toujours fini",
          "au plus dénombrable mais jamais dénombrable"
        ],
        answer: 1,
        explanation: "La Proposition 3 assure que le produit cartésien d'un nombre fini non nul d'ensembles dénombrables est dénombrable, ce qui donne notamment $\\mathbb{N}^{2}$ dénombrable au Corollaire 2. Le piège est d'étendre abusivement ce résultat à un produit infini, qui peut ne pas être dénombrable."
      },
      {
        type: "vf",
        question: "Une suite $(u_{n})_{n\\in\\mathbb{N}}$ à valeurs dans $\\mathbb{R}_{+}$ est sommable si et seulement si la série $\\sum u_{n}$ converge, et dans ce cas $\\sum_{n\\in\\mathbb{N}}u_{n}=\\sum_{n=0}^{+\\infty}u_{n}$.",
        answer: true,
        explanation: "C'est exactement la Proposition 6, qui relie la somme au sens des familles à la somme d'une série de réels positifs. On retrouve la valeur habituelle de la série à condition de faire commencer l'indice à $0$."
      },
      {
        type: "qcm",
        question: "Dans la Définition 2, pour une famille $(x_{i})_{i\\in I}$ d'éléments de $\\mathbb{R}_{+}\\cup\\{+\\infty\\}$, la somme $\\sum_{i\\in I}x_{i}$ est :",
        choices: [
          "la limite de $\\sum_{k=0}^{n}x_{k}$ pour une énumération choisie de $I$",
          "la borne inférieure des sommes $\\sum_{i\\in J}x_{i}$ sur les parties finies $J$ de $I$",
          "la borne supérieure des sommes $\\sum_{i\\in J}x_{i}$ sur les parties finies $J$ de $I$",
          "la somme des seuls termes non nuls, toujours finie"
        ],
        answer: 2,
        explanation: "La Définition 2 pose $A=\\{\\sum_{i\\in J}x_{i},\\ J \\text{ partie finie de } I\\}$, appelle la famille sommable si $A$ est majorée, et définit la somme comme $\\sup A$ dans $\\mathbb{R}_{+}\\cup\\{+\\infty\\}$. Le piège est qu'aucun ordre de sommation n'intervient, et que la somme peut valoir $+\\infty$ sans que la famille soit sommable."
      },
      {
        type: "qcm",
        question: "D'après la Définition 3, une famille $(z_{i})_{i\\in I}$ de nombres complexes est sommable si et seulement si :",
        choices: [
          "la série $\\sum z_{i}$ converge dans un ordre fixé",
          "la famille $(|z_{i}|)_{i\\in I}$ est sommable",
          "la famille $(\\text{Re}(z_{i}))_{i\\in I}$ est sommable",
          "la suite $(z_{i})_{i\\in I}$ tend vers $0$"
        ],
        answer: 1,
        explanation: "La Définition 3 réduit la sommabilité complexe à celle de la famille des modules, c'est-à-dire à une sommabilité absolue (Proposition 11 pour les suites). Les autres propositions sont trop faibles : la convergence simple ou la tendance vers $0$ n'empêchent pas une divergence de la somme des modules."
      },
      {
        type: "vf",
        question: "Si la série $\\sum u_{n}$ de nombres réels converge, alors la suite $(u_{n})_{n\\in\\mathbb{N}}$ est sommable au sens de la Définition 3.",
        answer: false,
        explanation: "La Proposition 11 impose la convergence ABSOLUE : une suite est sommable si et seulement si $\\sum |u_{n}|$ converge. Le contre-exemple classique $u_{n}=\\frac{(-1)^{n}}{n+1}$ donne une série convergente mais non absolument convergente, donc une suite non sommable."
      },
      {
        type: "qcm",
        question: "Soit $(z_{k})_{k\\in I}$ une famille sommable de nombres complexes et $\\sigma$ une permutation de $I$. Que peut-on affirmer ?",
        choices: [
          "la famille réarrangée est sommable mais sa somme change en général",
          "la famille réarrangée n'est pas nécessairement sommable",
          "l'égalité des sommes n'est garantie que lorsque $I=\\mathbb{N}$",
          "la famille $(z_{\\sigma(k)})_{k\\in I}$ est sommable et $\\sum_{k\\in I}z_{\\sigma(k)}=\\sum_{k\\in I}z_{k}$"
        ],
        answer: 3,
        explanation: "Le Corollaire 5 (commutativité) assure à la fois la sommabilité du réarrangement et l'invariance de la somme, grâce à la Proposition 13 de changement d'indexation. Le piège est de transférer aux familles sommables le comportement des séries semi-convergentes, dont la somme dépend de l'ordre."
      },
      {
        type: "qcm",
        question: "Soit $(z_{k})_{k\\in I}$ une famille sommable de nombres complexes et $(I_{n})_{n\\in\\mathbb{N}}$ une partition de $I$. Que garantit le Théorème 2 ?",
        choices: [
          "chaque paquet est sommable, la famille des sommes de paquets est sommable et $\\sum_{k\\in I}z_{k}=\\sum_{n\\in\\mathbb{N}}\\left(\\sum_{k\\in I_{n}}z_{k}\\right)$",
          "seule la sommabilité de chaque paquet $(z_{k})_{k\\in I_{n}}$ est assurée",
          "l'égalité $\\sum_{k\\in I}z_{k}=\\sum_{n\\in\\mathbb{N}}\\left(\\sum_{k\\in I_{n}}z_{k}\\right)$ exige que chaque $I_{n}$ soit fini",
          "la famille des sommes de paquets converge mais n'est pas nécessairement sommable"
        ],
        answer: 0,
        explanation: "Le Théorème 2 (sommation par paquets) donne les deux points i et ii, avec l'égalité des sommes, sans supposer les paquets finis. Le piège est d'oublier la sommabilité de la suite des sommes de paquets, qui fait partie de l'hypothèse de conclusion."
      },
      {
        type: "qcm",
        question: "Soient $(a_{i})_{i\\in I}$ et $(b_{j})_{j\\in J}$ deux familles sommables de nombres complexes. D'après la Proposition 16 :",
        choices: [
          "la famille $(a_{i}b_{j})_{(i,j)\\in I\\times J}$ est sommable et $\\sum_{(i,j)\\in I\\times J}a_{i}b_{j}=\\left(\\sum_{i\\in I}a_{i}\\right)\\left(\\sum_{j\\in J}b_{j}\\right)$",
          "la famille $(a_{i}b_{j})_{(i,j)\\in I\\times J}$ n'est sommable que si $I=J$",
          "$\\sum_{(i,j)\\in I\\times J}a_{i}b_{j}=\\sum_{i\\in I}a_{i}+\\sum_{j\\in J}b_{j}$",
          "la somme sur $I\\times J$ dépend de l'ordre de parcours des indices"
        ],
        answer: 0,
        explanation: "La Proposition 16 établit la sommabilité de la famille produit et l'identité entre somme sur $I\\times J$ et produit des deux sommes. C'est une conséquence directe de la sommabilité absolue ; le piège est de croire que l'égalité impose des ensembles d'indices identiques ou un ordre de parcours."
      },
      {
        type: "vf",
        question: "Pour une famille $(a_{i,j})_{(i,j)\\in\\mathbb{N}^{2}}$ de réels positifs, la Proposition 17 affirme qu'elle est sommable si et seulement si chaque série $\\sum_{j\\ge 0}a_{i,j}$ converge et la série $\\sum_{i\\ge 0}\\left(\\sum_{j=0}^{+\\infty}a_{i,j}\\right)$ converge, avec alors $\\sum_{(i,j)\\in\\mathbb{N}^{2}}a_{i,j}=\\sum_{i=0}^{+\\infty}\\left(\\sum_{j=0}^{+\\infty}a_{i,j}\\right)$.",
        answer: true,
        explanation: "C'est la formulation exacte de la Proposition 17 (cas des réels positifs), qui découle de la sommation par paquets sur les lignes. L'hypothèse de positivité est essentielle : elle permet de travailler avec les bornes supérieures des sommes finies sans problème de signe."
      },
      {
        type: "qcm",
        question: "Soit $(a_{i,j})_{(i,j)\\in\\mathbb{N}^{2}}$ une famille SOMMABLE de nombres complexes. D'après la Proposition 18 :",
        choices: [
          "$\\sum_{(i,j)\\in\\mathbb{N}^{2}}a_{i,j}=\\sum_{i=0}^{+\\infty}\\left(\\sum_{j=0}^{+\\infty}a_{i,j}\\right)=\\sum_{j=0}^{+\\infty}\\left(\\sum_{i=0}^{+\\infty}a_{i,j}\\right)$",
          "les deux sommes itérées divergent nécessairement",
          "la convergence de chaque ligne et de chaque colonne suffirait à remplacer l'hypothèse de sommabilité",
          "$\\sum_{i=0}^{+\\infty}\\left(\\sum_{j=0}^{+\\infty}a_{i,j}\\right)=-\\sum_{j=0}^{+\\infty}\\left(\\sum_{i=0}^{+\\infty}a_{i,j}\\right)$"
        ],
        answer: 0,
        explanation: "La Proposition 18 autorise l'interversion des deux sommations dès que la famille est sommable, c'est-à-dire absolument sommable. Le piège est de vouloir se contenter de la convergence séparée des lignes et des colonnes : sans sommabilité de la famille, l'interversion peut échouer."
      },
      {
        type: "qcm",
        question: "Soient $(w_{k})_{k\\in I}$ et $(z_{k})_{k\\in I}$ deux familles de nombres complexes telles que $|w_{k}|\\le|z_{k}|$ pour tout $k\\in I$, avec $(z_{k})_{k\\in I}$ sommable. Alors :",
        choices: [
          "$(w_{k})_{k\\in I}$ est sommable seulement si $I$ est fini",
          "$\\sum_{k\\in I}|w_{k}|=\\sum_{k\\in I}|z_{k}|$",
          "$(w_{k})_{k\\in I}$ est sommable",
          "$(w_{k})_{k\\in I}$ peut ne pas être sommable si $w_{k}$ n'est pas réel positif"
        ],
        answer: 2,
        explanation: "La Proposition 12 (comparaison) applique la Proposition 8 aux familles de réels positifs $(|w_{k}|)$ et $(|z_{k}|)$ : la domination par une famille sommable impose $\\sum|w_{k}|\\le\\sum|z_{k}|<+\\infty$. Le piège est d'exiger une comparaison sur les termes eux-mêmes plutôt que sur les modules."
      },
      {
        type: "vf",
        question: "Pour une famille $(x_{i})_{i\\in I}$ d'éléments de $\\mathbb{R}_{+}\\cup\\{+\\infty\\}$, si $\\sum_{i\\in I}x_{i}=+\\infty$, alors la famille $(x_{i})_{i\\in I}$ est sommable.",
        answer: false,
        explanation: "La Définition 2 dit que la famille est sommable si et seulement si l'ensemble $A$ des sommes sur les parties finies est majoré, ce qui équivaut à $\\sum_{i\\in I}x_{i}<+\\infty$. Si la somme vaut $+\\infty$, elle est bien définie dans $\\mathbb{R}_{+}\\cup\\{+\\infty\\}$ mais la famille n'est pas sommable : ne pas confondre « somme définie » et « famille sommable »."
      },
      {
        type: "qcm",
        question: "En utilisant la Proposition 16, que vaut $\\sum_{(i,j)\\in\\mathbb{N}^{2}}2^{-(i+j)}$ ?",
        choices: [
          "$1$",
          "$2$",
          "$3$",
          "$4$"
        ],
        answer: 3,
        explanation: "On écrit $2^{-(i+j)}=2^{-i}2^{-j}$ avec $a_{i}=2^{-i}$ et $b_{j}=2^{-j}$, deux familles sommables de somme $\\sum_{i=0}^{+\\infty}2^{-i}=2$. La Proposition 16 donne donc $2\\times 2=4$ ; le piège classique est d'oublier que la somme géométrique commence à $i=0$ et de trouver $1$."
      }
    ]
  },
  12: {
    title: "Algèbre bilinéaire",
    questions: [
      {
        type: "qcm",
        question: "D'après la Définition 1, pour une partie $A$ d'un espace préhilbertien réel $E$, que désigne $A^{\\perp}$ ?",
        choices: [
          "$\\{x\\in A \\mid \\langle x, x\\rangle=0\\}$",
          "$\\{x\\in E \\mid \\exists y\\in A,\\ \\langle x, y\\rangle=0\\}$",
          "le complémentaire de $A$ dans $E$",
          "$\\{x\\in E \\mid \\forall y\\in A,\\ \\langle x, y\\rangle=0\\}$"
        ],
        answer: 3,
        explanation: "La Définition 1 définit $A^{\\perp}$ comme l'ensemble des vecteurs orthogonaux à TOUS les vecteurs de $A$ : c'est le plus grand sous-espace vectoriel orthogonal à $A$. Le piège est de n'exiger l'orthogonalité qu'à un seul élément de $A$, ou de confondre orthogonal et complémentaire ensembliste."
      },
      {
        type: "qcm",
        question: "Soit $F$ un sous-espace vectoriel de dimension finie d'un espace euclidien $E$ de dimension $n$. Quelle affirmation est correcte ?",
        choices: [
          "$F\\cap F^{\\perp}\\ne\\{0\\}$ et $F+F^{\\perp}$ n'est pas une somme directe",
          "$(F^{\\perp})^{\\perp}$ est strictement contenu dans $F$",
          "$F\\oplus F^{\\perp}=E$, $F=(F^{\\perp})^{\\perp}$ et $\\dim(F^{\\perp})=n-\\dim(F)$",
          "$\\dim(F^{\\perp})=\\dim(F)$"
        ],
        answer: 2,
        explanation: "La Proposition 3 regroupe ces trois résultats pour un sous-espace de dimension finie. Le piège porte sur les hypothèses : l'égalité $F=(F^{\\perp})^{\\perp}$ et le calcul de la dimension sont énoncés dans ce cadre, et $F\\cap F^{\\perp}=\\{0\\}$ car $\\|x\\|^{2}=\\langle x, x\\rangle=0$ impose $x=0$."
      },
      {
        type: "vf",
        question: "Toute famille orthogonale de vecteurs de $E$ est libre.",
        answer: false,
        explanation: "La Proposition 1 précise « toute famille orthogonale de vecteurs NON NULS est libre ». Si la famille contient le vecteur nul, elle est orthogonale à tous les autres mais elle est liée : les familles orthonormales, elles, sont toujours libres car leurs vecteurs sont unitaires."
      },
      {
        type: "qcm",
        question: "Soit $F$ un sous-espace de dimension finie de $E$ et $(e_{1},\\dots,e_{p})$ une base orthonormale de $F$. Le projecteur orthogonal $p_{F}$ sur $F$ vérifie :",
        choices: [
          "$\\forall x\\in E,\\ p_{F}(x)=\\sum_{k=1}^{p}\\langle x, e_{k}\\rangle x$",
          "$\\forall x\\in E,\\ p_{F}(x)=\\sum_{k=1}^{p}\\langle x, e_{k}\\rangle e_{k}$",
          "$\\forall x\\in E,\\ p_{F}(x)=x-\\sum_{k=1}^{p}\\langle x, e_{k}\\rangle e_{k}$",
          "$p_{F}$ n'est défini que lorsque $E=F$"
        ],
        answer: 1,
        explanation: "C'est la formule de la Proposition 4 : on projette $x$ sur chaque vecteur de la base orthonormale de $F$ puis on somme. L'expression du choix 3 donne au contraire la composante orthogonale $x-p_{F}(x)\\in F^{\\perp}$ ; le piège est de ne pas normaliser les vecteurs de la base."
      },
      {
        type: "qcm",
        question: "Si $A\\in\\mathcal{M}_{n}(\\mathbb{R})$ vérifie $A^{T}A=I_{n}$, alors :",
        choices: [
          "$\\det(A)=1$ nécessairement",
          "les vecteurs lignes de $A$ sont orthogonaux mais non unitaires",
          "ses vecteurs colonnes forment une base orthonormale de $\\mathbb{R}^{n}$ et $\\det(A)\\in\\{-1,1\\}$",
          "$A$ est nécessairement symétrique"
        ],
        answer: 2,
        explanation: "La Remarque préliminaire donne $A^{T}A=(\\langle A_{i}, A_{j}\\rangle_{n})$, donc $A^{T}A=I_{n}$ signifie que les colonnes sont orthonormales (Proposition 5), et la Proposition 6 impose $\\det(A)\\in\\{-1,1\\}$. Le piège est d'oublier les matrices orthogonales indirectes, de déterminant $-1$."
      },
      {
        type: "vf",
        question: "Pour deux matrices $A$ et $B$ de $\\mathcal{M}_{n}(\\mathbb{R})$ de colonnes $A_{1},\\dots,A_{n}$ et $B_{1},\\dots,B_{n}$, la matrice $A^{T}B$ a pour coefficient $(i,j)$ le produit scalaire canonique $\\langle A_{i}, B_{j}\\rangle_{n}$.",
        answer: true,
        explanation: "C'est la Remarque préliminaire de la section 2 : le produit $A^{T}B$ est la matrice des produits scalaires des colonnes de $A$ et de $B$. En particulier $A^{T}A$ est la matrice de Gram des colonnes de $A$, ce qui explique la caractérisation des matrices orthogonales."
      },
      {
        type: "qcm",
        question: "Soit $\\mathcal{B}$ une base orthonormale de $E$, $u\\in\\mathcal{L}(E)$ et $A=\\text{mat}_{\\mathcal{B}}(u)$. La matrice de l'adjoint $u^{*}$ dans $\\mathcal{B}$ est :",
        choices: [
          "$A^{-1}$",
          "$A^{T}$",
          "$-A$",
          "$A^{2}$"
        ],
        answer: 1,
        explanation: "La Proposition 19 donne $\\text{mat}_{\\mathcal{B}}(u^{*})=\\text{mat}_{\\mathcal{B}}(u)^{T}=A^{T}$, conséquence de $\\langle u(x), y\\rangle=\\langle x, u^{*}(y)\\rangle$ (Définition 6). Le piège est que cette traduction matricielle exige une base ORTHONORMALE : dans une base quelconque, la matrice de $u^{*}$ n'est pas simplement la transposée."
      },
      {
        type: "qcm",
        question: "Pour $u$ et $v$ dans $\\mathcal{L}(E)$, quel est l'adjoint du composé $u\\circ v$ ?",
        choices: [
          "$u^{*}\\circ v^{*}$",
          "$v^{*}\\circ u^{*}$",
          "$(u\\circ v)^{-1}$",
          "$u^{*}\\circ v$"
        ],
        answer: 1,
        explanation: "La Proposition 17 donne $(u\\circ v)^{*}=v^{*}\\circ u^{*}$ : la prise de l'adjoint inverse l'ordre de composition, comme la transposition pour un produit de matrices. Le piège classique est de conserver l'ordre $u^{*}\\circ v^{*}$."
      },
      {
        type: "qcm",
        question: "D'après la Proposition 22, quelle condition caractérise le fait que $u\\in\\mathcal{L}(E)$ est une isométrie vectorielle ?",
        choices: [
          "$u^{*}\\circ u=\\text{Id}$, donc $u$ est inversible et $u^{-1}=u^{*}$",
          "$u^{*}=u$",
          "$u\\circ u=\\text{Id}$",
          "$\\det(u)=1$"
        ],
        answer: 0,
        explanation: "La Proposition 22 relie la conservation de la norme (Définition 7) à $u^{*}\\circ u=\\text{Id}$. Le piège est de confondre avec $u^{*}=u$ (endomorphisme autoadjoint) ou avec $\\det(u)=1$ : une isométrie indirecte a pour déterminant $-1$ (Corollaire 1)."
      },
      {
        type: "vf",
        question: "Si $F$ est un sous-espace vectoriel stable par un endomorphisme $u\\in\\mathcal{L}(E)$, alors $F^{\\perp}$ est toujours stable par $u$.",
        answer: false,
        explanation: "La Proposition 18 affirme seulement que $F$ est stable par $u$ si et seulement si $F^{\\perp}$ est stable par $u^{*}$. Pour obtenir la stabilité de $F^{\\perp}$ par $u$ lui-même, il faut une hypothèse supplémentaire : $u$ isométrie vectorielle (Proposition 23) ou $u$ autoadjoint (Proposition 31)."
      },
      {
        type: "qcm",
        question: "D'après la Proposition 11, quelles sont exactement les matrices de $\\mathcal{SO}_{2}(\\mathbb{R})$ ?",
        choices: [
          "$\\begin{pmatrix}\\cos(\\theta) & \\sin(\\theta) \\\\ \\sin(\\theta) & -\\cos(\\theta)\\end{pmatrix}$, $\\theta\\in\\mathbb{R}$",
          "$\\begin{pmatrix}\\cos(\\theta) & 0 \\\\ 0 & \\sin(\\theta)\\end{pmatrix}$, $\\theta\\in\\mathbb{R}$",
          "$\\begin{pmatrix}a & -b \\\\ b & a\\end{pmatrix}$ avec $a^{2}+b^{2}=2$",
          "$R(\\theta)=\\begin{pmatrix}\\cos(\\theta) & -\\sin(\\theta) \\\\ \\sin(\\theta) & \\cos(\\theta)\\end{pmatrix}$, $\\theta\\in\\mathbb{R}$"
        ],
        answer: 3,
        explanation: "La Proposition 11 donne la forme des rotations $R(\\theta)$ pour les matrices de déterminant $1$ ; la première proposition est celle des matrices de $\\mathcal{O}_{2}(\\mathbb{R})\\setminus\\mathcal{SO}_{2}(\\mathbb{R})$, de déterminant $-1$. Le piège est de ne pas vérifier le déterminant avant de choisir la forme."
      },
      {
        type: "qcm",
        question: "L'application $R:\\theta\\mapsto\\begin{pmatrix}\\cos(\\theta) & -\\sin(\\theta) \\\\ \\sin(\\theta) & \\cos(\\theta)\\end{pmatrix}$ est un morphisme surjectif de $(\\mathbb{R},+)$ dans $\\mathcal{SO}_{2}(\\mathbb{R})$ dont le noyau est :",
        choices: [
          "$2\\pi\\mathbb{Z}$",
          "$\\pi\\mathbb{Z}$",
          "$\\{0\\}$",
          "$\\mathbb{Z}$"
        ],
        answer: 0,
        explanation: "La Proposition 13 donne $\\ker(R)=2\\pi\\mathbb{Z}$ : en effet $R(\\theta)=I_{2}$ si et seulement si $\\cos(\\theta)=1$ et $\\sin(\\theta)=0$. Le piège est d'inclure $\\pi$, car $R(\\pi)=-I_{2}\\ne I_{2}$."
      },
      {
        type: "qcm",
        question: "Soit $u$ un endomorphisme autoadjoint de $E$. D'après la Proposition 34, « $u$ est défini positif » équivaut à :",
        choices: [
          "toutes les valeurs propres de $u$ sont strictement positives",
          "$\\langle x, u(x)\\rangle\\ge 0$ pour tout $x\\in E$",
          "$\\det(u)\\gt 0$",
          "toutes les valeurs propres de $u$ sont non nulles"
        ],
        answer: 0,
        explanation: "La Définition 9 et la Proposition 34 caractérisent $u\\in\\mathcal{S}^{++}(E)$ par $\\text{Sp}(u)\\subset\\mathbb{R}_{+}^{*}$. La condition $\\langle x,u(x)\\rangle\\ge 0$ ne définit que $u\\in\\mathcal{S}^{+}(E)$, où la valeur propre $0$ est autorisée : le piège est la nuance entre positif et défini positif."
      },
      {
        type: "vf",
        question: "Pour tout $u\\in\\mathcal{L}(E)$, on a $u^{*}\\circ u\\in\\mathcal{S}^{+}(E)$ et $\\ker(u)=\\ker(u^{*}\\circ u)$.",
        answer: true,
        explanation: "Ces deux assertions font partie de la Proposition 37, avec aussi $u=0\\iff u^{*}\\circ u=0$ et $u^{*}\\circ u\\in\\mathcal{S}^{++}(E)\\iff u\\in\\mathcal{GL}(E)$. Le lien avec le noyau vient de $\\langle u(x), u(x)\\rangle=\\langle x, u^{*}(u(x))\\rangle=0\\iff u(x)=0$."
      },
      {
        type: "qcm",
        question: "Quelle est la dimension de $\\mathcal{S}(E)$, l'espace des endomorphismes autoadjoints d'un espace euclidien $E$ de dimension $n$ ?",
        choices: [
          "$n^{2}$",
          "$\\dfrac{n(n-1)}{2}$",
          "$n$",
          "$\\dfrac{n(n+1)}{2}$"
        ],
        answer: 3,
        explanation: "Le Corollaire 3 donne $\\dim(\\mathcal{S}(E))=\\dfrac{n(n+1)}{2}$. Dans une base orthonormale, la Proposition 32 identifie $\\mathcal{S}(E)$ aux matrices symétriques réelles, soit $n$ coefficients diagonaux et $\\dfrac{n(n-1)}{2}$ coefficients symétriques hors diagonale."
      },
      {
        type: "qcm",
        question: "Que garantit le théorème spectral (Théorème 2) pour un endomorphisme autoadjoint $u$ de $E$ ?",
        choices: [
          "$u$ est nécessairement une isométrie vectorielle",
          "tous les sous-espaces propres de $u$ sont de dimension $1$",
          "il existe une base orthonormale de $E$ formée de vecteurs propres de $u$",
          "$u$ est nécessairement inversible"
        ],
        answer: 2,
        explanation: "Le Théorème 2 affirme que $u$ est orthogonalement diagonalisable : une base orthonormale de $E$ formée de vecteurs propres existe, les sous-espaces propres étant orthogonaux entre eux (Proposition 33). Le piège est de conclure à tort que les valeurs propres sont toutes distinctes, non nulles, ou de module $1$."
      },
      {
        type: "vf",
        question: "Toute matrice $A\\in\\mathcal{O}_{n}(\\mathbb{R})$ est orthogonalement semblable à une matrice diagonale.",
        answer: false,
        explanation: "Le Théorème 1 donne seulement une réduction diagonale par blocs, avec des blocs $(1)$, $(-1)$ ou $\\mathcal{R}(\\theta)$. Contre-exemple classique : $R(\\theta)\\in\\mathcal{SO}_{2}(\\mathbb{R})$ avec $\\theta\\notin\\{0,\\pi\\}$ n'a aucune valeur propre réelle et ne peut donc être diagonalisée sur $\\mathbb{R}$."
      },
      {
        type: "qcm",
        question: "Dans $\\mathbb{R}^{2}$ muni du produit scalaire canonique, soit $F=\\text{Vect}((1,1))$ et $x=(3,1)$. Que vaut le projeté orthogonal $p_{F}(x)$ ?",
        choices: [
          "$(2,2)$",
          "$(3,0)$",
          "$(1,1)$",
          "$(4,4)$"
        ],
        answer: 0,
        explanation: "Avec la base orthonormale $e=\\frac{1}{\\sqrt{2}}(1,1)$ de $F$, la Proposition 4 donne $\\langle x, e\\rangle=\\frac{4}{\\sqrt{2}}=2\\sqrt{2}$, puis $p_{F}(x)=2\\sqrt{2}\\,e=(2,2)$. Le piège est d'appliquer la formule à $(1,1)$ sans le normaliser, ce qui conduirait à $(4,4)$."
      }
    ]
  },
  13: {
    title: "Séries entières",
    questions: [
      {
        type: "qcm",
        question: "D'après la Définition 1, qu'appelle-t-on une série entière complexe ?",
        choices: [
          "une série de fonctions $\\sum u_{n}$ avec $u_{n}:z\\mapsto a_{n}z^{n}$ et $a_{n}\\in\\mathbb{C}$",
          "une série $\\sum a_{n}$ de nombres complexes",
          "une série de la forme $\\sum a_{n}z^{-n}$",
          "toute série de fonctions définies sur $\\mathbb{C}$"
        ],
        answer: 0,
        explanation: "La Définition 1 exige que le terme général soit de la forme $a_{n}z^{n}$ avec $n\\in\\mathbb{N}$ et $a_{n}\\in\\mathbb{C}$, la suite $(a_{n})$ étant celle des coefficients. Le piège est de prendre une série numérique ou une série de fonctions arbitraires : l'exposant doit être un entier naturel."
      },
      {
        type: "qcm",
        question: "Le produit de Cauchy de deux séries entières $\\sum a_{n}z^{n}$ et $\\sum b_{n}z^{n}$ est la série entière $\\sum c_{n}z^{n}$ avec :",
        choices: [
          "$c_{n}=\\sum_{k=0}^{n}a_{k}b_{n-k}$",
          "$c_{n}=a_{n}b_{n}$",
          "$c_{n}=\\sum_{k=0}^{n}a_{k}b_{k}$",
          "$c_{n}=\\sum_{k=0}^{+\\infty}a_{k}b_{n+k}$"
        ],
        answer: 0,
        explanation: "La Proposition 2 donne $c_{n}=\\sum_{k=0}^{n}a_{k}b_{n-k}$ : les indices $k$ et $n-k$ complètent toujours $n$. Le piège est la multiplication terme à terme $a_{n}b_{n}$, qui ne correspond pas au produit des deux sommes."
      },
      {
        type: "vf",
        question: "Si $\\sum a_{n}z^{n}$ a pour rayon de convergence $R$, alors la série converge absolument pour $|z|\\lt R$ et diverge grossièrement pour $|z|\\gt R$.",
        answer: true,
        explanation: "C'est la Proposition 4, conséquence du lemme d'Abel (Proposition 3). Le comportement aux points de la frontière $|z|=R$ n'est en revanche pas déterminé par le rayon : c'est le piège classique à retenir."
      },
      {
        type: "qcm",
        question: "Selon la Définition 2, le rayon de convergence $R$ de $\\sum a_{n}z^{n}$ est :",
        choices: [
          "$R=\\sup\\{r\\in\\mathbb{R}_{+}\\mid \\sum a_{n}r^{n}\\text{ diverge}\\}$",
          "$R=\\sup\\{r\\in\\mathbb{R}_{+}\\mid (a_{n}r^{n})_{n\\in\\mathbb{N}}\\text{ est bornée}\\}$",
          "$R=\\inf\\{r\\in\\mathbb{R}_{+}\\mid \\sum a_{n}r^{n}\\text{ converge absolument}\\}$",
          "$R=\\sup_{n\\in\\mathbb{N}}|a_{n}|$"
        ],
        answer: 1,
        explanation: "La Définition 2 porte sur la BORNÉE de la suite $(a_{n}r^{n})$, et non sur la convergence de la série $\\sum a_{n}r^{n}$ : le lemme d'Abel permet ensuite de conclure à la convergence absolue pour $|z|\\lt R$. Le piège est d'oublier que $R$ appartient à $\\overline{\\mathbb{R}}$ et peut valoir $0$ ou $+\\infty$."
      },
      {
        type: "qcm",
        question: "Quel est le rayon de convergence de la série entière $\\sum_{n=0}^{+\\infty}\\dfrac{z^{n}}{3^{n}}$ ?",
        choices: [
          "$\\dfrac{1}{3}$",
          "$3$",
          "$1$",
          "$+\\infty$"
        ],
        answer: 1,
        explanation: "On a $a_{n}=3^{-n}$, donc $\\lim_{n\\to+\\infty}\\left|\\dfrac{a_{n+1}}{a_{n}}\\right|=L=\\dfrac{1}{3}$. La Proposition 5 donne $R=\\dfrac{1}{L}=3$ (c'est la série géométrique de raison $z/3$, convergente pour $|z|\\lt 3$). Le piège est de confondre $L$ et son inverse."
      },
      {
        type: "qcm",
        question: "Les séries entières $\\sum a_{n}z^{n}$ et $\\sum b_{n}z^{n}$ ont pour rayons $R_{a}=2$ et $R_{b}=5$. Quel est le rayon de convergence $R$ de $\\sum(a_{n}+b_{n})z^{n}$ ?",
        choices: [
          "$R=5$",
          "$R=7$",
          "$R\\ge 5$",
          "$R=2$"
        ],
        answer: 3,
        explanation: "La Proposition 7 énonce que si $R_{a}\\ne R_{b}$, le rayon de la somme vaut $\\min(R_{a},R_{b})=2$. Les coefficients de la série de rayon le plus petit ne peuvent pas être compensés pour $|z|\\gt 2$, où la série de départ diverge grossièrement."
      },
      {
        type: "vf",
        question: "Si deux séries entières ont exactement le même rayon de convergence $R$, alors leur somme a nécessairement pour rayon $R$.",
        answer: false,
        explanation: "La Proposition 7 donne seulement $R_{\\text{somme}}\\ge R$ lorsque $R_{a}=R_{b}$ : une annulation des coefficients dominants peut augmenter le rayon. Le piège est de transformer cette inégalité en égalité, qui n'est pas garantie."
      },
      {
        type: "qcm",
        question: "Une série entière $\\sum a_{n}z^{n}$ de rayon de convergence $R\\gt 0$ converge normalement :",
        choices: [
          "sur tout le disque ouvert $|z|\\lt R$",
          "sur le cercle $|z|=R$",
          "uniquement sur le singleton $\\{0\\}$",
          "sur tout disque fermé de centre $0$ et de rayon $r\\lt R$"
        ],
        answer: 3,
        explanation: "Le Corollaire 2 (et le paragraphe 3.1 en variable réelle) assure la convergence normale sur tout disque fermé strictement inclus dans le disque ouvert de convergence, d'où la continuité de la somme sur ce disque ouvert. Le piège est d'étendre la convergence normale à la frontière ou au disque ouvert tout entier, ce qui n'est pas assuré."
      },
      {
        type: "qcm",
        question: "Soit $\\sum a_{n}x^{n}$ une série entière réelle de rayon $R\\gt 0$ et de somme $S$. Que dit le Théorème 1 (théorème d'Abel) ?",
        choices: [
          "si la série $\\sum a_{n}R^{n}$ converge, alors $S$ est définie et continue en $R$",
          "si la série $\\sum a_{n}R^{n}$ diverge, alors $S$ est continue en $R$",
          "$S$ est toujours continue en $R$",
          "si la série $\\sum a_{n}R^{n}$ converge, alors $R=+\\infty$"
        ],
        answer: 0,
        explanation: "Le Théorème 1 affirme que la convergence de $\\sum a_{n}R^{n}$ (ou de $\\sum a_{n}(-R)^{n}$) donne la continuité de $S$ en la borne correspondante. Le piège est d'imaginer une convergence normale sur un voisinage fermé de $R$ : le théorème d'Abel précisément comble ce défaut de convergence normale au bord."
      },
      {
        type: "vf",
        question: "Si $\\sum a_{n}x^{n}$ a pour rayon de convergence $R\\gt 0$ et pour somme $S$, alors $\\sum_{n\\ge 1}na_{n}x^{n-1}$ a le même rayon $R$ et $S'(x)=\\sum_{n=1}^{+\\infty}na_{n}x^{n-1}$ sur $]-R,R[$.",
        answer: true,
        explanation: "C'est la Proposition 12 : la dérivation terme à terme conserve le rayon de convergence et $S$ est de classe $\\mathcal{C}^{1}$ sur l'intervalle ouvert de convergence. La Proposition 13 étend le résultat aux dérivées d'ordre $k$ et à la classe $\\mathcal{C}^{\\infty}$."
      },
      {
        type: "qcm",
        question: "Soit $S$ la somme d'une série entière $\\sum a_{n}x^{n}$ de rayon $R\\gt 0$. Quelle est l'unique primitive de $S$ sur $]-R,R[$ s'annulant en $0$ ?",
        choices: [
          "$x\\mapsto\\sum_{n=0}^{+\\infty}(n+1)a_{n}x^{n+1}$",
          "$x\\mapsto\\sum_{n=0}^{+\\infty}\\dfrac{a_{n}}{n+1}x^{n}$",
          "$x\\mapsto\\sum_{n=0}^{+\\infty}\\dfrac{a_{n}}{n+1}x^{n+1}$, de même rayon $R$",
          "$x\\mapsto\\sum_{n=0}^{+\\infty}a_{n}x^{n+1}$, de même rayon $R$"
        ],
        answer: 2,
        explanation: "La Proposition 14 donne $T(x)=\\sum_{n=0}^{+\\infty}\\dfrac{a_{n}}{n+1}x^{n+1}$, de même rayon de convergence $R$, et $T(0)=0$. Le piège est d'oublier la division par $n+1$ issue de l'intégration de $x^{n}$."
      },
      {
        type: "qcm",
        question: "Soit $S(x)=\\sum_{n=0}^{+\\infty}a_{n}x^{n}$ une série entière de rayon $R\\gt 0$. Que vaut $a_{3}$ ?",
        choices: [
          "$S^{(3)}(0)$",
          "$\\dfrac{S^{(3)}(0)}{3}$",
          "$\\dfrac{S^{(3)}(0)}{3!}$",
          "$\\dfrac{S(0)}{3!}$"
        ],
        answer: 2,
        explanation: "La Proposition 16 donne $a_{k}=\\dfrac{S^{(k)}(0)}{k!}$ pour tout $k\\in\\mathbb{N}$, donc $a_{3}=\\dfrac{S^{(3)}(0)}{3!}$. Le piège est d'omettre le facteur $k!$ provenant de la dérivation terme à terme répétée."
      },
      {
        type: "qcm",
        question: "Pour tout $x\\in]-1,1[$, que vaut $\\sum_{n=1}^{+\\infty}\\dfrac{x^{n}}{n}$ ?",
        choices: [
          "$\\ln(1+x)$",
          "$-\\ln(1-x)$",
          "$\\ln(1-x)$",
          "$\\arctan(x)$"
        ],
        answer: 1,
        explanation: "C'est le développement usuel de $-\\ln(1-x)$ sur $]-1,1[$ : la dérivation terme à terme de la série géométrique donne $\\sum x^{n-1}=\\dfrac{1}{1-x}$, puis la primitivation nulle en $0$ donne $-\\ln(1-x)$. Le piège est le signe : $\\ln(1+x)=\\sum_{n\\ge 1}(-1)^{n-1}\\dfrac{x^{n}}{n}$ comporte des signes alternés."
      },
      {
        type: "vf",
        question: "Pour tout $\\alpha\\in\\mathbb{R}$, la série entière $\\sum n^{\\alpha}z^{n}$ a pour rayon de convergence $|\\alpha|+1$.",
        answer: false,
        explanation: "Le Corollaire 4 affirme que $\\sum n^{\\alpha}z^{n}$ a pour rayon $1$, quel que soit le réel $\\alpha$. Cela suit de la Proposition 10 (la multiplication des coefficients par $n^{\\alpha}$ ne change pas le rayon de la série géométrique de rayon $1$), et non d'une formule faisant intervenir $|\\alpha|$."
      },
      {
        type: "qcm",
        question: "Deux séries entières ont pour rayons de convergence $R_{a}=1$ et $R_{b}=2$. Que peut-on affirmer du rayon $R_{c}$ de leur produit de Cauchy ?",
        choices: [
          "$R_{c}=1$ exactement",
          "$R_{c}=2$",
          "$R_{c}\\ge 2$",
          "$R_{c}\\ge 1$"
        ],
        answer: 3,
        explanation: "La Proposition 8 donne seulement $R_{c}\\ge\\min(R_{a},R_{b})=1$. Le rayon peut être strictement supérieur à ce minimum si des annulations se produisent dans les coefficients du produit : le piège est de croire à une égalité, alors que le cours n'énonce qu'une minoration."
      },
      {
        type: "qcm",
        question: "Quel est le rayon de convergence de $\\sum_{n=1}^{+\\infty}n^{2}\\dfrac{z^{n}}{2^{n}}$ ?",
        choices: [
          "$2$",
          "$\\dfrac{1}{2}$",
          "$1$",
          "$+\\infty$"
        ],
        answer: 0,
        explanation: "Avec $a_{n}=\\dfrac{n^{2}}{2^{n}}$, le rapport $\\left|\\dfrac{a_{n+1}}{a_{n}}\\right|=\\dfrac{(n+1)^{2}}{n^{2}}\\cdot\\dfrac{1}{2}$ tend vers $L=\\dfrac{1}{2}$, donc $R=\\dfrac{1}{L}=2$ par la Proposition 5. La Proposition 10 confirme que le facteur $n^{2}$ laisse inchangé le rayon $2$ de $\\sum(z/2)^{n}$."
      },
      {
        type: "vf",
        question: "Si $f$ est développable en série entière sur $]-r,r[$ avec $r\\gt 0$, alors $f$ est de classe $\\mathcal{C}^{\\infty}$ sur $]-r,r[$ et son développement coïncide avec sa série de Taylor.",
        answer: true,
        explanation: "La Proposition 15 donne la régularité $\\mathcal{C}^{\\infty}$, et la Proposition 17 l'unicité du développement en série entière, égal à $\\sum\\dfrac{f^{(n)}(0)}{n!}x^{n}$ (Définition 5). En revanche, être $\\mathcal{C}^{\\infty}$ ne suffit pas à être développable : il faut encore que le reste intégral tende vers $0$ (Proposition 18)."
      },
      {
        type: "qcm",
        question: "En dérivant terme à terme la série géométrique $\\sum_{n=0}^{+\\infty}x^{n}=\\dfrac{1}{1-x}$ sur $]-1,1[$, que vaut $\\sum_{n=1}^{+\\infty}nx^{n-1}$ ?",
        choices: [
          "$\\dfrac{1}{(1-x)^{3}}$",
          "$\\dfrac{x}{(1-x)^{2}}$",
          "$\\dfrac{1}{(1-x)^{2}}$",
          "$-\\ln(1-x)$"
        ],
        answer: 2,
        explanation: "Par la Proposition 12, $\\sum_{n=1}^{+\\infty}nx^{n-1}=S'(x)$ avec $S(x)=\\dfrac{1}{1-x}$, donc $S'(x)=\\dfrac{1}{(1-x)^{2}}$. Le piège est de confondre la dérivée avec $\\sum nx^{n}=\\dfrac{x}{(1-x)^{2}}$, obtenue en multipliant ensuite par $x$."
      }
    ]
  },
  14: {
    title: "Espaces probabilisés",
    questions: [
      {
        type: "qcm",
        question: "Soit $\\Omega$ un ensemble non vide. Laquelle de ces propriétés fait partie de la définition d'une tribu $\\tau$ sur $\\Omega$ ?",
        choices: [
          "$\\Omega\\in\\tau$, $\\tau$ est stable par complémentaire, et stable par union finie seulement",
          "$\\emptyset\\notin\\tau$, mais $\\tau$ est stable par union dénombrable",
          "$\\tau$ doit contenir toutes les parties de $\\Omega$",
          "$\\Omega\\in\\tau$, $\\tau$ est stable par passage au complémentaire, et stable par union dénombrable"
        ],
        answer: 3,
        explanation: "Définition du cours : une tribu $\\tau$ sur $\\Omega$ vérifie (i) $\\Omega\\in\\tau$, (ii) stabilité par complémentaire, (iii) stabilité par union dénombrable. On en déduit ensuite $\\emptyset\\in\\tau$ et la stabilité par intersections dénombrables, mais ce ne sont pas les axiomes de départ. $\\mathcal{P}(\\Omega)$ est une tribu possible, pas une obligation."
      },
      {
        type: "vf",
        question: "Dans un espace probabilisable $(\\Omega,\\tau)$, une intersection dénombrable d'événements est un événement seulement si la famille est décroissante.",
        answer: false,
        explanation: "Faux. La stabilité par intersection dénombrable vaut pour toute famille dénombrable d'événements, sans hypothèse de monotonie. Elle découle des axiomes de tribu via $\\bigcap_n A_n=\\overline{\\bigcup_n \\overline{A_n}}$. L'hypothèse de décroissance n'intervient que pour le théorème de continuité décroissante des probabilités."
      },
      {
        type: "qcm",
        question: "Qu'appelle-t-on système complet d'événements dans un espace probabilisable $(\\Omega,\\tau)$ ?",
        choices: [
          "Une famille au plus dénombrable d'événements deux à deux disjoints dont l'union est $\\Omega$",
          "Une famille finie d'événements dont l'union est $\\Omega$, sans condition de disjonction",
          "Une famille d'événements indépendants dont l'union est $\\Omega$",
          "Une famille dénombrable d'événements de probabilité non nulle"
        ],
        answer: 0,
        explanation: "Définition du cours : un système complet d'événements est une famille $(A_i)_{i\\in I}$ au plus dénombrable, deux à deux disjoints (incompatibles), qui forme une partition de $\\Omega$. L'indépendance n'a rien à voir avec cette notion ; sans disjonction, on parle plutôt de recouvrement."
      },
      {
        type: "qcm",
        question: "Soit $(\\Omega,\\tau,P)$ un espace probabilisé. Laquelle des propriétés suivantes est correcte ?",
        choices: [
          "Pour toute suite $(A_n)$ d'événements, $P(\\bigcup_{n=0}^{+\\infty} A_n)=\\sum_{n=0}^{+\\infty} P(A_n)$ sans hypothèse",
          "$P$ est à valeurs dans $\\mathbb{R}_+$ mais peut dépasser $1$",
          "L'additivité ne vaut que pour des familles finies, jamais dénombrables",
          "Pour toute suite $(A_n)$ d'événements deux à deux incompatibles, $P(\\bigcup_{n=0}^{+\\infty} A_n)=\\sum_{n=0}^{+\\infty} P(A_n)$"
        ],
        answer: 3,
        explanation: "C'est l'axiome de $\\sigma$-additivité (définition d'une probabilité) : pour des événements deux à deux incompatibles, la probabilité de l'union dénombrable est la somme de la série des probabilités. Sans incompatibilité on a seulement l'inégalité de Boole (sous-additivité). On a aussi $P(\\Omega)=1$."
      },
      {
        type: "qcm",
        question: "Soit $A$ un événement dans $(\\Omega,\\tau,P)$. Quelle formule est toujours vraie ?",
        choices: [
          "$P(\\overline{A})=P(\\Omega)-P(A)$ seulement si $A\\neq \\emptyset$",
          "$P(\\overline{A})=1-P(A)$",
          "$P(A)=0 \\Leftrightarrow A=\\emptyset$",
          "$P(A)=1 \\Leftrightarrow A=\\Omega$"
        ],
        answer: 1,
        explanation: "Proposition du cours : comme $A$ et $\\overline{A}$ forment une partition de $\\Omega$, $P(A)+P(\\overline{A})=P(\\Omega)=1$. Attention : $P(A)=0$ signifie que $A$ est négligeable, pas forcément vide ; $P(A)=1$ signifie presque sûr, pas forcément égal à $\\Omega$ (sauf cas très particuliers)."
      },
      {
        type: "vf",
        question: "Si $(A_n)_{n\\in\\mathbb{N}}$ est une suite croissante d'événements (pour l'inclusion), alors $P(\\bigcup_{n=0}^{+\\infty}A_n)=\\lim_{n\\to+\\infty} P(A_n)$.",
        answer: true,
        explanation: "Vrai. C'est la continuité croissante (proposition du cours). Elle se démontre en écrivant l'union comme union disjointe des différences $B_0=A_0$, $B_{n}=A_n\\setminus A_{n-1}$, puis en utilisant la $\\sigma$-additivité. Il existe aussi la continuité décroissante pour une suite décroissante : $P(\\bigcap A_n)=\\lim P(A_n)$."
      },
      {
        type: "qcm",
        question: "Soit $(A_n)_{n\\in\\mathbb{N}}$ une suite quelconque d'événements. L'inégalité de Boole (sous-additivité) affirme que :",
        choices: [
          "$P\\!\\left(\\bigcup_{n\\in\\mathbb{N}}A_n\\right) = \\sum_{n\\in\\mathbb{N}} P(A_n)$",
          "$P\\!\\left(\\bigcap_{n\\in\\mathbb{N}}A_n\\right) \\le \\sum_{n\\in\\mathbb{N}} P(A_n)$",
          "$P\\!\\left(\\bigcup_{n\\in\\mathbb{N}}A_n\\right) \\le \\sum_{n\\in\\mathbb{N}} P(A_n)$",
          "$P\\!\\left(\\bigcup_{n\\in\\mathbb{N}}A_n\\right) \\ge \\sum_{n\\in\\mathbb{N}} P(A_n)$"
        ],
        answer: 2,
        explanation: "C'est l'inégalité de Boole (proposition du cours), version finie ou dénombrable. Elle ne devient une égalité que dans le cas où les événements sont deux à deux incompatibles (et alors c'est la $\\sigma$-additivité). L'inégalité porte sur une union, pas une intersection."
      },
      {
        type: "qcm",
        question: "Soit $A$ un événement de probabilité $P(A)>0$. Comment est définie la probabilité conditionnelle $P_A(B)$ ?",
        choices: [
          "$P_A(B)=\\dfrac{P(A\\cup B)}{P(A)}$",
          "$P_A(B)=\\dfrac{P(A\\cap B)}{P(A)}$",
          "$P_A(B)=P(A\\cap B)\\,P(A)$",
          "$P_A(B)=\\dfrac{P(A)}{P(A\\cap B)}$"
        ],
        answer: 1,
        explanation: "Théorème du cours : pour $A$ non négligeable, $P_A : B \\mapsto P(A\\cap B)/P(A)$ est une probabilité sur $(\\Omega,\\tau)$, appelée probabilité conditionnelle sachant $A$. Le numérateur est la probabilité de l'intersection (les deux réalisés), pas de l'union."
      },
      {
        type: "qcm",
        question: "Soient $A_1,\\ldots,A_n$ des événements avec $P(A_1\\cap\\cdots\\cap A_{n-1})\\neq 0$. La formule des probabilités composées donne :",
        choices: [
          "$P(A_1\\cap\\cdots\\cap A_n)=P(A_1)P_{A_1}(A_2)P_{A_1\\cap A_2}(A_3)\\cdots P_{A_1\\cap\\cdots\\cap A_{n-1}}(A_n)$",
          "$P(A_1\\cap\\cdots\\cap A_n)=P(A_1)P(A_2)\\cdots P(A_n)$",
          "$P(A_1\\cap\\cdots\\cap A_n)=P_{A_1}(A_2\\cap\\cdots\\cap A_n)$",
          "$P(A_1\\cap\\cdots\\cap A_n)=P(A_1)+P_{A_1}(A_2)+\\cdots+P_{A_1\\cap\\cdots\\cap A_{n-1}}(A_n)$"
        ],
        answer: 0,
        explanation: "C'est la formule des probabilités composées (proposition du cours) : on conditionne successivement par les événements déjà réalisés. Le produit des probabilités seules n'est valide que pour des événements indépendants. C'est l'outil naturel pour les tirages successifs sans remise."
      },
      {
        type: "vf",
        question: "Soit $(A_i)_{i\\in I}$ un système complet d'événements non négligeables. Pour tout événement $B$, la formule des probabilités totales s'écrit $P(B)=\\sum_{i\\in I} P(A_i)P_{A_i}(B)$.",
        answer: true,
        explanation: "Vrai. C'est la formule des probabilités totales du cours (valable aussi pour un système quasi complet). Elle vient de la partition $B=\\bigsqcup_{i\\in I}(B\\cap A_i)$ et de $P(B\\cap A_i)=P(A_i)P_{A_i}(B)$. C'est la formule de base pour calculer une probabilité en conditionnant selon des cas."
      },
      {
        type: "qcm",
        question: "Soient $A$ et $B$ deux événements non négligeables. La formule de Bayes donne :",
        choices: [
          "$P_B(A)=\\dfrac{P(B)\\,P_A(B)}{P(A)}$",
          "$P_B(A)=P_A(B)$",
          "$P_B(A)=\\dfrac{P(A)\\,P_A(B)}{P(B)}$",
          "$P_B(A)=\\dfrac{P(A\\cap B)}{P(A)}$"
        ],
        answer: 2,
        explanation: "Formule de Bayes (cours) : $P_B(A)=P(A\\cap B)/P(B)=P(A)P_A(B)/P(B)$. Elle permet de « retourner » le conditionnement. La version avec un système complet $(A_i)$ remplace $P(B)$ par $\\sum_i P(A_i)P_{A_i}(B)$ au dénominateur. Attention à ne pas confondre $P_A(B)$ et $P_B(A)$."
      },
      {
        type: "qcm",
        question: "Deux événements $A$ et $B$ sont indépendants si et seulement si :",
        choices: [
          "$P(A\\cap B)=0$",
          "$P(A\\cap B)=P(A)P(B)$",
          "$P(A\\cup B)=P(A)+P(B)$",
          "$P_A(B)=P(A)$"
        ],
        answer: 1,
        explanation: "Définition du cours : $A$ et $B$ sont indépendants lorsque $P(A\\cap B)=P(A)P(B)$. L'incompatibilité $A\\cap B=\\emptyset$ est une notion différente (et en général incompatible avec l'indépendance si les probabilités sont non nulles). Lorsque $P(A)>0$, cela équivaut aussi à $P_A(B)=P(B)$."
      },
      {
        type: "qcm",
        question: "Soit $(A_i)_{i\\in I}$ une famille d'événements. Que signifie « les $A_i$ sont (mutuellement) indépendants » ?",
        choices: [
          "Pour tous $i\\neq j$, $P(A_i\\cap A_j)=P(A_i)P(A_j)$ (indépendance deux à deux) suffit",
          "$P\\!\\left(\\bigcap_{i\\in I}A_i\\right)=\\prod_{i\\in I}P(A_i)$ seulement",
          "Pour toute partie finie $J\\subset I$, $P\\!\\left(\\bigcap_{i\\in J}A_i\\right)=\\prod_{i\\in J}P(A_i)$",
          "Les événements sont deux à deux incompatibles"
        ],
        answer: 2,
        explanation: "Définition du cours : l'indépendance mutuelle exige la formule du produit pour TOUTE sous-famille finie, pas seulement pour les paires. L'indépendance deux à deux est plus faible et n'implique pas l'indépendance mutuelle (contre-exemple classique du cours)."
      },
      {
        type: "vf",
        question: "Si $A$ et $B$ sont deux événements indépendants, alors $A$ et $B$ sont incompatibles.",
        answer: false,
        explanation: "Faux. Indépendance et incompatibilité sont deux notions différentes. $A$ et $B$ sont indépendants si $P(A\\cap B)=P(A)P(B)$, tandis qu'ils sont incompatibles si $A\\cap B=\\emptyset$ (donc $P(A\\cap B)=0$). Deux événements incompatibles de probabilités non nulles ne sont justement pas indépendants."
      },
      {
        type: "qcm",
        question: "Dans un univers $\\Omega$ au plus dénombrable muni de $\\tau=\\mathcal{P}(\\Omega)$, comment définit-on une probabilité $P$ ?",
        choices: [
          "On choisit $P(A)=\\mathrm{Card}(A)/\\mathrm{Card}(\\Omega)$, même si $\\Omega$ est infini dénombrable",
          "Il suffit que $P(\\{\\omega\\})\\ge 0$ pour tout $\\omega$, sans condition de somme",
          "Toute application de $\\mathcal{P}(\\Omega)$ dans $[0,1]$ est une probabilité",
          "On se donne une distribution discrète $(p_\\omega)_{\\omega\\in\\Omega}$ (poids positifs sommables de somme $1$) et $P(A)=\\sum_{\\omega\\in A}p_\\omega$"
        ],
        answer: 3,
        explanation: "Théorème de caractérisation du cours : sur $(\\Omega,\\mathcal{P}(\\Omega))$ avec $\\Omega$ au plus dénombrable, les probabilités correspondent exactement aux distributions discrètes $p_\\omega=P(\\{\\omega\\})$, $p_\\omega\\ge 0$, $\\sum_{\\omega\\in\\Omega}p_\\omega=1$. La formule $P(A)=\\sum_{\\omega\\in A}p_\\omega$ est la propriété de sommation."
      },
      {
        type: "qcm",
        question: "On considère un système complet $(A_i)_{i\\in I}$ d'événements non négligeables et un événement $B$ non négligeable. La formule de Bayes permet d'écrire $P_B(A_j)$ comme :",
        choices: [
          "$P_B(A_j)=\\dfrac{P(A_j)P_{A_j}(B)}{\\sum_{i\\in I} P(A_i)P_{A_i}(B)}$",
          "$P_B(A_j)=\\dfrac{P(A_j)P_{A_j}(B)}{P(A_j)}$",
          "$P_B(A_j)=\\sum_{i\\in I} P(A_i)P_{A_i}(B)$",
          "$P_B(A_j)=\\dfrac{P(B)P_B(A_j)}{\\sum_{i\\in I}P(A_i)}$"
        ],
        answer: 0,
        explanation: "C'est la formule de Bayes combinée à la formule des probabilités totales (cours) : le numérateur vient de $P(A_j\\cap B)=P(A_j)P_{A_j}(B)$, le dénominateur est $P(B)=\\sum_i P(A_i)P_{A_i}(B)$. C'est typiquement la formule utilisée pour les « causes » (problème de test, urnes, etc.)."
      },
      {
        type: "vf",
        question: "Une réunion au plus dénombrable d'événements négligeables est négligeable.",
        answer: true,
        explanation: "Vrai. Proposition du cours : si $P(A_n)=0$ pour tout $n$, alors par sous-additivité (inégalité de Boole) $0\\le P(\\bigcup_n A_n)\\le \\sum_n P(A_n)=0$. C'est utile pour montrer qu'un événement est presque sûr en passant au complémentaire."
      },
      {
        type: "qcm",
        question: "Soit $(\\Omega,\\tau,P)$ un espace probabilisé et $(A_n)$ une suite décroissante d'événements. Que vaut $P(\\bigcap_{n=0}^{+\\infty}A_n)$ ?",
        choices: [
          "$\\displaystyle P\\!\\left(\\bigcap_{n=0}^{+\\infty}A_n\\right)=\\lim_{n\\to+\\infty}P(A_n)$",
          "$\\displaystyle P\\!\\left(\\bigcap_{n=0}^{+\\infty}A_n\\right)=\\prod_{n=0}^{+\\infty}P(A_n)$",
          "$\\displaystyle P\\!\\left(\\bigcap_{n=0}^{+\\infty}A_n\\right)=0$ dès que les $A_n$ sont strictement décroissants",
          "La limite existe mais n'est pas égale à la probabilité de l'intersection en général"
        ],
        answer: 0,
        explanation: "C'est la continuité décroissante (proposition du cours), duale de la continuité croissante. Elle s'obtient en passant aux complémentaires : $(\\overline{A_n})$ est croissante et $\\overline{\\bigcap A_n}=\\bigcup \\overline{A_n}$. La formule avec un produit est fausse en général (elle rappellerait l'indépendance, hypothèse absente ici)."
      }
    ]
  },
  15: {
    title: "Variables aléatoires discrètes",
    questions: [
      {
        type: "qcm",
        question: "Qu'est-ce qu'une variable aléatoire discrète $X$ sur $(\\Omega,\\tau)$, à valeurs dans $E$ ?",
        choices: [
          "Toute application de $\\Omega$ dans $\\mathbb{R}$",
          "Une application $X:\\Omega\\to E$ telle que $X(\\Omega)$ est au plus dénombrable et $\\{\\omega\\in\\Omega \\mid X(\\omega)=x\\}\\in\\tau$ pour tout $x\\in X(\\Omega)$",
          "Une application $X:\\Omega\\to E$ continue pour une norme sur $\\Omega$",
          "Une application telle que $X(\\Omega)$ est fini et $P(X=x)=1/n$"
        ],
        answer: 1,
        explanation: "Définition du cours : $X$ est une variable aléatoire discrète si son image $X(\\Omega)$ est au plus dénombrable et si chaque événement élémentaire $[X=x]=X^{-1}(\\{x\\})$ appartient à la tribu $\\tau$. Cela garantit que des événements comme $[X\\in A]$ sont bien mesurables."
      },
      {
        type: "vf",
        question: "Pour une variable aléatoire discrète $X$, les événements $([X=x])_{x\\in X(\\Omega)}$ forment un système complet d'événements seulement si $X$ est à valeurs dans $\\mathbb{N}$.",
        answer: false,
        explanation: "Faux. L'hypothèse $X(\\Omega)$ au plus dénombrable suffit (c'est dans la définition d'une variable aléatoire discrète), que $X$ soit à valeurs dans $\\mathbb{N}$, $\\mathbb{Z}$ ou un autre ensemble au plus dénombrable. Dans tous les cas, les $[X=x]$ sont deux à deux disjoints et couvrent $\\Omega$."
      },
      {
        type: "qcm",
        question: "Soit $X$ une variable aléatoire discrète sur $(\\Omega,\\tau,P)$. Comment est définie la loi $P_X$ de $X$ ?",
        choices: [
          "$P_X(A)=P(X\\in A)=P(X^{-1}(A))$ pour $A\\subset X(\\Omega)$, et $P_X$ est une probabilité sur $(X(\\Omega),\\mathcal{P}(X(\\Omega)))$",
          "$P_X(x)=X(\\omega)$ pour un $\\omega$ fixé",
          "$P_X(A)=\\mathrm{Card}(A)/\\mathrm{Card}(X(\\Omega))$ dans tous les cas",
          "$P_X$ est définie seulement si $X$ est à valeurs réelles positives"
        ],
        answer: 0,
        explanation: "Définition du cours : la loi de $X$ est la probabilité image $P_X(A)=P([X\\in A])$. Elle est caractérisée par la distribution $(P(X=x))_{x\\in X(\\Omega)}$, famille de réels positifs sommable de somme $1$. Les valeurs $P(X=x)$ suffisent à retrouver toute la loi."
      },
      {
        type: "qcm",
        question: "Soit $X$ une variable aléatoire discrète et $f$ une fonction définie sur $X(\\Omega)$. La loi de $Y=f(X)$ est donnée par :",
        choices: [
          "$P(Y=y)=\\sum_{x\\in X(\\Omega),\\, f(x)=y} P(X=x)$ pour tout $y\\in Y(\\Omega)$",
          "$P(Y=y)=P(X=f(y))$",
          "$P(Y=y)=f(P(X=y))$",
          "$P(Y=y)=P(X=y)$ pour toute fonction $f$ injective ou non"
        ],
        answer: 0,
        explanation: "Proposition du cours : $[Y=y]$ est la réunion disjointe des $[X=x]$ pour les antécédents $x$ de $y$ par $f$, donc $P(Y=y)=\\sum_{f(x)=y}P(X=x)$. Si $f$ est injective, cela se simplifie en $P(f(X)=f(x))=P(X=x)$, mais ce n'est pas vrai en général."
      },
      {
        type: "vf",
        question: "Une variable aléatoire $X$ suit une loi géométrique $\\mathcal{G}(p)$ (avec $p\\in]0,1[$) si $X(\\Omega)=\\mathbb{N}^*$ et $P(X=n)=p(1-p)^{n-1}$ pour tout $n\\ge 1$.",
        answer: true,
        explanation: "Vrai. C'est la définition du cours (rang du premier succès dans une suite d'épreuves de Bernoulli indépendantes de paramètre $p$). On vérifie que c'est bien une distribution de probabilité : $\\sum_{n=1}^{+\\infty}p(1-p)^{n-1}=p\\sum_{k=0}^{+\\infty}(1-p)^k=1$."
      },
      {
        type: "qcm",
        question: "Si $X\\sim\\mathcal{P}(\\lambda)$ (loi de Poisson de paramètre $\\lambda>0$), alors pour $n\\in\\mathbb{N}$ :",
        choices: [
          "$P(X=n)=\\lambda^n e^{-\\lambda}$",
          "$P(X=n)=\\dfrac{\\lambda^n}{n!}$",
          "$P(X=n)=e^{-\\lambda}\\dfrac{\\lambda^{n-1}}{(n-1)!}$ pour $n\\ge 1$",
          "$P(X=n)=e^{-\\lambda}\\dfrac{\\lambda^n}{n!}$"
        ],
        answer: 3,
        explanation: "Définition du cours : la loi de Poisson de paramètre $\\lambda$ est portée par $\\mathbb{N}$ avec $P(X=n)=e^{-\\lambda}\\lambda^n/n!$. Le facteur $e^{-\\lambda}$ assure la normalisation car $\\sum_{n=0}^{+\\infty}\\lambda^n/n!=e^{\\lambda}$."
      },
      {
        type: "qcm",
        question: "Pour un couple $(X,Y)$ de variables aléatoires discrètes, comment obtient-on une loi marginale à partir de la loi conjointe ?",
        choices: [
          "$P(X=x)=\\prod_{y\\in Y(\\Omega)} P([X=x]\\cap [Y=y])$",
          "$P(X=x)=\\sum_{y\\in Y(\\Omega)} P([X=x]\\cap [Y=y])$",
          "$P(X=x)=P([X=x]\\cap [Y=y])$ pour un $y$ quelconque",
          "Les lois marginales ne se déduisent pas de la loi conjointe"
        ],
        answer: 1,
        explanation: "Proposition du cours : $[X=x]$ est la réunion disjointe des $[X=x]\\cap[Y=y]$ sur $y\\in Y(\\Omega)$, d'où la formule par $\\sigma$-additivité. C'est la « sommation sur l'autre variable ». La réciproque est fausse : les marginales ne suffisent pas à déterminer la loi conjointe, sauf indépendance."
      },
      {
        type: "qcm",
        question: "Deux variables aléatoires discrètes $X$ et $Y$ sont indépendantes lorsque :",
        choices: [
          "Pour tout $(x,y)$, $P([X=x]\\cap[Y=y])=0$",
          "$E(XY)=0$",
          "Pour tout $(x,y)\\in X(\\Omega)\\times Y(\\Omega)$, $P([X=x]\\cap[Y=y])=P(X=x)P(Y=y)$",
          "$P(X=x)=P(Y=x)$ pour tout $x$"
        ],
        answer: 2,
        explanation: "Définition du cours : l'indépendance signifie que la loi conjointe est le produit des lois marginales sur tous les couples $(x,y)$. Elle équivaut aussi à $P([X\\in A]\\cap[Y\\in B])=P(X\\in A)P(Y\\in B)$ pour toutes parties $A,B$. Ne pas confondre avec incompatibilité ou avec identité des lois."
      },
      {
        type: "vf",
        question: "Si $X$ et $Y$ sont indépendantes, alors pour toutes fonctions $f,g$ convenables, $f(X)$ et $g(Y)$ sont indépendantes.",
        answer: true,
        explanation: "Vrai. Proposition du cours : l'indépendance se transmet par fonctions mesurables de variables disjointes. Cela se démontre en écrivant $P(f(X)=u, g(Y)=v)$ comme somme sur les antécédents et en factorisant grâce à l'indépendance de $X$ et $Y$. C'est un cas particulier du lemme des coalitions."
      },
      {
        type: "qcm",
        question: "Pour une variable aléatoire $X$ à valeurs dans $\\mathbb{N}$, l'espérance vaut (quand elle existe) :",
        choices: [
          "$E(X)=\\sum_{k=0}^{+\\infty} P(X=k)$",
          "$E(X)=\\sum_{k=0}^{+\\infty} P(X\\ge k)$ sans la convention correcte",
          "$E(X)=\\sum_{k=1}^{+\\infty} P(X\\ge k)$",
          "$E(X)=P(X\\ge 1)$ uniquement"
        ],
        answer: 2,
        explanation: "Proposition du cours : pour $X$ à valeurs dans $\\mathbb{N}\\cup\\{+\\infty\\}$, $E(X)=\\sum_{k\\ge 1}P(X\\ge k)$. (On peut aussi écrire $\\sum_{k\\ge 0}P(X>k)$.) La formule $\\sum P(X=k)$ vaut $1$, pas $E(X)$. La formule avec $P(X\\ge k)$ est très utile pour la loi géométrique."
      },
      {
        type: "qcm",
        question: "Quelle est l'espérance d'une variable $X$ suivant la loi géométrique $\\mathcal{G}(p)$, $p\\in]0,1[$ ?",
        choices: [
          "$E(X)=p$",
          "$E(X)=\\dfrac{1-p}{p^2}$",
          "$E(X)=\\dfrac{1}{1-p}$",
          "$E(X)=\\dfrac{1}{p}$"
        ],
        answer: 3,
        explanation: "Proposition du cours : si $X\\sim\\mathcal{G}(p)$ alors $E(X)=1/p$. La variance vaut $\\frac{1-p}{p^2}$. Intuition : le premier succès arrive en moyenne au bout de $1/p$ essais. Ne pas confondre espérance et variance, ni avec le paramètre $p$."
      },
      {
        type: "qcm",
        question: "Le théorème de transfert affirme que (sous condition de sommabilité) :",
        choices: [
          "$E(f(X))=\\sum_{x\\in X(\\Omega)} f(x)\\,P(X=x)$",
          "$E(f(X))=f(E(X))$ pour toute fonction $f$",
          "$E(f(X))=\\sum_{x\\in X(\\Omega)} x\\,P(f(X)=x)$ sans changer la variable",
          "$E(f(X))$ existe toujours dès que $E(X)$ existe"
        ],
        answer: 0,
        explanation: "Théorème du cours : $f(X)$ est d'espérance finie ssi $(f(x)P(X=x))$ est sommable, et alors $E(f(X))=\\sum_x f(x)P(X=x)$. La formule $f(E(X))=E(f(X))$ est fausse en général (ce n'est pas la linéarité ; par exemple $E(X^2)\\neq E(X)^2$)."
      },
      {
        type: "vf",
        question: "Si $X$ et $Y$ sont deux variables aléatoires discrètes d'espérances finies, alors $E(XY)=E(X)E(Y)$.",
        answer: false,
        explanation: "Faux en général. La formule $E(XY)=E(X)E(Y)$ est vraie lorsque $X$ et $Y$ sont indépendantes (corollaire du cours), mais pas sans cette hypothèse. Contre-exemple : prendre $X$ centrée non constante et $Y=X$, alors $E(XY)=E(X^2)=V(X)>0$ alors que $E(X)E(Y)=0$."
      },
      {
        type: "qcm",
        question: "Quelle est la formule de Koenig-Huygens pour $X\\in\\mathcal{L}^2$ ?",
        choices: [
          "$V(X)=E(X^2)+E(X)^2$",
          "$V(X)=E\\!\\left((X-E(X^2))^2\\right)$",
          "$V(X)=E(X)^2-E(X^2)$",
          "$V(X)=E(X^2)-E(X)^2$"
        ],
        answer: 3,
        explanation: "Proposition du cours : en développant $V(X)=E((X-E(X))^2)$ on obtient $V(X)=E(X^2)-E(X)^2$. C'est la formule pratique de calcul de la variance. Comme $V(X)\\ge 0$, elle implique aussi $E(X)^2\\le E(X^2)$."
      },
      {
        type: "qcm",
        question: "L'inégalité de Bienaymé-Tchebychev pour $X\\in\\mathcal{L}^2$ et $\\varepsilon>0$ s'écrit :",
        choices: [
          "$P(|X-E(X)|\\ge \\varepsilon) \\ge \\dfrac{V(X)}{\\varepsilon^2}$",
          "$P(|X-E(X)|\\ge \\varepsilon) \\le \\dfrac{V(X)}{\\varepsilon^2}$",
          "$P(|X-E(X)|\\le \\varepsilon) \\le \\dfrac{V(X)}{\\varepsilon^2}$",
          "$P(X\\ge \\varepsilon) \\le \\dfrac{E(X)}{\\varepsilon}$ sans hypothèse de variance"
        ],
        answer: 1,
        explanation: "C'est l'inégalité de Bienaymé-Tchebychev (cours) : elle majore la probabilité d'un écart à la moyenne par la variance. Elle se déduit de Markov appliquée à $(X-E(X))^2$. L'inégalité de Markov, elle, s'applique à une variable positive d'espérance finie : $P(X\\ge a)\\le E(X)/a$."
      },
      {
        type: "vf",
        question: "Pour $X\\in\\mathcal{L}^2$, on a $V(X)=0$ si et seulement si $X$ est presque sûrement constante.",
        answer: true,
        explanation: "Vrai. Proposition du cours : $V(X)=E((X-E(X))^2)=0$ et la variable $(X-E(X))^2$ est positive ; donc sa moyenne est nulle ssi elle est presque sûrement nulle, i.e. $X=E(X)$ presque sûrement. C'est l'analogue probabiliste du cas d'égalité dans Cauchy-Schwarz."
      },
      {
        type: "qcm",
        question: "Si $X$ suit une loi de Poisson $\\mathcal{P}(\\lambda)$, alors :",
        choices: [
          "$E(X)=\\lambda$ et $V(X)=\\lambda$",
          "$E(X)=\\lambda$ et $V(X)=\\lambda^2$",
          "$E(X)=1/\\lambda$ et $V(X)=1/\\lambda^2$",
          "$E(X)=\\lambda$ et $V(X)=\\lambda(1-\\lambda)$"
        ],
        answer: 0,
        explanation: "Proposition du cours : pour $X\\sim\\mathcal{P}(\\lambda)$, espérance et variance valent toutes les deux $\\lambda$. On l'obtient via le théorème de transfert (calcul de $E(X)$ et $E(X(X-1))$ puis Koenig-Huygens). Ne pas confondre avec la géométrique ($E=1/p$) ni la binomiale ($E=np$, $V=np(1-p)$)."
      },
      {
        type: "qcm",
        question: "Soient $X_1,\\ldots,X_n$ des variables aléatoires discrètes indépendantes. Le lemme des coalitions permet notamment d'affirmer que :",
        choices: [
          "Toute fonction de $(X_1,\\ldots,X_n)$ est indépendante de $X_1$",
          "$X_1+\\cdots+X_n$ est indépendante de $X_1$",
          "Pour $m\\in\\llbracket 1,n-1\\rrbracket$, $f(X_1,\\ldots,X_m)$ et $g(X_{m+1},\\ldots,X_n)$ sont indépendantes",
          "Les $X_i$ ont nécessairement la même loi"
        ],
        answer: 2,
        explanation: "Lemme des coalitions (cours) : des fonctions de paquets disjoints de variables indépendantes sont indépendantes. C'est très utile pour les sommes partielles. L'indépendance n'impose pas la même loi (cela s'appelle i.i.d. seulement si on ajoute l'identique distribution)."
      }
    ]
  },
  16: {
    title: "Équations différentielles linéaires",
    questions: [
      {
        type: "qcm",
        question: "Dans le cadre du chapitre, quelle est la forme d'une équation différentielle linéaire d'ordre 1 sous forme résolue $(E)$ ?",
        choices: [
          "$x'(t)=a(t)(x(t))+b(t)$, avec $a$ continue de $I$ dans $\\mathcal{L}(E)$ et $b$ continue de $I$ dans $E$",
          "$x'(t)=a(t)\\big(x(t)\\big)^{2}+b(t)$, avec $a$ et $b$ continues sur $I$",
          "$x'(t)=a(t)(x(t))+b(t)$, avec $a$ continue de $I$ dans $E$ et $b$ continue de $I$ dans $\\mathcal{L}(E)$",
          "$x'(t)=a(t)(x(t))+b(t)$, avec $a$ et $b$ quelconques de $I$ dans $\\mathcal{L}(E)$"
        ],
        answer: 0,
        explanation: "La définition 1 impose $x'(t)=a(t)(x(t))+b(t)$ avec $a\\in\\mathcal{C}(I,\\mathcal{L}(E))$ et $b\\in\\mathcal{C}(I,E)$, l'inconnue $x$ étant à valeurs dans $E$. Le piège est de confondre les espaces d'arrivée de $a$ (endomorphismes) et de $b$ (vecteurs), ou d'oublier la continuité qui conditionne le théorème de Cauchy."
      },
      {
        type: "qcm",
        question: "Soit $(E) : x'(t)=a(t)(x(t))+b(t)$ et $f_{p}$ une de ses solutions particulières. Quelle est la structure de l'ensemble $\\mathcal{S}$ des solutions de $(E)$ ?",
        choices: [
          "$\\mathcal{S}$ est un sous-espace vectoriel de $\\mathcal{C}^{1}(I,E)$ contenant $f_{p}$",
          "$\\mathcal{S}=\\{f_{p}\\}$, car le théorème de Cauchy impose l'unicité de la solution sur $I$",
          "$\\mathcal{S}_{0}=\\{f_{p}\\}+\\mathcal{S}$, donc $\\mathcal{S}_{0}$ est un sous-espace affine",
          "$\\mathcal{S}=\\{f_{p}\\}+\\mathcal{S}_{0}$, sous-espace affine de $\\mathcal{C}^{1}(I,E)$ de direction $\\mathcal{S}_{0}$"
        ],
        answer: 3,
        explanation: "D'après la proposition 1, $\\mathcal{S}_{0}$ est un sous-espace vectoriel et $\\mathcal{S}=\\{f_{p}\\}+\\mathcal{S}_{0}$ est un sous-espace affine dès que $f_{p}$ résout $(E)$. Le piège est de croire que le théorème de Cauchy donne une solution unique : il faut fixer une condition initiale $x(t_{0})=x_{0}$ pour obtenir l'unicité."
      },
      {
        type: "vf",
        question: "Si $b=b_{1}+b_{2}$ et si $f_{1}$, $f_{2}$ sont respectivement solutions de $x'(t)=a(t)(x(t))+b_{1}(t)$ et de $x'(t)=a(t)(x(t))+b_{2}(t)$, alors $f_{1}+f_{2}$ est solution de $(E) : x'(t)=a(t)(x(t))+b(t)$.",
        answer: true,
        explanation: "C'est le principe de superposition des solutions (proposition 2) : la linéarité de $x\\mapsto a(t)(x)$ donne $(f_{1}+f_{2})'=a(t)(f_{1}+f_{2})+b_{1}+b_{2}$. Le piège est d'oublier que l'on additionne les seconds membres : la somme de deux solutions de $(E)$ résout en général $x'=a(t)x+2b$ et non $(E)$."
      },
      {
        type: "qcm",
        question: "On suppose $a$ et $b$ continues sur $I$, et on fixe $t_{0}\\in I$, $x_{0}\\in E$. Que dit le théorème de Cauchy linéaire (théorème 1) du problème $x'(t)=a(t)(x(t))+b(t)$, $x(t_{0})=x_{0}$ ?",
        choices: [
          "Il admet une unique solution définie sur tout l'intervalle $I$",
          "Il admet une solution sur $I$, mais l'unicité peut échouer lorsque $a$ n'est pas constante",
          "Il admet une unique solution uniquement sur un voisinage de $t_{0}$, comme dans le cas non linéaire",
          "Il admet une solution si et seulement si le second membre $b$ est nul sur $I$"
        ],
        answer: 0,
        explanation: "Le théorème 1 affirme l'existence et l'unicité de la solution sur tout $I$ dès que $a$ et $b$ sont continues, sans exiger que $a$ soit constante. Le piège est d'importer la réserve « locale » du théorème de Cauchy général : ici la linéarité et la continuité sur $I$ donnent une solution globale."
      },
      {
        type: "qcm",
        question: "Pour $(E_{0}) : x'(t)=a(t)(x(t))$ et $\\mathcal{S}_{0}$ son espace de solutions, quelle est la dimension de $\\mathcal{S}_{0}$ ?",
        choices: [
          "$\\dim(\\mathcal{S}_{0})=1$",
          "$\\dim(\\mathcal{S}_{0})=2\\dim(E)$",
          "$\\dim(\\mathcal{S}_{0})=\\dim(E)$",
          "$\\dim(\\mathcal{S}_{0})=+\\infty$"
        ],
        answer: 2,
        explanation: "Le corollaire 1 montre que $\\beta_{t_{0}} : \\mathcal{S}_{0}\\to E$, $\\varphi\\mapsto\\varphi(t_{0})$, est un isomorphisme d'espaces vectoriels, donc $\\dim(\\mathcal{S}_{0})=\\dim(E)$. Le piège est de retenir « dimension $1$ » du cas scalaire $x'=ax$ alors que $E$ peut être de dimension quelconque."
      },
      {
        type: "vf",
        question: "D'après la proposition 3, une fonction $f\\in\\mathcal{C}(I,E)$ est solution du problème de Cauchy $x'(t)=a(t)(x(t))+b(t)$, $x(t_{0})=x_{0}$, si et seulement si pour tout $t\\in I$, $f(t)=x_{0}+\\int_{t_{0}}^{t}a(u)(f(u))\\,\\mathrm{d}u$.",
        answer: false,
        explanation: "La formulation intégrale de la proposition 3 comporte aussi le terme $\\int_{t_{0}}^{t}b(u)\\,\\mathrm{d}u$ issu du second membre. Le piège est de recopier la formule du cas homogène $b=0$ : sans ce terme, l'équation intégrale caractérise les solutions de $(E_{0})$ vérifiant $x(t_{0})=x_{0}$, pas celles de $(E)$."
      },
      {
        type: "qcm",
        question: "Soit $u\\in\\mathcal{L}(E)$ et $\\Psi : t\\mapsto\\exp(tu)$. Que donne la proposition 5 concernant $\\Psi'(t)$ ?",
        choices: [
          "$\\Psi'(t)=u\\circ\\exp(tu)\\circ u$ pour tout $t\\in\\mathbb{R}$",
          "$\\Psi'(t)=\\exp(tu)$, car $\\exp$ est sa propre dérivée",
          "$\\Psi'(t)=u\\circ\\exp(tu)=\\exp(tu)\\circ u$ pour tout $t\\in\\mathbb{R}$",
          "$\\Psi'(t)=u$ pour tout $t$, car $\\exp(0)=\\mathrm{id}_{E}$"
        ],
        answer: 2,
        explanation: "La proposition 5 établit que $\\Psi$ est de classe $\\mathcal{C}^{1}$ sur $\\mathbb{R}$ et que $\\Psi'(t)=u\\circ\\exp(tu)=\\exp(tu)\\circ u$ : $u$ et $\\exp(tu)$ commutent. Le piège est d'imiter la dérivée de l'exponentielle scalaire en oubliant le facteur $u$."
      },
      {
        type: "qcm",
        question: "Soit $A\\in\\mathcal{M}_{n}(\\mathbb{K})$, $t_{0}\\in\\mathbb{R}$ et $X_{0}\\in\\mathcal{M}_{n,1}(\\mathbb{K})$. Quelle est l'unique solution du problème $X'(t)=AX(t)$, $X(t_{0})=X_{0}$ ?",
        choices: [
          "$\\varphi(t)=\\exp(tA)X_{0}$",
          "$\\varphi(t)=\\exp((t-t_{0})A)+X_{0}$",
          "$\\varphi(t)=\\exp((t-t_{0})A)X_{0}$",
          "$\\varphi(t)=A\\exp((t-t_{0})A)X_{0}$"
        ],
        answer: 2,
        explanation: "La proposition 13 donne $\\varphi(t)=\\exp((t-t_{0})A)X_{0}$, et la proposition 12 l'analogue $\\exp((t-t_{0})a)(x_{0})$ pour un endomorphisme. Le piège est d'omettre le décalage $t-t_{0}$ : $\\exp(tA)X_{0}$ vérifie $X(0)=X_{0}$ et non $X(t_{0})=X_{0}$."
      },
      {
        type: "qcm",
        question: "Pour $A\\in\\mathcal{M}_{n}(\\mathbb{C})$, quel est le spectre de $\\exp(A)$ ?",
        choices: [
          "$\\mathrm{Sp}(\\exp(A))=\\{\\lambda+1 \\mid \\lambda\\in\\mathrm{Sp}(A)\\}$",
          "$\\mathrm{Sp}(\\exp(A))=\\{\\exp(\\lambda) \\mid \\lambda\\in\\mathrm{Sp}(A)\\}$",
          "$\\mathrm{Sp}(\\exp(A))=\\mathrm{Sp}(A)$",
          "$\\mathrm{Sp}(\\exp(A))=\\{\\exp(\\lambda) \\mid \\lambda\\in\\mathrm{Sp}(A)\\}\\cup\\{0\\}$"
        ],
        answer: 1,
        explanation: "La proposition 11 affirme que le spectre de $\\exp(A)$ est exactement l'image du spectre de $A$ par l'exponentielle complexe. Le piège est d'ajouter $0$ : une exponentielle de matrice est toujours inversible, d'inverse $\\exp(-A)$, donc $0$ ne peut être valeur propre."
      },
      {
        type: "vf",
        question: "Si $A$ et $B$ sont deux matrices de $\\mathcal{M}_{n}(\\mathbb{K})$ qui commutent ($AB=BA$), alors $\\exp(A)\\exp(B)=\\exp(A+B)$.",
        answer: true,
        explanation: "C'est la proposition 15 (et la proposition 14 pour les endomorphismes) : le développement en série entière permet de regrouper les termes uniquement lorsque $AB=BA$. Le piège est d'appliquer sans vérification l'identité $\\mathrm{e}^{a+b}=\\mathrm{e}^{a}\\mathrm{e}^{b}$ valable pour les scalaires : en général $\\exp(A+B)\\ne\\exp(A)\\exp(B)$ si $A$ et $B$ ne commutent pas."
      },
      {
        type: "qcm",
        question: "Soient $\\varphi_{1}$ et $\\varphi_{2}$ deux fonctions dérivables de $I$ dans $\\mathbb{K}$. Quelle est l'expression du Wronskien $W_{\\varphi_{1},\\varphi_{2}}(t)$ ?",
        choices: [
          "$\\varphi_{1}(t)\\varphi_{2}'(t)+\\varphi_{2}(t)\\varphi_{1}'(t)$",
          "$\\varphi_{1}'(t)\\varphi_{2}'(t)-\\varphi_{1}(t)\\varphi_{2}(t)$",
          "$\\varphi_{2}(t)\\varphi_{1}'(t)-\\varphi_{1}(t)\\varphi_{2}'(t)$",
          "$\\begin{vmatrix} \\varphi_{1}(t) & \\varphi_{2}(t) \\\\ \\varphi_{1}'(t) & \\varphi_{2}'(t) \\end{vmatrix}=\\varphi_{1}(t)\\varphi_{2}'(t)-\\varphi_{2}(t)\\varphi_{1}'(t)$"
        ],
        answer: 3,
        explanation: "La définition 8 donne le déterminant $\\begin{vmatrix} \\varphi_{1} & \\varphi_{2} \\\\ \\varphi_{1}' & \\varphi_{2}' \\end{vmatrix}$, soit $\\varphi_{1}\\varphi_{2}'-\\varphi_{2}\\varphi_{1}'$. Le piège est le signe : la dernière proposition est l'opposé du Wronskien, et la première confond déterminant et dérivée du produit."
      },
      {
        type: "qcm",
        question: "Les fonctions $\\varphi_{1}$ et $\\varphi_{2}$ sont deux solutions de $(E_{0}) : x''+a_{1}(t)x'+a_{0}(t)x=0$ sur $I$, et $W(t_{1})=0$ en un point $t_{1}\\in I$. Que peut-on conclure ?",
        choices: [
          "$W(t)=0$ pour tout $t\\in I$ et $(\\varphi_{1},\\varphi_{2})$ n'est pas une base de $\\mathcal{S}_{0}$",
          "$(\\varphi_{1},\\varphi_{2})$ forme quand même une base de $\\mathcal{S}_{0}$ si $W$ ne s'annule qu'en un seul point",
          "Nécessairement $\\varphi_{1}=\\varphi_{2}$ sur $I$",
          "Le Wronskien vérifie $W'(t)+a_{1}(t)W(t)=1$ sur $I$"
        ],
        answer: 0,
        explanation: "La proposition 17 rend équivalents « $(\\varphi_{1},\\varphi_{2})$ base de $\\mathcal{S}_{0}$ », « $W\\ne0$ en un point » et « $W\\ne0$ en tout point » : une annulation en $t_{1}$ interdit qu'il existe un point où $W\\ne0$. On peut aussi invoquer la proposition 18 (hors programme), $W'+a_{1}W=0$ : l'unicité du Cauchy du premier ordre donne $W\\equiv0$, sans imposer $\\varphi_{1}=\\varphi_{2}$ (elles peuvent être simplement proportionnelles)."
      },
      {
        type: "qcm",
        question: "On résout $(E) : x''+a_{1}(t)x'+a_{0}(t)x=b(t)$ par variation des constantes, avec $(\\varphi_{1},\\varphi_{2})$ une base de $\\mathcal{S}_{0}$ et $\\varphi=\\lambda_{1}\\varphi_{1}+\\lambda_{2}\\varphi_{2}$. Quel système de Cramer doivent vérifier $\\lambda_{1}'$ et $\\lambda_{2}'$ ?",
        choices: [
          "$\\begin{cases} \\lambda_{1}'\\varphi_{1}+\\lambda_{2}'\\varphi_{2}=0 \\\\ \\lambda_{1}'\\varphi_{1}'+\\lambda_{2}'\\varphi_{2}'=b \\end{cases}$",
          "$\\begin{cases} \\lambda_{1}'\\varphi_{1}+\\lambda_{2}'\\varphi_{2}=b \\\\ \\lambda_{1}'\\varphi_{1}'+\\lambda_{2}'\\varphi_{2}'=0 \\end{cases}$",
          "$\\begin{cases} \\lambda_{1}\\varphi_{1}+\\lambda_{2}\\varphi_{2}=0 \\\\ \\lambda_{1}'\\varphi_{1}'+\\lambda_{2}'\\varphi_{2}'=b \\end{cases}$",
          "$\\begin{cases} \\lambda_{1}'\\varphi_{1}+\\lambda_{2}'\\varphi_{2}=0 \\\\ \\lambda_{1}'\\varphi_{1}'+\\lambda_{2}'\\varphi_{2}'=b' \\end{cases}$"
        ],
        answer: 0,
        explanation: "La proposition 19 donne exactement ce système : la première ligne est la condition de jauge $\\lambda_{1}'\\varphi_{1}+\\lambda_{2}'\\varphi_{2}=0$, la seconde traduit l'égalité avec le second membre $b$. Le piège est d'inverser les deux lignes ou d'écrire $b'$ au lieu de $b$ ; le déterminant du système est le Wronskien, non nul car $(\\varphi_{1},\\varphi_{2})$ est une base."
      },
      {
        type: "qcm",
        question: "Dans la mise sous forme de système de l'équation scalaire d'ordre $n$, $x^{(n)}+\\sum_{k=0}^{n-1}a_{k}(t)x^{(k)}=b(t)$, on pose $V_{\\varphi}=(\\varphi,\\varphi^{(1)},\\dots,\\varphi^{(n-1)})^{T}$. Quelle est la dernière ligne de la matrice $A(t)$ ?",
        choices: [
          "$\\begin{pmatrix} a_{0}(t) & a_{1}(t) & \\dots & a_{n-1}(t) \\end{pmatrix}$",
          "$\\begin{pmatrix} -a_{0}(t) & -a_{1}(t) & \\dots & -a_{n-1}(t) \\end{pmatrix}$",
          "$\\begin{pmatrix} -a_{n-1}(t) & \\dots & -a_{1}(t) & -a_{0}(t) \\end{pmatrix}$",
          "$\\begin{pmatrix} -a_{0}(t) & -a_{1}(t) & \\dots & b(t) \\end{pmatrix}$"
        ],
        answer: 1,
        explanation: "Le paragraphe 3.2 donne la matrice compagnon dont la dernière ligne est $(-a_{0}(t),-a_{1}(t),\\dots,-a_{n-1}(t))$, tandis que $b(t)$ apparaît dans la dernière composante de $B(t)$. Le piège est l'oubli des signes moins, issus du passage de $\\sum a_{k}x^{(k)}$ à l'autre membre, ou l'insertion de $b$ dans $A$."
      },
      {
        type: "qcm",
        question: "On considère $(E) : x''(t)+x(t)=1$ sur $\\mathbb{R}$, avec la base $(\\varphi_{1},\\varphi_{2})=(\\cos t,\\sin t)$ de $\\mathcal{S}_{0}$. En appliquant le système de Cramer de la proposition 19, quelle solution particulière de $(E)$ obtient-on ?",
        choices: [
          "$x_{p}(t)=t$",
          "$x_{p}(t)=1$",
          "$x_{p}(t)=-1$",
          "$x_{p}(t)=\\sin t$"
        ],
        answer: 1,
        explanation: "Le Wronskien vaut $\\cos^{2}t+\\sin^{2}t=1$, donc le système donne $\\lambda_{1}'=-\\sin t$ et $\\lambda_{2}'=\\cos t$, d'où $\\lambda_{1}=\\cos t$, $\\lambda_{2}=\\sin t$ et $\\varphi=\\cos^{2}t+\\sin^{2}t=1$. Le piège est de choisir $\\sin t$ (solution de $(E_{0})$, pas de $(E)$) : on vérifie directement que $x_{p}=1$ satisfait $x_{p}''+x_{p}=1$."
      },
      {
        type: "vf",
        question: "Méthode de Lagrange : si $\\varphi$ est une solution de $(E_{0})$ qui ne s'annule pas sur $I$, poser $y=z\\varphi$ conduit à une équation où n'apparaissent que $z''$ et $z'$, que l'on ramène à une équation du premier ordre en posant $u=z'$.",
        answer: true,
        explanation: "C'est exactement le principe du paragraphe 3.3.4 : le terme en $z$ disparaît puisque $\\varphi$ résout $(E_{0})$, et il reste une équation en $z''$ et $z'$. Le piège est l'hypothèse $\\varphi\\ne0$ sur $I$, indispensable pour définir $z=y/\\varphi$ et diviser par $\\varphi$."
      },
      {
        type: "qcm",
        question: "$\\varphi_{1}$ et $\\varphi_{2}$ sont deux solutions de $x''+a_{1}(t)x'+a_{0}(t)x=0$ sur $I$, avec $a_{1}(t)=2$. D'après l'équation vérifiée par le Wronskien (proposition 18, hors programme), comment s'écrit $W(t)$ à partir de $W(t_{0})$ ?",
        choices: [
          "$W(t)=W(t_{0})\\,\\mathrm{e}^{2(t-t_{0})}$",
          "$W(t)=W(t_{0})+2(t-t_{0})$",
          "$W(t)=2W(t_{0})\\,\\mathrm{e}^{-(t-t_{0})}$",
          "$W(t)=W(t_{0})\\,\\mathrm{e}^{-2(t-t_{0})}$, donc $W$ ne s'annule jamais si $W(t_{0})\\ne0$"
        ],
        answer: 3,
        explanation: "La proposition 18 donne $W'+a_{1}W=0$, soit ici $W'+2W=0$, d'où $W(t)=W(t_{0})\\mathrm{e}^{-2(t-t_{0})}$ par résolution de l'équation homogène du premier ordre. Le piège est le signe de l'exposant, qui vient de $-a_{1}$ : l'exponentielle ne s'annule jamais, ce qui retrouve l'alternative de la proposition 17."
      },
      {
        type: "vf",
        question: "La somme de deux solutions d'une équation différentielle linéaire avec second membre $(E)$ est encore solution de $(E)$.",
        answer: false,
        explanation: "Faux. L'ensemble $S$ des solutions de $(E)$ est un espace affine de direction $S_0$ (solutions de l'équation homogène), pas un espace vectoriel. Si $y_1$ et $y_2$ sont solutions de $x'=a(x)+b$, alors $(y_1+y_2)'=a(y_1+y_2)+2b$, donc $y_1+y_2$ est solution de l'équation avec second membre $2b$, pas de $(E)$ (sauf si $b=0$). C'est la différence $y_1-y_2$ qui est solution de $(H)$."
      }
    ]
  },
  17: {
    title: "Calcul différentiel",
    questions: [
      {
        type: "qcm",
        question: "Soit $f$ définie sur un ouvert $U$ d'un $\\mathbb{R}$-espace vectoriel normé $E$ de dimension finie, à valeurs dans $F$, et $a\\in U$. Quelle est la définition de la différentiabilité de $f$ en $a$ ?",
        choices: [
          "Il existe $u\\in\\mathcal{L}(E,F)$ tel que $f(a+h)=f(a)+u(h)+o_{h\\to0}(h)$ pour $h$ au voisinage de $0$",
          "Il existe $u\\in\\mathcal{L}(E,F)$ tel que $f(a+h)=f(a)+u(h)+\\|h\\|$ pour $h$ au voisinage de $0$",
          "Il existe $u\\in\\mathcal{L}(E,F)$ tel que $f(a+h)=f(a)+u(h)+o_{h\\to0}(\\|h\\|^{2})$ pour $h$ au voisinage de $0$",
          "Il existe $u\\in\\mathcal{L}(E,F)$ tel que $f(a+h)=f(a)+u(h)$ pour tout $h$ au voisinage de $0$"
        ],
        answer: 0,
        explanation: "La définition 5 demande une approximation affine à erreur négligeable devant $h$, et la définition 6 nomme $\\mathrm{d}f(a)$ l'unique application linéaire $u$ vérifiant $f(a+h)=f(a)+\\mathrm{d}f(a)(h)+o(h)$. Le piège est de confondre $o(h)$ avec $o(\\|h\\|^{2})$, réservé au développement de Taylor à l'ordre 2 de la proposition 25, ou avec une égalité exacte."
      },
      {
        type: "qcm",
        question: "D'après la définition 1, qu'est-ce que la dérivée selon un vecteur $D_{v}f(a)$ ?",
        choices: [
          "La dérivée en $0$ de $t\\mapsto f(a+t\\,e_{1})$, quelle que soit la direction $v$",
          "La limite, quand $t\\to0$, de $\\dfrac{f(a+tv)-f(a)}{\\|v\\|}$",
          "La dérivée en $0$ de l'application $t\\mapsto f(a+tv)$",
          "La dérivée partielle $\\partial_{1}f(a)$ dans la base canonique"
        ],
        answer: 2,
        explanation: "La définition 1 définit $D_{v}f(a)$ comme la dérivée en $0$ de la restriction de $f$ à la droite $a+t v$. Le piège est de diviser par $\\|v\\|$ au lieu du paramètre $t$, ou de réduire cette dérivée directionnelle à une dérivée partielle : les dérivées partielles correspondent au cas $v=e_{k}$ (proposition 5)."
      },
      {
        type: "qcm",
        question: "Si $f : U\\to F$ est différentiable en $a$, que relie la proposition 5 entre dérivées selon un vecteur, dérivées partielles et différentielle ?",
        choices: [
          "$D_{v}f(a)=\\mathrm{d}f(a)(v)$ uniquement lorsque $v=e_{k}$ pour un certain $k$",
          "$\\forall v\\in E$, $D_{v}f(a)=\\mathrm{d}f(a)(v)$, et dans une base $\\mathcal{B}=(e_{1},\\dots,e_{n})$, $\\partial_{k}f_{\\mathcal{B}}(a)=\\mathrm{d}f(a)(e_{k})$",
          "$\\partial_{k}f_{\\mathcal{B}}(a)=\\mathrm{d}f(a)(e_{k+1})$ pour tout $k\\in[[1,n-1]]$",
          "$\\forall v\\in E$, $D_{v}f(a)=\\|v\\|\\,\\mathrm{d}f(a)(e_{1})$"
        ],
        answer: 1,
        explanation: "La proposition 5 donne ces deux identités comme conséquences directes de la définition de $\\mathrm{d}f(a)$ : la différentielle est linéaire et ses valeurs sur les vecteurs de base sont les dérivées partielles. Le piège est d'imaginer une restriction aux seuls vecteurs de base ou de faire intervenir la norme de $v$ : $D_{v}f(a)$ est linéaire en $v$."
      },
      {
        type: "vf",
        question: "Si une fonction $f$ admet toutes ses dérivées partielles en un point $a$ d'un ouvert $U$ de $\\mathbb{R}^{2}$, alors $f$ est nécessairement différentiable en $a$, et donc continue en $a$.",
        answer: false,
        explanation: "La proposition 5 donne seulement l'implication « différentiable $\\Rightarrow$ dérivées partielles », et le théorème 1 exige la continuité des dérivées partielles au voisinage pour caractériser la classe $\\mathcal{C}^{1}$. Contre-exemple classique : $f(x,y)=\\frac{xy}{x^{2}+y^{2}}$ si $(x,y)\\ne(0,0)$ et $f(0,0)=0$ vérifie $\\partial_{1}f(0,0)=\\partial_{2}f(0,0)=0$, mais $f(x,x)=\\frac{1}{2}$ : $f$ n'est pas continue en $(0,0)$. Le piège est de confondre existence des dérivées partielles et différentiabilité."
      },
      {
        type: "qcm",
        question: "Dans une base $\\mathcal{B}=(e_{1},\\dots,e_{n})$ de $E$, si $f : U\\to F$ est différentiable en $a$ et $h=\\sum_{k=1}^{n}h_{k}e_{k}$, comment s'écrit $\\mathrm{d}f(a)(h)$ ?",
        choices: [
          "$\\mathrm{d}f(a)(h)=\\sum_{k=1}^{n}\\partial_{k}f_{\\mathcal{B}}(a)$",
          "$\\mathrm{d}f(a)(h)=\\sum_{k=1}^{n}a_{k}\\partial_{k}f_{\\mathcal{B}}(a)$",
          "$\\mathrm{d}f(a)(h)=\\sum_{k=1}^{n}h_{k}\\partial_{k}f_{\\mathcal{B}}(h)$",
          "$\\mathrm{d}f(a)(h)=\\sum_{k=1}^{n}h_{k}\\partial_{k}f_{\\mathcal{B}}(a)$"
        ],
        answer: 3,
        explanation: "La proposition 7 exprime la linéarité de $\\mathrm{d}f(a)$ : on somme les coordonnées $h_{k}$ de $h$ pondérées par les dérivées partielles $\\partial_{k}f_{\\mathcal{B}}(a)=\\mathrm{d}f(a)(e_{k})$. Le piège est d'oublier les coefficients $h_{k}$ ou d'évaluer les dérivées partielles en $h$ au lieu du point $a$."
      },
      {
        type: "qcm",
        question: "Pour $f : \\mathbb{R}^{2}\\to\\mathbb{R}^{2}$, $(x,y)\\mapsto (x^{2}y,\\sin y)$, quelle est la matrice jacobienne $Jf(x,y)$ ?",
        choices: [
          "$\\begin{pmatrix} 2xy & x^{2} \\\\ 0 & \\cos y \\end{pmatrix}$",
          "$\\begin{pmatrix} 2xy & 0 \\\\ x^{2} & \\cos y \\end{pmatrix}$",
          "$\\begin{pmatrix} 2x & x^{2} \\\\ 0 & \\cos y \\end{pmatrix}$",
          "$\\begin{pmatrix} 2xy & x^{2} \\\\ 0 & -\\sin y \\end{pmatrix}$"
        ],
        answer: 0,
        explanation: "La proposition 8 et la définition 8 donnent la matrice $(\\partial_{j}f_{i})$ : la ligne $i$ correspond à la composante $f_{i}$, la colonne $j$ à la variable $x_{j}$, d'où $\\partial_{x}(x^{2}y)=2xy$, $\\partial_{y}(x^{2}y)=x^{2}$, $\\partial_{x}(\\sin y)=0$ et $\\partial_{y}(\\sin y)=\\cos y$. Le piège est de transposer la matrice ou de dériver $\\sin y$ en $-\\sin y$."
      },
      {
        type: "vf",
        question: "Si $f : U\\to\\mathbb{R}^{p}$ et $g : V\\to\\mathbb{R}^{q}$ sont différentiables en $a$ et $f(a)$ respectivement, avec $f(U)\\subset V$, alors $J(g\\circ f)(a)=Jg(f(a))\\times Jf(a)$.",
        answer: true,
        explanation: "C'est la proposition 15, conséquence matricielle de la proposition 13 : $\\mathrm{d}(g\\circ f)(a)=\\mathrm{d}g(f(a))\\circ\\mathrm{d}f(a)$. Le piège est l'ordre du produit (les matrices ne commutent pas en général) et le point d'évaluation de $Jg$, qui est $f(a)$ et non $a$."
      },
      {
        type: "qcm",
        question: "On pose $f(x,y)=x^{2}+y$ et $\\gamma(t)=(\\cos t,\\sin t)$, puis $g=f\\circ\\gamma$. Que donne la règle de la chaîne du corollaire 1 pour $g'(t)$ ?",
        choices: [
          "$g'(t)=\\cos t-2\\sin t\\cos t$",
          "$g'(t)=\\cos t+2\\sin t\\cos t$",
          "$g'(t)=2\\cos^{2}t+\\cos t$",
          "$g'(t)=-2\\sin t\\cos t$"
        ],
        answer: 0,
        explanation: "Le corollaire 1 donne $g'(t)=x_{1}'(t)\\partial_{1}f(\\gamma(t))+x_{2}'(t)\\partial_{2}f(\\gamma(t))=(-\\sin t)(2\\cos t)+(\\cos t)(1)$. Le piège est d'oublier la dérivée de $x_{1}(t)=\\cos t$ ou de se tromper sur le signe du premier terme ; on vérifie directement $g(t)=\\cos^{2}t+\\sin t$."
      },
      {
        type: "qcm",
        question: "Soient $f : U\\to F$ et $g : V\\to G$ avec $f(U)\\subset V$. Si $f$ est différentiable en $a\\in U$ et $g$ en $f(a)$, quelle est la différentielle de $g\\circ f$ en $a$ ?",
        choices: [
          "$\\mathrm{d}(g\\circ f)(a)=\\mathrm{d}f(a)\\circ\\mathrm{d}g(f(a))$",
          "$\\mathrm{d}(g\\circ f)(a)=\\mathrm{d}g(f(a))\\circ\\mathrm{d}f(a)$",
          "$\\mathrm{d}(g\\circ f)(a)=\\mathrm{d}g(a)\\circ\\mathrm{d}f(a)$",
          "$\\mathrm{d}(g\\circ f)(a)=\\mathrm{d}g(f(a))+\\mathrm{d}f(a)$"
        ],
        answer: 1,
        explanation: "La proposition 13 donne la composition dans l'ordre $\\mathrm{d}g(f(a))\\circ\\mathrm{d}f(a)$, $\\mathrm{d}g$ étant évaluée au point image $f(a)$. Le piège est d'inverser les deux applications linéaires ou d'évaluer $\\mathrm{d}g$ en $a$, qui n'appartient pas forcément au domaine $V$ de $g$."
      },
      {
        type: "qcm",
        question: "Sur un espace euclidien $E$ de produit scalaire $\\langle\\cdot|\\cdot\\rangle$, si $f : U\\to\\mathbb{R}$ est différentiable en $a$, comment est défini le gradient $\\nabla f(a)$ ?",
        choices: [
          "Par $\\forall x\\in E$, $\\mathrm{d}f(a)(x)=\\|\\nabla f(a)\\|\\,\\|x\\|$",
          "Par $\\nabla f(a)=\\mathrm{d}f(a)$, qui est un vecteur de $E$",
          "Par $\\forall x\\in E$, $\\mathrm{d}f(a)(x)=\\langle\\nabla f(a)\\,|\\,x\\rangle$",
          "Par $\\forall x\\in E$, $\\mathrm{d}f(a)(x)=\\langle\\nabla f(a)\\,|\\,x\\rangle^{2}$"
        ],
        answer: 2,
        explanation: "La définition 9 identifie la forme linéaire $\\mathrm{d}f(a)$ à un vecteur via le produit scalaire : $\\mathrm{d}f(a)(x)=\\langle\\nabla f(a)|x\\rangle$. Le piège est de confondre le gradient (vecteur de $E$) avec la différentielle (application linéaire de $E$ dans $\\mathbb{R}$), ou d'introduire des normes qui perdent le signe ; dans une base orthonormale, les coordonnées du gradient sont les $\\partial_{k}f_{\\mathcal{B}}(a)$ (proposition 9)."
      },
      {
        type: "vf",
        question: "D'après le théorème 1, une application $f : U\\to F$ est de classe $\\mathcal{C}^{1}$ sur $U$ si et seulement si elle admet des dérivées partielles selon toutes ses variables en tout point de $V$.",
        answer: false,
        explanation: "Le théorème 1 ajoute une condition essentielle : chaque dérivée partielle $\\partial_{k}f_{\\mathcal{B}}$ doit être continue sur $V$. Le piège est d'omettre cette continuité : l'existence des dérivées partielles en tout point ne suffit pas à garantir la classe $\\mathcal{C}^{1}$, ni même la différentiabilité."
      },
      {
        type: "qcm",
        question: "Soit $U$ un ouvert connexe par arcs de $E$ et $f : U\\to F$ différentiable sur $U$. Que permet de conclure la proposition 19 si $\\mathrm{d}f(a)=0$ pour tout $a\\in U$ ?",
        choices: [
          "$f$ est identiquement nulle sur $U$",
          "$f$ est nécessairement non constante sur $U$",
          "$f$ est injective sur $U$",
          "$f$ est constante sur $U$"
        ],
        answer: 3,
        explanation: "La proposition 19 caractérise les fonctions constantes sur un ouvert connexe par arcs par la nullité de la différentielle ; la démonstration repose sur l'intégration le long d'un arc $\\mathcal{C}^{1}$ (proposition 18). Le piège est de confondre « différentielle nulle » et « fonction nulle » : seule une condition aux bords fixe la valeur de la constante."
      },
      {
        type: "qcm",
        question: "Dans la règle de la chaîne générale (proposition 16), avec $f=(f_{1},\\dots,f_{p})$ de $U\\subset E$ dans $F$ et $g : V\\to G$, comment s'écrit $\\partial_{k}(g\\circ f)(a)$ ?",
        choices: [
          "$\\partial_{k}(g\\circ f)(a)=\\sum_{j=1}^{p}\\partial_{k}f_{j}(a)\\,\\partial_{j}g(f(a))$",
          "$\\partial_{k}(g\\circ f)(a)=\\partial_{k}f_{k}(a)\\,\\partial_{k}g(f(a))$",
          "$\\partial_{k}(g\\circ f)(a)=\\sum_{j=1}^{p}\\partial_{k}f_{j}(a)\\,\\partial_{j}g(a)$",
          "$\\partial_{k}(g\\circ f)(a)=\\sum_{j=1}^{p}\\partial_{j}f_{k}(a)\\,\\partial_{j}g(f(a))$"
        ],
        answer: 0,
        explanation: "La proposition 16 (et la formule $\\frac{\\partial\\Psi}{\\partial x_{k}}=\\sum_{j=1}^{p}\\frac{\\partial\\varphi}{\\partial u_{j}}\\frac{\\partial u_{j}}{\\partial x_{k}}$) somme sur toutes les composantes intermédiaires $f_{j}$, avec $\\partial_{j}g$ évaluée en $f(a)$. Le piège est de limiter la somme à un seul terme, d'évaluer $\\partial_{j}g$ en $a$, ou d'intervertir les indices de $f_{j}$."
      },
      {
        type: "qcm",
        question: "Soit $f : U\\to\\mathbb{R}$ différentiable en $a\\in U$. Que nous dit la proposition 21 si $f$ admet un extremum local en $a$ ?",
        choices: [
          "La matrice hessienne $H_{f}(a)$ est définie positive",
          "$\\mathrm{d}f(a)\\ne0$ et $\\nabla f(a)$ est orthogonal à $a$",
          "$f$ est constante sur tout l'ouvert $U$",
          "$a$ est un point critique de $f$, c'est-à-dire $\\mathrm{d}f(a)=0$"
        ],
        answer: 3,
        explanation: "La proposition 21 donne une condition nécessaire : un extremum local d'une fonction différentiable en un point intérieur $a$ impose la nullité de la différentielle (définition 12 du point critique). Le piège est de confondre cette condition nécessaire avec la condition suffisante du second ordre de la proposition 26 : $\\mathrm{d}f(a)=0$ ne garantit pas un extremum, et $H_{f}(a)$ n'intervient que si $f$ est de classe $\\mathcal{C}^{2}$."
      },
      {
        type: "vf",
        question: "Soient $f,g : U\\to\\mathbb{R}$ de classe $\\mathcal{C}^{1}$, $A=g^{-1}(\\{0\\})$ et $a\\in A$ avec $\\mathrm{d}g(a)\\ne0$. Si la restriction de $f$ à $A$ admet un extremum local en $a$, alors $\\mathrm{d}f(a)$ et $\\mathrm{d}g(a)$ sont colinéaires.",
        answer: true,
        explanation: "C'est la proposition 23 (condition nécessaire d'extremum sous contrainte) : de $T_{a}A=\\ker(\\mathrm{d}g(a))$ (proposition 20) et $T_{a}A\\subset\\ker(\\mathrm{d}f(a))$ (proposition 22) on déduit la colinéarité des deux formes linéaires. Le piège est l'hypothèse $\\mathrm{d}g(a)\\ne0$ : sans elle, l'expression de l'espace tangent par le noyau peut échouer et la conclusion ne tient plus."
      },
      {
        type: "qcm",
        question: "Soit $f(x,y)=x^{2}+y^{2}-2x-2y$ sur $\\mathbb{R}^{2}$ et $a=(1,1)$. Quelle conclusion donne le corollaire 3 en ce point critique ?",
        choices: [
          "$a$ est un maximum local de $f$, car $\\det(H_{f}(a))>0$ et $\\mathrm{Tr}(H_{f}(a))<0$",
          "$f$ n'admet pas d'extremum local en $a$, car $\\det(H_{f}(a))<0$",
          "$a$ est un minimum local de $f$, car $\\det(H_{f}(a))>0$ et $\\mathrm{Tr}(H_{f}(a))>0$",
          "Le corollaire 3 ne permet pas de conclure, car $\\det(H_{f}(a))=0$"
        ],
        answer: 2,
        explanation: "On a $\\nabla f(x,y)=(2x-2,2y-2)$, donc $\\nabla f(1,1)=0$, et $H_{f}(1,1)=\\begin{pmatrix} 2 & 0 \\\\ 0 & 2 \\end{pmatrix}$, d'où $\\det=4>0$ et $\\mathrm{Tr}=4>0$ : le corollaire 3 conclut à un minimum local (ici global). Le piège est d'inverser le signe de la trace, qui détermine minimum ou maximum lorsque le déterminant est positif."
      },
      {
        type: "qcm",
        question: "Si $f$ est de classe $\\mathcal{C}^{k}$ sur un ouvert $U$ avec $k\\ge2$, que garantit le théorème 2 (théorème de Schwarz) ?",
        choices: [
          "Toutes les dérivées partielles d'ordre $k$ de $f$ sont nulles sur $U$",
          "Les dérivées partielles d'ordre $k$ sont indépendantes de l'ordre de dérivation",
          "Les dérivées partielles d'ordre $k$ sont continues uniquement pour $k=2$",
          "Les dérivées partielles d'ordre $k$ coïncident avec celles d'ordre $k-1$"
        ],
        answer: 1,
        explanation: "Le théorème 2 affirme que pour toute permutation $\\sigma$ de $[[1,k]]$, $\\partial_{j_{\\sigma(k)},\\dots,j_{\\sigma(1)}}f=\\partial_{j_{k},\\dots,j_{1}}f$ dès que $f\\in\\mathcal{C}^{k}(U,F)$ ; en particulier $\\partial_{1,2}f=\\partial_{2,1}f$ en classe $\\mathcal{C}^{2}$. Le piège est d'oublier l'hypothèse $\\mathcal{C}^{k}$ : sans continuité des dérivées, l'égalité des dérivées croisées peut échouer."
      },
      {
        type: "vf",
        question: "Si $f$ est de classe $\\mathcal{C}^{1}$ sur un ouvert convexe $U$ de $\\mathbb{R}^{2}$ et si $\\partial_{1}f(x,y)=0$ pour tout $(x,y)\\in U$, alors il existe $\\varphi\\in\\mathcal{C}^{1}(I,\\mathbb{R})$ telle que $f(x,y)=\\varphi(y)$ sur $U$, où $I$ est l'ensemble des $y$ tels qu'il existe $x$ avec $(x,y)\\in U$.",
        answer: true,
        explanation: "C'est la proposition 27 : l'annulation de $\\partial_{1}f$ sur un ouvert convexe signifie que $f$ ne dépend pas de la variable $x$, donc $f(x,y)=\\varphi(y)$ pour une fonction $\\varphi$ de classe $\\mathcal{C}^{1}$ sur l'intervalle $I$. Le piège est d'oublier la convexité (qui permet de joindre deux points par un segment dans $U$) ou de conclure à tort que $f$ est constante : elle peut varier en $y$."
      }
    ]
  }
};
