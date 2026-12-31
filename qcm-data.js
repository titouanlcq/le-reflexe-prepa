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
  }
};
