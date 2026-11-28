/* Français — textes des affaires. Même ordre des réponses : la première est la bonne. */
LANG.fr.levels={
 "rue": {
  "n": "Double assassinat dans la rue Morgue",
  "au": "Edgar Allan Poe, 1841",
  "dn": "C. Auguste Dupin",
  "dd": "un analyste parisien solitaire qui raisonne à partir de ce qui NE cadre PAS.",
  "intro": [
   "Paris, la rue Morgue. Madame L'Espanaye et sa fille gisent massacrées dans leur chambre du quatrième étage. La porte était verrouillée de l'intérieur et toutes les fenêtres sont condamnées par des clous, et pourtant la pièce semble ravagée par une tempête : meubles projetés çà et là, rasoir ensanglanté dans l'âtre, poignée de cheveux étranges — et quatre mille francs intacts dans des sacs ouverts.",
   "La fille a été enfoncée la tête la première dans l'étroite cheminée ; il a fallu plusieurs hommes robustes pour l'en arracher. Les voisins massés dans l'escalier ne s'accordent que sur un point : ils ont entendu une voix rauque et une voix aiguë, et pas un seul témoin ne saurait dire dans quelle langue s'exprimait la seconde. Dupin relit deux fois le rapport et déclare que ce qui a agi ici n'a pas agi par cupidité."
  ],
  "premise": "Crime impossible : une chambre close au quatrième étage, aucun vol, aucun moyen d'entrer ou de sortir.",
  "sum": "La solution de Dupin : le meurtrier était un orang-outan de Bornéo, échappé de chez son maître, un marin. Il a grimpé le long du paratonnerre, est entré par une fenêtre dont un ressort caché la reverrouillait d'elle-même, et a tué dans sa panique. Pas de mobile, pas de vol, pas de voix humaine.",
  "obj": {
   "win": {
    "l": "Fenêtre",
    "t": "Le loquet à ressort",
    "d": "Le châssis paraît cloué, et pourtant un clou est brisé net en deux. En pressant un ressort dissimulé, on soulève le châssis, qui retombe et se verrouille tout seul dès qu'on le lâche. La fenêtre « scellée » ne l'a jamais été."
   },
   "fire": {
    "l": "Cheminée",
    "t": "Le conduit",
    "d": "De la suie macule l'âtre. Le corps de la fille a été enfoncé la tête la première dans ce conduit étroit ; il a fallu plusieurs hommes pour l'en retirer. Une force humaine ordinaire n'aurait pu l'y coincer."
   },
   "razor": {
    "l": "Rasoir ensanglanté",
    "t": "Le rasoir",
    "d": "Un rasoir maculé de sang gît là où il est tombé. La gorge de la mère a été tranchée si sauvagement que la tête s'est détachée quand on l'a soulevée. Rien du geste d'un chirurgien : une entaille sauvage et ample."
   },
   "tuft": {
    "l": "Touffe de poils",
    "t": "Poils fauves",
    "d": "Une poignée de poils drus, brun-roux, arrachés avec la racine. Beaucoup trop épais et raides pour un cuir chevelu humain. Autour de la gorge de la fille, des marques de doigts écartés de façon impossible."
   },
   "gold": {
    "l": "Sacs d'or",
    "t": "L'or intact",
    "d": "Quatre mille francs reposent dans des sacs ouverts sur le sol. Un voleur les aurait emportés. L'auteur de ce carnage n'avait que faire de l'argent, et n'avait aucun mobile humain."
   },
   "stmt": {
    "l": "Dépositions des témoins",
    "t": "Deux voix",
    "d": "Les voisins s'accordent sur une voix rauque, française. Quant à la seconde, aiguë, chacun jure qu'elle parlait une langue étrangère : un Espagnol a dit anglais, un Anglais espagnol, un Hollandais français. Personne n'a compris un seul mot. Ce n'était pas un langage."
   }
  },
  "q": {
   "who": {
    "q": "Qui, ou quoi, a tué les dames L'Espanaye ?",
    "o": [
     "L'orang-outan échappé d'un marin",
     "Adolphe Le Bon, l'employé du banquier",
     "Un locataire italien rancunier",
     "Une bande de cambrioleurs parisiens",
     "La fille, dans un accès de folie"
    ],
    "h": "La force, les poils et cette « voix » inclassable ne conviennent à personne sur la liste des témoins. Demandez-vous quelle SORTE de coupable agit sans mobile."
   },
   "how": {
    "q": "Comment le coupable est-il entré et sorti d'une chambre scellée ?",
    "o": [
     "Par le paratonnerre et la fenêtre, dont un ressort caché l'a refermée derrière lui",
     "Avec un double de la clef de la porte verrouillée",
     "Par la cheminée, à la descente et à la remontée",
     "Il s'est caché à l'intérieur jusqu'au départ de la police",
     "Par un panneau secret dans le mur"
    ],
    "h": "Regardez de près quelle partie de la pièce prétend être « scellée », et si quelque chose y fonctionne sans le secours d'une main."
   }
  },
  "rec": [
   "Des mois plus tôt, un marin ramène de Bornéo un orang-outan captif. La bête s'échappe avec son rasoir, imitant la façon dont son maître se rase.",
   "La nuit, le singe escalade le paratonnerre jusqu'au quatrième étage de la rue Morgue et se balance vers le volet ouvert.",
   "Par la fenêtre, il se laisse tomber dans la chambre. Les deux femmes hurlent. Le singe saisit une touffe de cheveux, puis le rasoir.",
   "Dans sa frénésie, il tranche la gorge de la mère, étrangle la fille et enfourne son corps dans la cheminée. L'or reste sur le plancher.",
   "Apercevant son maître à la fenêtre, le singe s'enfuit, et le châssis retombe et se verrouille par son ressort. La chambre est « scellée ». Le raisonnement de Dupin est achevé."
  ]
 },
 "band": {
  "n": "Le Ruban moucheté",
  "au": "Arthur Conan Doyle, 1892",
  "dn": "Sherlock Holmes",
  "dd": "le détective consultant de Baker Street, accompagné du docteur Watson.",
  "intro": [
   "Stoke Moran. Helen Stoner a peur. Il y a deux ans, sa sœur jumelle Julia est morte dans la chambre même que Helen doit désormais occuper, une semaine avant son mariage. La porte était verrouillée, les volets barrés, et les médecins n'ont trouvé aucune blessure — seulement un visage figé par la terreur et une dernière phrase murmurée au sujet d'une « bande mouchetée ».",
   "Ces dernières nuits, Helen a entendu un sifflement étouffé dans l'obscurité puis, peu après, un faible bruit métallique. La maisonnée est singulière : un maître de maison violent qui tient les cordons de la bourse familiale, des bêtes sauvages en liberté dans le parc, et une bande de Bohémiens campée près de la haie. Holmes demande à voir la chambre — et surtout ce qui se trouve derrière ses murs."
  ],
  "premise": "Crime impossible : une mort dans une chambre verrouillée de l'intérieur, et une seconde victime est visée.",
  "sum": "La solution de Holmes : le docteur Roylott, qui perdrait l'essentiel de ses revenus si l'une de ses belles-filles se mariait, a dressé une vipère des marais à passer par la bouche d'aération, à descendre le long du faux cordon de sonnette jusqu'au lit scellé au sol, puis à revenir à un sifflement et à du lait.",
  "obj": {
   "bed": {
    "l": "Lit scellé",
    "t": "Le lit vissé au plancher",
    "d": "Le lit est fixé aux lattes du plancher et ne peut bouger d'un pouce. Pourquoi fixer un lit, sinon pour que ce qui se produit au-dessus trouve toujours le dormeur exactement à la même place ?"
   },
   "rope": {
    "l": "Cordon de sonnette",
    "t": "Le faux cordon de sonnette",
    "d": "Un cordon de sonnette pend juste au-dessus de l'oreiller, mais son fil est coupé et noué à un crochet : il ne sonne nulle part. Une corde qui ne relie aucune cloche. Un pont, peut-être, mais d'où à où ?"
   },
   "vent": {
    "l": "Bouche d'aération",
    "t": "La bouche d'aération",
    "d": "Une petite bouche d'aération ne s'ouvre pas sur l'air du dehors, mais directement sur la pièce voisine, celle du docteur Roylott. Elle n'a été percée que récemment, en même temps que le lit était fixé et le cordon suspendu."
   },
   "door": {
    "l": "Porte verrouillée",
    "t": "Le témoignage d'Helen",
    "d": "Julia est morte ici, enfermée au verrou, les volets barrés. Les nuits précédentes, Helen avait entendu un sifflement bas et un faible tintement métallique dans le noir. Dernières paroles de Julia : « le ruban moucheté ». Une bande de bohémiens campe près du domaine."
   },
   "safe": {
    "l": "Coffre de Roylott",
    "t": "Le coffre-fort",
    "d": "Dans le bureau de Roylott se dresse un grand coffre de fer, rayé autour du couvercle, percé de trous d'aération. Étrange meuble pour un médecin revenu des Indes avec un goût pour les bêtes indiennes."
   },
   "bowl": {
    "l": "Soucoupe de lait",
    "t": "Soucoupe de lait et laisse à chien",
    "d": "Une soucoupe de lait par terre, dans une maison sans chat, à côté d'une laisse à chien nouée en un petit nœud coulant. Du lait et un sifflement : on récompense une créature qui vient quand on l'appelle. Quelle créature boit du lait et redoute le fouet ?"
   }
  },
  "q": {
   "who": {
    "q": "Qui est derrière la mort de Julia, et la menace qui pèse sur Helen ?",
    "o": [
     "Le docteur Grimesby Roylott, leur beau-père",
     "M. Armitage, le fiancé d'Helen",
     "Les bohémiens campés sur le domaine",
     "Le cœur fragile de Julia",
     "La gouvernante"
    ],
    "h": "Demandez-vous qui perd de l'argent si les sœurs se marient, et qui habite à côté d'une bouche d'aération."
   },
   "how": {
    "q": "Comment la mort a-t-elle été donnée dans une chambre verrouillée ?",
    "o": [
     "Une vipère des marais dressée, envoyée par la bouche d'aération, le long du faux cordon jusqu'au lit scellé, puis rappelée par un sifflement",
     "Une fléchette empoisonnée par la fenêtre barrée",
     "Du chloroforme par le trou de la serrure",
     "Une lame glissée à travers les volets par un bohémien",
     "La simple frayeur lui a arrêté le cœur"
    ],
    "h": "Trois accessoires étranges, chacun absurde à lui seul. Quel chemin dessinent-ils ensemble ?"
   }
  },
  "rec": [
   "Le docteur Roylott ramène en Angleterre une vipère des marais indienne mortelle, la garde dans son coffre de fer et la dresse à revenir au sifflement pour sa soucoupe de lait.",
   "Tard dans la nuit, il laisse sortir le serpent par la bouche d'aération qui relie sa chambre à la chambre voisine.",
   "Le serpent glisse le long du faux cordon de sonnette, échelle toute faite, jusqu'au lit scellé au plancher.",
   "Il mord la dormeuse ; le venin ne laisse presque aucune trace. Julia sort en titubant, murmurant un ruban moucheté. Le sifflement rappelle le serpent.",
   "Holmes et Watson attendent dans l'obscurité ; au sifflement, Holmes frappe le serpent de sa canne. La bête se retourne contre son maître, et Roylott est pris à son propre piège."
  ]
 },
 "inv": {
  "n": "L'Homme invisible",
  "au": "G. K. Chesterton, 1911",
  "dn": "Le père Brown",
  "dd": "un petit prêtre discret qui étudie la façon dont les gens voient réellement.",
  "intro": [
   "Londres. Deux hommes aiment la même femme : un petit homme intelligent, propriétaire d'un appartement au-dessus d'une rue passante, et un rival robuste qui a toujours eu le dessous. Le petit homme reçoit des lettres de menaces d'une écriture élégante, signées d'une seule lettre, et s'enferme chez lui. Sa seule entrée est surveillée depuis la rue par quatre honnêtes gens.",
   "Dans l'après-midi, on demande à chacun des guetteurs si quelqu'un est entré. Tous répondent, sans l'ombre d'un doute, que personne n'est entré — ajoutant seulement que c'était un après-midi ordinaire, « rien que de très habituel ». Pourtant l'appartement contient du sang frais et personne du tout. Le père Brown écoute moins ce qu'ils disent que la façon dont ils le disent."
  ],
  "premise": "Crime impossible : un meurtrier qui est entré dans un immeuble surveillé et en est sorti sans être vu de quatre guetteurs.",
  "sum": "La solution du père Brown : Welborne s'était déguisé en facteur. Un facteur est si ordinaire que les témoins ont oublié de le compter. Il a tué Smythe, glissé le corps dans sa sacoche postale et l'a emporté sous le nez des guetteurs.",
  "obj": {
   "door": {
    "l": "Entrée de l'immeuble",
    "t": "L'unique accès",
    "d": "L'unique entrée de l'immeuble de Smythe. Quatre guetteurs l'ont gardée sous leurs yeux tout l'après-midi. S'ils ont raison, le meurtrier n'est jamais entré ni sorti, donc il n'y a pas eu de meurtrier. Et pourtant, il y a du sang."
   },
   "cop": {
    "l": "L'agent",
    "t": "L'agent de police",
    "d": "« Pas une âme n'est passée devant moi, monsieur. Je l'aurais vu. Rien que les livraisons habituelles, comme chaque après-midi. » Il le dit sans hésiter, et sans y réfléchir."
   },
   "vend": {
    "l": "Marchand de marrons",
    "t": "Le marchand de marrons",
    "d": "« Personne, monsieur. Je suis là depuis quatre heures et je le jurerais. Rien d'inhabituel du tout. » Un homme qui remarque les clients, pas le décor."
   },
   "note": {
    "l": "Lettre de menace",
    "t": "La menace",
    "d": "« Si vous ne renoncez pas à Laura Hope, je vous tuerai. » Signé « W. » d'une écriture ample et assurée. Welborne est le rival amoureux. L'auteur croyait manifestement pouvoir atteindre Smythe malgré les guetteurs."
   },
   "blood": {
    "l": "Sang sur le trottoir",
    "t": "Du sang sur le seuil",
    "d": "De grosses gouttes de sang sur le trottoir, de la porte jusqu'au bord de la chaussée, où elles s'arrêtent. Quelque chose qui gouttait a été emporté au vu de tous et emmené en voiture."
   },
   "sack": {
    "l": "Sacoche postale",
    "t": "La sacoche du facteur",
    "d": "Une sacoche postale en toile, abandonnée près des marches : lourde, volumineuse, le fond sombrement taché. Beaucoup trop longue et pesante pour le courrier d'un après-midi, mais de la bonne taille pour un homme de petite stature."
   }
  },
  "q": {
   "who": {
    "q": "Qui a tué Isidore Smythe ?",
    "o": [
     "Welborne, son rival en amour",
     "Laura Hope, la femme qu'ils aimaient tous deux",
     "L'agent posté à la porte",
     "Le marchand de marrons",
     "Le valet de Smythe"
    ],
    "h": "Quatre témoins honnêtes ne peuvent pas tous mentir. Pensez à quelqu'un qu'ils n'ont jamais compté comme une personne."
   },
   "how": {
    "q": "Comment le meurtrier est-il entré et sorti sous quatre paires d'yeux ?",
    "o": [
     "Il est entré et sorti en uniforme de facteur, emportant le corps dans sa sacoche",
     "Par les toits et l'escalier de secours",
     "Il s'est caché à l'intérieur jusqu'au départ des guetteurs",
     "Smythe n'a jamais été tué : il a tout mis en scène",
     "Par la trappe à charbon de la cave"
    ],
    "h": "Les mots des guetteurs sont exacts ; leurs omissions aussi. Quel visiteur est si régulier qu'il en devient invisible ?"
   }
  },
  "rec": [
   "Welborne, fou de jalousie, envoie des menaces à Smythe. Smythe se barricade dans son appartement ; quatre guetteurs prennent position devant l'unique porte.",
   "À son heure habituelle, il apparaît en uniforme et casquette de facteur, le seul costume que personne ne regarde jamais.",
   "Il passe tout droit devant l'agent et le marchand de marrons. Un facteur fait partie du décor, ce n'est pas une personne. « Personne » n'est entré.",
   "En haut, il tue Smythe et fourre le petit homme dans sa sacoche postale.",
   "Il ressort d'un pas tranquille, la sacoche sur l'épaule, devant tous les regards, et personne ne voit rien."
  ]
 },
 "dog": {
  "n": "L'Oracle du chien",
  "au": "G. K. Chesterton, 1923",
  "dn": "Le père Brown",
  "dd": "un petit prêtre discret qui se moque des fantômes et observe les animaux.",
  "intro": [
   "Une maison de vacances au bord de la mer. Le colonel Druce descend vers le pavillon du jardin, sur la plage, vers quatre heures et quart, et on le retrouve mort à cinq heures moins dix, transpercé par une lame fine et acérée. Un groupe est resté assis sur la pelouse tout ce temps, avec l'unique sentier menant au pavillon en pleine vue, et l'on ne retrouve aucune arme.",
   "Dans la maison, on murmure qu'il s'agit d'une malédiction. Le père Brown n'en croit rien et remarque quelque chose de plus modeste : le chien venu avec les invités ne cesse de trottiner jusqu'au bord de l'eau, de remuer la queue et d'aboyer contre les vagues — sans peur, sans grogner, attendant simplement quelque chose qui ne vient pas."
  ],
  "premise": "Crime impossible : un meurtre dans un pavillon surveillé de l'extérieur, l'arme ayant disparu.",
  "sum": "La solution du père Brown : Trainor a tué le colonel dans le pavillon avec une canne-épée avant le début de la surveillance, puis a jeté la lame à la mer comme un bâton pour son chien. Le comportement du chien l'a trahi : il attendait que le « bâton » lui soit rapporté.",
  "obj": {
   "body": {
    "l": "Colonel Druce",
    "t": "Le colonel",
    "d": "Le colonel Druce gît dans le pavillon, transpercé d'un seul coup par une lame étroite et très aiguisée, une épée mince et non un couteau. Aucune arme dans le pavillon ni sur le sentier."
   },
   "dog": {
    "l": "Le chien",
    "t": "Le chien au bord de l'eau",
    "d": "Le chien se tient au bord de l'eau, la queue frétillante, aboyant vers le large. Il n'a pas peur : il attend, comme un chien attend quand on a lancé un bâton qui n'est pas revenu. Son maître est le secrétaire du colonel, Trainor."
   },
   "gate": {
    "l": "L'unique sentier",
    "t": "Le sentier surveillé",
    "d": "Le colonel s'est rendu au pavillon vers 16 h 15. À 16 h 30, toute la compagnie était assise sur la pelouse, le sentier en pleine vue. Nul n'y est entré ensuite. Le corps a été trouvé à 16 h 50. Tout s'est donc joué dans ces quinze minutes."
   },
   "sheath": {
    "l": "Fourreau vide",
    "t": "Le fourreau de canne-épée vide",
    "d": "Derrière le banc gît le fourreau d'une canne, vide, au pommeau d'argent orné de l'initiale « T ». Une canne-épée : une canne qui dissimule une lame mince et lourde. La lame reste introuvable."
   },
   "will": {
    "l": "Testament du colonel",
    "t": "Le testament du colonel",
    "d": "Le colonel avait récemment refusé d'avancer de l'argent à son secrétaire Trainor, qui lui doit de l'argent, et qui est bénéficiaire du testament. Trainor est aussi le maître du chien, et le chien rapporte tout ce qu'on jette à la mer."
   },
   "prints": {
    "l": "Empreintes dans le sable",
    "t": "Traces dans le sable",
    "d": "Les bottes du colonel mènent au pavillon. Au bord de l'eau : une profonde éraflure, une large entaille dans le sable comme si quelqu'un avait lancé un objet long et mince, et une piste d'empreintes de pattes excitées filant dans les vagues."
   }
  },
  "q": {
   "who": {
    "q": "Qui a tué le colonel Druce ?",
    "o": [
     "Trainor, son secrétaire",
     "Mme Hale, la gouvernante",
     "M. Pike, le jardinier",
     "Le docteur Marsh, médecin de la famille",
     "Le capitaine Lowe, un vieux rival"
    ],
    "h": "Pesez mobile et occasion : qui y gagnait, qui possède le chien, et qui était seul avec le colonel avant le début de la surveillance ?"
   },
   "how": {
    "q": "Où l'arme du crime est-elle passée ?",
    "o": [
     "Une canne-épée jetée à la mer comme un bâton pour le chien",
     "Cachée dans le toit du pavillon",
     "Emportée sous un manteau",
     "Enterrée dans le sable près du sentier",
     "Il n'y avait pas d'arme : il est tombé sur un rocher"
    ],
    "h": "Le chien n'a peur de rien. Demandez-vous ce qu'un chien croit faire lorsqu'il fixe la mer."
   }
  },
  "rec": [
   "Trainor, le secrétaire du colonel, est criblé de dettes. Avant que la compagnie ne se rassemble, il accompagne le colonel au pavillon, une canne-épée à la main.",
   "À l'intérieur, hors de vue de la pelouse, il transperce le colonel de la lame cachée.",
   "Un meurtrier cacherait la lame. Trainor fait plus malin : sur la plage, il la lance au large, exactement comme on jette un bâton à un chien.",
   "Le chien bondit dans les vagues après son « bâton ». Mais le lourd acier coule, et le fidèle chien revient au rivage, aboyant vers l'eau, attendant.",
   "La compagnie arrive : un sentier, un corps, pas d'arme, et un chien qui désigne la mer. Le père Brown a résolu un miracle grâce à la queue frétillante d'un chien."
  ]
 },
 "sword": {
  "n": "Le Signe de l'épée brisée",
  "au": "G. K. Chesterton, 1911",
  "dn": "Le père Brown",
  "dd": "un petit prêtre discret qui demande où un homme sage cache une feuille.",
  "intro": [
   "Entre deux armées s'étendent un champ de bataille et une petite chapelle. Le général Arthur St. Clare, héros de la nation, pend à un arbre, son propre sabre brisé autour du cou, et l'ennemi s'en vante. Tous les journaux le célèbrent comme un martyr ; chaque écolier apprendra son nom.",
   "Mais les vieux soldats qui ont vu le corps disent qu'il était mort avant la corde. Et sur le terrain même où il gisait, on a ordonné une charge insensée qui n'a gagné aucune position et coûté des centaines de vies. Le père Brown ne pose qu'une question : où un homme sage cache-t-il une feuille ?"
  ],
  "premise": "Crime impossible : un général tué sans témoin au milieu d'une armée, et un héros qui n'en est peut-être pas un.",
  "sum": "La solution du père Brown : St. Clare était un traître. Le major Murray l'a découvert et l'a tué dans un duel secret où l'épée s'est brisée. Pour dissimuler ce corps unique, il a ordonné sur place une charge insensée, l'enterrant parmi des centaines d'autres, puis a mis en scène la « pendaison par l'ennemi ».",
  "obj": {
   "hang": {
    "l": "Le général pendu",
    "t": "Le général pendu",
    "d": "St. Clare est pendu, son épée brisée au bout d'une cordelette autour du cou, la lame cassée net. L'ennemi se vante de l'avoir pendu. Pourtant ses blessures sont antérieures à la corde : il a été tué avant d'être pendu."
   },
   "tip": {
    "l": "Pointe de lame brisée",
    "t": "La pointe manquante",
    "d": "Une pointe de lame brisée, trouvée fichée dans une plaie. Elle s'ajuste exactement à l'épée brisée de St. Clare. Il a été transpercé par une lame qui s'est rompue dans le combat : un duel à bout portant, non une blessure de bataille."
   },
   "heap": {
    "l": "Tas de morts",
    "t": "Le grand charnier",
    "d": "Des centaines d'hommes sont tombés lors d'une charge ordonnée sur ce terrain même, sans qu'aucune position ait été gagnée. Absurde, à moins que le but n'ait pas été de gagner du terrain, mais de couvrir une chose. Où un homme sage cache-t-il une feuille ? Dans une forêt."
   },
   "ledger": {
    "l": "Registre de l'aumônier",
    "t": "Le registre de l'aumônier",
    "d": "Le registre des inhumations énumère les morts de la charge, et un nom de plus, inscrit avant le début de l'attaque : St. Clare, signé par le major Murray. L'ordre de la charge inutile porte aussi le sceau de Murray."
   },
   "letter": {
    "l": "Lettre déchirée",
    "t": "Lettre à l'ennemi",
    "d": "Une lettre à demi brûlée, de la main même de St. Clare, offrant à l'ennemi les positions de l'armée contre de l'or. Le sceau était rompu : quelqu'un l'a lue et a su, avant tout autre, que le héros de la nation était un traître."
   }
  },
  "q": {
   "who": {
    "q": "Qui a tué le général St. Clare ?",
    "o": [
     "Le major Murray, officier loyal qui avait découvert la trahison",
     "Le commandant ennemi",
     "St. Clare lui-même",
     "L'aumônier des armées",
     "Un déserteur des rangs"
    ],
    "h": "L'ennemi avait besoin de St. Clare vivant : c'était son agent. Qui a appris la vérité le premier, et de qui les ordres emplissent le registre ?"
   },
   "how": {
    "q": "Comment la mort du général a-t-elle été dissimulée ?",
    "o": [
     "Tué en duel ; le corps caché parmi des centaines de victimes d'une charge feinte et inutile",
     "Empoisonné au dîner et pendu par l'ennemi à l'aube",
     "Abattu par un tireur d'élite pendant la bataille",
     "Enterré discrètement dans la crypte de la chapelle",
     "Il n'est jamais mort : le « corps » est un mannequin"
    ],
    "h": "Comptez les corps sur le terrain et demandez-vous pourquoi quelqu'un ordonnerait une charge qui ne gagne rien."
   }
  },
  "rec": [
   "Le major Murray découvre une lettre prouvant que le général St. Clare, idole de la nation, vend l'armée à l'ennemi.",
   "Il affronte le général à l'aube. Dans le duel, l'épée de St. Clare se brise, et la botte de Murray le tue. La pointe reste dans la plaie.",
   "Un seul corps pose problème. Pour le cacher, Murray ordonne une charge sanglante et absurde sur ce lieu même, une bataille où un meurtre passera inaperçu.",
   "Des centaines d'hommes tombent. Parmi eux gît un corps de plus que personne ne compte : une feuille dans une forêt.",
   "Plus tard, le corps est exhibé comme une pendaison de l'ennemi, l'épée brisée au cou. Le pays pleure son héros, et le secret du traître est enterré à jamais."
  ]
 },
 "cell": {
  "n": "Le Problème de la cellule 13",
  "au": "Jacques Futrelle, 1905",
  "dn": "Prof. Van Dusen",
  "dd": "« la Machine à penser », qui parie de pouvoir s'évader de n'importe quelle cellule par son seul cerveau.",
  "intro": [
   "La prison de Chisholm. Le professeur Augustus S. F. X. Van Dusen — la Machine à penser — parie avec deux collègues sceptiques qu'en une semaine il sortira de la cellule 13 : barreaux d'acier, murs de pierre, un gardien dans le couloir jour et nuit. Il ne doit emporter aucun outil, ni recevoir aucune aide extérieure dont on ait connaissance.",
   "Il ne demande que trois choses : une boîte de poudre dentifrice, deux billets de cinq dollars, et que l'on cire ses chaussures. Le directeur éclate de rire. Cette fois, le crime impossible est une évasion, et vous devez découvrir comment elle fut préparée — et qui, dehors, était prêt à y prendre part."
  ],
  "premise": "Évasion impossible : un homme s'évanouit de la cellule la mieux gardée de la prison, sans aucun outil.",
  "sum": "Van Dusen a écrit avec de la pâte de poudre dentifrice sur les billets, les a attachés à des rats avec un fil de lacet, et a mis son ami journaliste en mouvement à l'extérieur. Dans la confusion, il a quitté la cellule dans le chariot à linge et s'est présenté au bureau du directeur à l'heure dite.",
  "obj": {
   "tin": {
    "l": "Poudre dentifrice",
    "t": "Poudre dentifrice",
    "d": "La boîte de poudre dentifrice du professeur, l'une des trois seules choses qu'il ait demandées. Mêlée d'un peu d'eau, elle donne une pâte pâle bien visible sur un papier sombre. Une encre toute prête."
   },
   "bill": {
    "l": "Billets de cinq dollars",
    "t": "Deux billets de cinq dollars",
    "d": "Des billets portant au dos une écriture pâle et fine : une prière à celui qui les trouvera de porter le message à un journaliste. L'argent pousse les gens à lire, et à remettre, ce qu'ils trouvent."
   },
   "drain": {
    "l": "Bonde du sol",
    "t": "Le tuyau d'égout",
    "d": "Un conduit mène à l'égout. Chaque nuit, des rats en remontent. Un fil défait d'un lacet de soulier suffirait à attacher un message à un rat ; un rat est un coursier qui n'a besoin ni de clef ni de la permission d'un gardien."
   },
   "grate": {
    "l": "Fenêtre haute",
    "t": "L'étroite fenêtre",
    "d": "Une minuscule fenêtre grillagée, haut dans le mur, donnant sur une cour à pic. Aucun homme ne peut s'en échapper, mais la lumière, les sons et les objets lancés y passent. Elle permet au professeur d'observer les habitudes de la cour."
   },
   "cart": {
    "l": "Chariot à linge",
    "t": "Le chariot à linge",
    "d": "Le chariot à linge de la prison passe devant la porte de la cellule à la même heure chaque nuit. Le gardien ne contrôle le linge qu'à la grille. C'est un trou mobile dans la prison, pour qui en connaît l'horaire."
   },
   "bars": {
    "l": "Porte de la cellule",
    "t": "Le directeur",
    "d": "« Des barreaux d'acier, une double serrure, un gardien dans le couloir jour et nuit. Rien ne peut se passer dans la cellule 13 sans que je l'apprenne. » Le directeur est fier, et certain que le problème est insoluble de l'intérieur."
   }
  },
  "q": {
   "who": {
    "q": "Qui est le cerveau de l'évasion ?",
    "o": [
     "Le professeur Van Dusen lui-même, avec un journaliste à l'extérieur",
     "Le directeur, secrètement corrompu",
     "Un gardien nommé Cunningham, agissant seul",
     "Un autre détenu de la cellule 12",
     "Personne : la prison a simplement failli"
    ],
    "h": "Le seul à vraiment vouloir sortir a aussi fixé les règles du pari. Qui n'avait besoin que de son esprit et d'un complice dehors ?"
   },
   "how": {
    "q": "Comment le professeur est-il sorti ?",
    "o": [
     "Des messages en pâte pâle sur des billets, emportés par des rats ; une diversion du journaliste ; puis la sortie dans le chariot à linge",
     "Il a scié les barreaux avec des outils cachés",
     "Il a corrompu un gardien avec les billets",
     "Il a creusé sous le mur",
     "Il a crocheté la serrure avec un lacet"
    ],
    "h": "Il n'a demandé que trois choses. Que peut faire chacune d'elles, et quelle est la seule voie que nul ne garde ?"
   }
  },
  "rec": [
   "Van Dusen ne demande que de la poudre dentifrice, deux billets de cinq dollars et des souliers cirés. Puis il s'assied et réfléchit, et se met à écrire sur les billets avec de la pâte.",
   "Avec le fil de ses lacets, il attache chaque message à un rat du tuyau d'égout et l'envoie dans l'obscurité.",
   "Des passants trouvent les billets : « Portez ceci au journal. » Un journaliste arrive ; le directeur découvre de mystérieux messages dans la cour et commence à soupçonner son propre personnel.",
   "La nuit convenue, le journaliste crée une diversion à l'extérieur. Le gardien détourne le regard ; la cellule est ouverte ; le professeur se glisse dans le chariot à linge.",
   "À l'heure dite, le professeur entre d'un pas tranquille dans le bureau du directeur, le sourire aux lèvres. Ni outil, ni clef : seulement un cerveau, et un peu de poudre dentifrice."
  ]
 },
 "coffins": {
  "n": "Les Trois Cercueils (L'Homme creux)",
  "au": "John Dickson Carr, 1935",
  "dn": "Dr Gideon Fell",
  "dd": "un vaste et jovial érudit qui donna jadis une conférence sur tous les stratagèmes possibles de la chambre close.",
  "intro": [
   "Cagliostro Street, Londres, par une nuit de neige. Un professeur reçoit un visiteur masqué dans son bureau du dernier étage. Un coup de feu retentit ; des témoins font irruption et trouvent le professeur mourant — et personne d'autre. La porte n'avait qu'un accès surveillé, la fenêtre donne sur deux étages de neige fraîche, intacte.",
   "Quelques minutes plus tard, un peu plus loin dans la même rue enneigée, un second homme est retrouvé abattu. Le docteur Fell, qui donna jadis une conférence sur toutes les manières possibles de s'échapper d'une pièce close, annonce que ce n'est aucune d'elles — et que les derniers souffles du mourant choisissaient leurs mots avec grand soin."
  ],
  "premise": "Crime impossible : un tueur masqué s'évanouit d'un cabinet verrouillé ; la neige du dehors est intacte.",
  "sum": "La solution du docteur Fell : il n'y avait pas de second homme. Grimaud, portant masque et manteau, est entré et a « disparu » en brûlant le déguisement, a tué son frère dans la rue pour se forger un alibi, a été mortellement blessé, puis est revenu simuler l'attaque d'un « visiteur », le pistolet et le miroir créant l'illusion.",
  "obj": {
   "mirror": {
    "l": "Grand miroir",
    "t": "Le miroir déplacé",
    "d": "Un grand miroir se tient dans une position insolite, incliné vers la porte. Des marques de fil de fer sur le cadre. Un miroir peut dédoubler un homme, ou projeter une silhouette dans une pièce où personne ne se tient."
   },
   "fire": {
    "l": "Cheminée",
    "t": "Cendres d'un déguisement",
    "d": "Dans l'âtre : l'armature en fil de fer d'un masque et les cendres d'un lourd manteau, brûlés dans la pièce fermée. Le « visiteur » n'est jamais parti, mais son déguisement non plus. Quelqu'un l'a détruit de l'intérieur."
   },
   "win": {
    "l": "Fenêtre",
    "t": "Neige intacte",
    "d": "La neige fraîche s'étend sans une trace sous la fenêtre, deux étages plus bas. Pas de marques d'échelle, pas d'empreintes. Nul n'est entré ni sorti par là : l'« évasion » doit s'expliquer à l'intérieur de la pièce."
   },
   "clock": {
    "l": "Pendule de cheminée",
    "t": "Deux crimes, une heure",
    "d": "Des témoins situent le visiteur masqué dans le cabinet au moment où Frey était tué dans la rue, à quelques minutes de course. Un homme ne peut être à deux endroits à la fois, sauf si deux crimes ont été fabriqués pour n'en paraître qu'un."
   },
   "gun": {
    "l": "Revolver",
    "t": "Le revolver",
    "d": "Une seule chambre tirée. La balle est dans le plâtre du plafond, pas dans Grimaud. Sa blessure est un coup de couteau, non une balle. Le coup de feu n'a été tiré que pour être entendu, afin de faire accourir les témoins."
   },
   "note": {
    "l": "Dernières paroles",
    "t": "Dernières paroles",
    "d": "Les derniers souffles de Grimaud, rapportés par les témoins : il n'a jamais nommé le visiteur. Il a parlé de son frère, et il a insisté que nul autre n'était entré dans la pièce. Un mourant qui protège son propre plan."
   }
  },
  "q": {
   "who": {
    "q": "Qui est derrière les crimes « impossibles » ?",
    "o": [
     "Le professeur Charles Grimaud lui-même, qui a inventé le visiteur masqué",
     "Pierre Fley, le visiteur masqué",
     "Frey, le frère, encore en vie et déguisé",
     "Rampole, l'invité américain",
     "La gouvernante"
    ],
    "h": "Si le visiteur n'est jamais parti parce qu'il n'est jamais entré, demandez-vous à qui profitent deux crimes simultanés et un alibi inattaquable."
   },
   "how": {
    "q": "Comment le « visiteur disparu » a-t-il été fabriqué ?",
    "o": [
     "Grimaud a mis en scène un visiteur masqué, brûlé le déguisement, tué son frère dans la rue pour s'offrir un alibi, puis est revenu mortellement blessé et s'est enfermé",
     "Un tueur est descendu le long du mur sans laisser d'empreintes",
     "Un passage secret derrière la bibliothèque",
     "Il a tiré par la fenêtre depuis la rue",
     "Le tueur s'est caché dans la cheminée"
    ],
    "h": "Un masque peut être porté par l'homme même qu'on retrouvera plus tard « attaqué ». À qui appartiennent les cendres de l'âtre ?"
   }
  },
  "rec": [
   "Le professeur Grimaud machine un alibi. Vêtu d'un masque et d'un lourd manteau, il laisse des témoins voir un « mystérieux visiteur » entrer dans la maison et monter à son cabinet.",
   "Seul dans le cabinet, il brûle le déguisement dans la cheminée, puis se glisse discrètement dans la rue enneigée pour retrouver son frère Frey.",
   "Dans la rue, Grimaud abat son frère Frey, mais est poignardé à mort dans la lutte. Il lui faut maintenant rentrer.",
   "Mourant, il se traîne jusqu'au cabinet, verrouille la porte, tire dans le plafond et incline le miroir pour que les témoins voient une seconde silhouette.",
   "La porte est enfoncée : un mourant, des cendres, un pistolet fumant, un miroir, et pas de tueur. Il n'y en a jamais eu. Le docteur Fell clôt sa conférence sur les chambres closes."
  ]
 },
 "yellow": {
  "n": "Le Mystère de la chambre jaune",
  "au": "Gaston Leroux, 1907",
  "dn": "Joseph Rouletabille",
  "dd": "un reporter de dix-huit ans qui ne se fie qu'au « bon bout de la raison ».",
  "intro": [
   "Le château du Glandier. Une jeune femme s'enferme à clef et au verrou dans la Chambre Jaune, contiguë au laboratoire de son père. Dans la nuit, des cris et des coups de feu ; on enfonce la porte et on la trouve gravement blessée sur le sol. La pièce est vide. La fenêtre est munie de barreaux et quatre hommes se tenaient dans le couloir.",
   "Le médecin qui l'examine fait une curieuse remarque sur l'âge de sa blessure à la tête, et un célèbre policier est arrivé au château cette nuit même. Les journaux crient au « fantôme ! ». Le jeune Rouletabille ne se fie qu'au « bon bout de la raison » — et à l'ordre dans lequel les choses se sont produites."
  ],
  "premise": "Crime impossible : une femme blessée dans une chambre verrouillée, sans agresseur et sans issue.",
  "sum": "La solution de Rouletabille : Mathilde avait été blessée des heures plus tôt, dans le laboratoire, par Larsan, son ancien mari secret. La nuit, seule dans la chambre close, elle a tiré sur un agresseur de cauchemar. Le vrai coupable se trouvait parmi les sauveteurs.",
  "obj": {
   "door": {
    "l": "Porte verrouillée",
    "t": "La porte verrouillée",
    "d": "Fermée au verrou et à clef de l'intérieur. Quatre hommes l'ont enfoncée : le professeur, son domestique, le garde-chasse, et l'inspecteur Larsan, arrivé au château ce soir-là. Quatre hommes se tenaient entre la chambre et le monde."
   },
   "win": {
    "l": "Fenêtre grillagée",
    "t": "Barreaux et volets",
    "d": "Les barreaux de fer de la fenêtre sont intacts et les volets étaient fermés de l'intérieur. Rien de plus gros qu'un chat n'aurait pu passer. L'agresseur n'est pas parti par là, à supposer qu'il y ait eu un agresseur dans la pièce."
   },
   "hole": {
    "l": "Trou de balle",
    "t": "Balle dans le plafond",
    "d": "Une balle logée haut dans le plafond. Elle monte en pente raide depuis le côté du lit, et non depuis la porte ou la fenêtre. Elle a été tirée par quelqu'un de couché, visant une forme qui n'était pas là."
   },
   "revolver": {
    "l": "Revolver",
    "t": "Le revolver de Mathilde",
    "d": "Le revolver sur le sol est le sien, pris dans le tiroir de chevet. Un seul coup tiré. Des traces de poudre sur la manche de sa chemise de nuit. C'est la jeune femme elle-même qui a tiré, sur quelque chose qu'elle croyait voir."
   },
   "report": {
    "l": "Rapport du médecin",
    "t": "Le rapport du médecin",
    "d": "La blessure à la tête de Mathilde était déjà enflée et séchée : elle a été infligée des heures plus tôt, en plein jour, probablement dans le laboratoire. Pas dans la nuit, dans la chambre. Deux événements distincts ont été comprimés en un seul."
   },
   "diary": {
    "l": "Journal de Mathilde",
    "t": "Le secret de Mathilde",
    "d": "Une lettre cachée : Mathilde avait jadis épousé en secret un homme devenu plus tard policier sous un autre nom. Elle redoutait son retour et n'en a parlé à personne, pas même à son père. La signature est « F. Larsan »."
   }
  },
  "q": {
   "who": {
    "q": "Qui a attaqué Mathilde Stangerson ?",
    "o": [
     "Frédéric Larsan, son ancien mari et l'inspecteur",
     "Le professeur Stangerson, son père",
     "Robert Darzac, son fiancé",
     "Le garde-chasse",
     "Un fantôme invisible, « la Bête »"
    ],
    "h": "Qui connaissait son vieux secret, se trouvait dans le château, et se tenait parmi les hommes qui ont enfoncé la porte ?"
   },
   "how": {
    "q": "Comment une femme blessée peut-elle être seule dans une chambre verrouillée ?",
    "o": [
     "Elle avait été frappée plus tôt dans le laboratoire ; la nuit, elle a tiré sur un agresseur imaginaire dans un cauchemar",
     "Un homme s'était caché sous le lit et s'est échappé dans la confusion",
     "Elle a été abattue à travers les barreaux de la fenêtre",
     "Une trappe secrète sous le tapis",
     "Le professeur a tout mis en scène"
    ],
    "h": "Comparez l'âge de la blessure et l'heure du coup de feu. Qui se trouvait exactement dans la pièce quand les coups ont retenti ?"
   }
  },
  "rec": [
   "L'après-midi, dans le laboratoire, Mathilde est agressée et frappée à la tête par Frédéric Larsan, son premier mari secret, devenu policier.",
   "Craignant d'être démasquée, Mathilde n'en dit rien. Blessée et fiévreuse, elle gagne la Chambre Jaune cette nuit-là, ferme la porte à clef et la verrouille de l'intérieur.",
   "Dans sa fièvre, elle rêve du retour de son agresseur. Elle se réveille en hurlant, saisit son revolver et tire sur la forme de son cauchemar : la balle se perd dans le plafond.",
   "Les hommes enfoncent la porte. La chambre ne contient que la blessée, et l'un de ses sauveteurs est le vrai coupable : Larsan lui-même.",
   "Rouletabille compare la blessure ancienne et le coup de feu récent, et le fantôme se dissipe : nul n'a jamais été dans la chambre, sauf l'homme qui se tenait dehors."
  ]
 },
 "none": {
  "n": "Et il n'en resta plus aucun",
  "au": "Agatha Christie, 1939",
  "dn": "L'inspecteur Maine",
  "dd": "un inspecteur de Scotland Yard qui arrive sur l'île une fois que la mort a cessé de frapper.",
  "intro": [
   "L'île du Soldat, au large des côtes du Devon. Dix inconnus — un juge, un médecin, une gouvernante, un soldat de fortune et d'autres — sont invités dans une maison isolée sur le rocher. Au dîner, un disque de gramophone accuse chacun d'eux, nommément, d'une mort que la loi n'a jamais punie.",
   "Puis ils se mettent à mourir, l'un après l'autre, selon une comptine encadrée dans chaque chambre. Une fouille prouve que personne d'autre n'est sur l'île, et une tempête les a coupés du monde. Dix, neuf, huit… et à chaque mort, un petit soldat de porcelaine disparaît de la cheminée."
  ],
  "premise": "Crime impossible : dix invités meurent sur une île isolée, et nul étranger ne peut être le tueur.",
  "sum": "Le tueur était le juge Wargrave, qui a simulé sa propre mort avec l'aide du docteur Armstrong, tué les autres alors qu'on le croyait mort, et enfin s'est tiré une balle avec un revolver relié à un cordon élastique pour que l'affaire reste un mystère insoluble.",
  "obj": {
   "rhyme": {
    "l": "Comptine encadrée",
    "t": "La comptine",
    "d": "Une comptine encadrée décompte dix petits soldats jusqu'à zéro, chaque couplet s'achevant sur un sort différent. Chaque mort sur l'île suit exactement son couplet. Le tueur l'a étudiée avec une précision de juriste."
   },
   "figs": {
    "l": "Soldats de porcelaine",
    "t": "Les figurines de soldats",
    "d": "Une rangée de soldats de porcelaine sur la cheminée. Il en disparaît un après chaque mort. Quelqu'un les retire, à la main, au cœur de la nuit, donc l'un des survivants."
   },
   "gram": {
    "l": "Phonographe",
    "t": "Le disque du phonographe",
    "d": "Un disque nomme chaque invité et son crime impuni. L'accusateur connaît dossiers, procès et secrets. Le locuteur se fait appeler « U. N. Owen », une plaisanterie qui se lit « inconnu »."
   },
   "body": {
    "l": "Le corps du juge",
    "t": "La « mort » du juge",
    "d": "Le juge Wargrave gît, une balle entre les yeux, de la laine rouge et un rideau près de lui. Le docteur Armstrong l'a examiné dans un mauvais éclairage, l'a déclaré mort, et fut le suivant à disparaître."
   },
   "gun": {
    "l": "Revolver",
    "t": "Revolver et cordon élastique",
    "d": "Un revolver, et un solide cordon élastique noué à la poignée de la porte. Le cordon peut arracher l'arme de la main d'un homme qui vient de se tirer dessus, et la déposer là où une main « extérieure » aurait dû la jeter."
   },
   "map": {
    "l": "Carte de l'île",
    "t": "Il n'y a personne d'autre",
    "d": "Les invités ont fouillé chaque grotte et chaque recoin de l'île. Pas de traces, pas de cachettes, pas d'onzième personne. Le tueur est l'un des dix, et chaque mort réduit le nombre des suspects."
   }
  },
  "q": {
   "who": {
    "q": "Qui est U. N. Owen ?",
    "o": [
     "Le juge Wargrave, qui a simulé sa mort",
     "Le docteur Armstrong",
     "Vera Claythorne",
     "Philip Lombard",
     "Un onzième homme caché sur l'île"
    ],
    "h": "L'île a été fouillée. Songez à qui pourrait « mourir » tôt sans que personne ne vérifie, et à qui profite une mort constatée."
   },
   "how": {
    "q": "Comment le tueur est-il resté en vie tout en paraissant mort ?",
    "o": [
     "Armstrong fut persuadé d'aider à mettre en scène la mort du juge, puis le « cadavre » continua de tuer ; à la fin, le juge se tira une balle avec le revolver relié à un cordon élastique",
     "Un onzième homme caché les a tous tués",
     "Du poison dans le vin du dîner, pour tous à la fois",
     "Chacun a tué le suivant par pacte",
     "Une trappe sous la salle à manger"
    ],
    "h": "La parole d'un médecin clôt une affaire. Et si le médecin n'était lui-même qu'un pion ?"
   }
  },
  "rec": [
   "Dix inconnus arrivent en bateau, chacun accusé par le phonographe d'un meurtre qui a échappé à la justice. La tempête isole l'île.",
   "Le juge Wargrave, condamné par la maladie, tue discrètement les cinq premiers dans l'ordre de la comptine : par le poison, par injection, par un coup.",
   "Il persuade ensuite le docteur Armstrong d'aider à mettre en scène la « mort » du juge : un rideau rouge, un coup mouillé, un cadavre constaté. Armstrong le confirme à la lueur d'une bougie.",
   "Le juge « mort » se relève quand personne ne regarde. Armstrong est poussé de la falaise, les autres sont abattus ou empoisonnés un à un, et les figurines disparaissent à chaque mort.",
   "Enfin, Wargrave s'allonge sur son lit, attache le cordon élastique au revolver et à la poignée de la porte, et se tire une balle, laissant l'île avec dix morts et une énigme parfaite."
  ]
 },
 "ackroyd": {
  "n": "Le Meurtre de Roger Ackroyd",
  "au": "Agatha Christie, 1926",
  "dn": "Hercule Poirot",
  "dd": "un détective belge retraité qui cultive des courges, et la vérité.",
  "intro": [
   "King's Abbot, un village tranquille. Après le dîner, le riche Roger Ackroyd se retire dans son bureau avec une lettre qui doit révéler le nom de la personne qui fait chanter une veuve qu'il aimait. Peu après, on le trouve poignardé dans son fauteuil. La porte était fermée de l'intérieur, la fenêtre verrouillée, et la lettre a disparu.",
   "Le maître d'hôtel est certain d'avoir entendu son maître parler à neuf heures et demie. L'histoire est racontée par le médecin du village, un homme aimable et serviable qui avoue, d'un air de franchise, que son récit de cette soirée est un peu vague sur dix minutes. Poirot aime les courges — et les minutes vagues."
  ],
  "premise": "Crime impossible : un bureau fermé, une lettre disparue, et une voix entendue d'un homme déjà mort.",
  "sum": "La solution de Poirot : le narrateur, le docteur Sheppard, également le maître chanteur, a tué Ackroyd, pris la lettre accablante, laissé un dictaphone programmé pour fournir la « voix vivante », l'a caché derrière un fauteuil déplacé et a fermé la fenêtre.",
  "obj": {
   "chair": {
    "l": "Fauteuil",
    "t": "Le fauteuil déplacé",
    "d": "Le fauteuil a été traîné de la fenêtre vers un nouvel emplacement près du bureau. Quatre légères marques dans le tapis montrent où il se trouvait. Les fauteuils ne se déplacent pas seuls, et le meurtrier avait besoin de cacher quelque chose à la vue de la porte."
   },
   "dicta": {
    "l": "Dictaphone",
    "t": "Le dictaphone",
    "d": "Un petit dictaphone portatif sur le bureau, doté d'un minuteur. Son cylindre contient une voix d'homme : « …plus de dérangements ce soir. » Une machine capable de parler longtemps après la mort de son propriétaire."
   },
   "win": {
    "l": "Fenêtre",
    "t": "Fenêtre fermée de l'intérieur",
    "d": "La fenêtre est fermée de l'intérieur, tout comme la porte. Soit le tueur est resté dans la pièce pour fermer les deux, soit quelqu'un qui y est resté ensuite les a fermées en feignant de « découvrir » le crime."
   },
   "dagger": {
    "l": "Poignard",
    "t": "Le poignard",
    "d": "Un poignard d'argent tiré de la collection de curiosités d'Ackroyd. Le coup a été porté par-derrière alors qu'il était assis dans son fauteuil, par quelqu'un de confiance se tenant tout près. Pas d'empreintes, essuyé à fond."
   },
   "ms": {
    "l": "Manuscrit de Sheppard",
    "t": "Le manuscrit du docteur",
    "d": "Le récit soigné du narrateur va de « j'ai quitté le bureau » à « j'ai atteint la grille ». La marche prend deux minutes, mais ses horaires laissent dix minutes inexpliquées. Entre ces lignes, quelque chose a été omis."
   },
   "butler": {
    "l": "Déposition du majordome",
    "t": "L'oreille du majordome",
    "d": "Parker jure avoir entendu la voix d'Ackroyd à neuf heures et demie disant qu'il ne voulait plus être dérangé. Mais les preuves médicales suggèrent qu'Ackroyd est mort au moins une demi-heure plus tôt. Une voix sans propriétaire."
   }
  },
  "q": {
   "who": {
    "q": "Qui a assassiné Roger Ackroyd ?",
    "o": [
     "Le docteur James Sheppard, le narrateur",
     "Parker, le majordome",
     "Ralph Paton, le beau-fils",
     "Le major Blunt",
     "Flora Ackroyd, la nièce"
    ],
    "h": "Pensez à celui qui raconte l'histoire, à celui qui s'est attardé dans le bureau, et à celui qui rend compte de chaque minute, sauf dix."
   },
   "how": {
    "q": "Comment l'alibi a-t-il été fabriqué ?",
    "o": [
     "Il l'a tué en pleine conversation, pris la lettre, fermé la fenêtre et laissé un dictaphone programmé pour jouer sa voix plus tard",
     "Il est entré par la fenêtre après le dîner",
     "Il a empoisonné sa boisson du soir",
     "Il s'est caché derrière le fauteuil jusqu'à minuit",
     "Le majordome l'avait enfermé plus tôt"
    ],
    "h": "Une voix à 21 h 30 venant d'un homme mort à 21 h. Quelle machine, cachée par quel meuble, pourrait l'expliquer ?"
   }
  },
  "rec": [
   "Le docteur Sheppard, médecin du village, est le maître chanteur. Ackroyd s'apprête à lire une lettre qui va le démasquer.",
   "Pendant qu'Ackroyd lit, Sheppard le poignarde par-derrière avec le poignard d'argent, prend la lettre et essuie l'arme.",
   "Il place le dictaphone sur le bureau avec un minuteur, puis ferme la fenêtre de l'intérieur.",
   "Enfin, il traîne le fauteuil pour cacher la machine à la vue de la porte, et s'esquive, laissant dix minutes de son récit en blanc.",
   "À neuf heures et demie, le majordome entend la « voix d'Ackroyd » derrière la porte. Sheppard revient, « découvre » le corps, et Poirot nomme calmement le narrateur."
  ]
 },
 "orient": {
  "n": "Le Crime de l'Orient-Express",
  "au": "Agatha Christie, 1934",
  "dn": "Hercule Poirot",
  "dd": "le détective belge, qui rentre d'Istanbul par pur hasard.",
  "intro": [
   "Des congères arrêtent l'Orient-Express dans les Balkans. Dans la nuit, un homme d'affaires américain est découvert dans son compartiment, atteint de douze coups de couteau. La porte est fermée par la chaîne de l'intérieur ; la fenêtre est ouverte, et pourtant la neige en dessous est lisse, sans la moindre trace. Il y a douze voyageurs et un contrôleur à bord, et personne d'autre à des lieues à la ronde.",
   "Poirot les interroge tous. Chacun a une excellente raison d'être dans ce train et un excellent emploi du temps pour la nuit — et il ne peut se défaire du sentiment que leurs récits s'accordent un peu trop bien. Les blessures aussi semblent avoir été portées par des mains très différentes."
  ],
  "premise": "Crime impossible : un compartiment verrouillé, à la chaîne, dans un train bloqué par la neige, sans étranger à bord.",
  "sum": "La solution de Poirot : Ratchett était Cassetti, le meurtrier d'enfant. Les douze voyageurs et le contrôleur, tous liés à la famille Armstrong, l'ont poignardé chacun une fois, pour que nul ne puisse être désigné comme son tueur, et ont mis en scène la fuite d'un inconnu.",
  "obj": {
   "bed": {
    "l": "Couchette de Ratchett",
    "t": "Douze blessures",
    "d": "Douze coups de couteau : certains profonds, d'autres de simples égratignures ; certains portés de la main droite, d'autres de la gauche ; certains debout, d'autres accroupi. Pas une seule frénésie, mais de nombreuses mains différentes."
   },
   "chain": {
    "l": "Porte à la chaîne",
    "t": "La porte à la chaîne",
    "d": "La chaîne est fermée de l'intérieur. Pourtant une porte de communication mène au compartiment voisin. Qui l'a utilisée pouvait la verrouiller derrière lui de l'autre côté, et laisser retomber la chaîne en sortant."
   },
   "watch": {
    "l": "Montre de la victime",
    "t": "La montre brisée",
    "d": "La montre de gousset, arrêtée à 1 h 15, le verre fêlé, dans une poche de pyjama où un voleur n'aurait pas cherché. Plusieurs voyageurs ont un alibi parfait pour cette minute précise, comme si on leur avait donné une heure à retenir."
   },
   "letter": {
    "l": "Fragment brûlé",
    "t": "Lettre brûlée",
    "d": "Un fragment calciné dans la cuvette : « …souvenez-vous de la petite Daisy Armstrong. » Ratchett est en réalité Cassetti, le ravisseur qui a tué l'enfant Armstrong et échappé à la justice. Tout ramène à cette famille."
   },
   "win": {
    "l": "Fenêtre ouverte",
    "t": "Neige à la fenêtre",
    "d": "La fenêtre est grande ouverte, pourtant la neige en dessous est lisse, sans trace. Nul n'est parti par là. C'est un appât, une invitation à imaginer un inconnu qui se serait glissé dans la nuit."
   },
   "list": {
    "l": "Liste des voyageurs",
    "t": "Les douze voyageurs",
    "d": "Une gouvernante, une femme de chambre, un comte et une comtesse, le domestique d'un prince, une nurse, un secrétaire, un colonel en retraite, chacun lié à la maison Armstrong comme cuisinière, nurse, précepteur, chauffeur ou parent. Le contrôleur était leur ami."
   }
  },
  "q": {
   "who": {
    "q": "Qui a tué Samuel Ratchett ?",
    "o": [
     "Les douze voyageurs et le contrôleur, ensemble",
     "Le secrétaire, Hector MacQueen, seul",
     "Le contrôleur seul",
     "Le comte Andrenyi, seul",
     "Un inconnu qui s'est enfui par la fenêtre"
    ],
    "h": "Douze blessures, douze mains différentes, douze inconnus qui n'en sont pas. Et si la réponse n'était pas « qui », mais « tous » ?"
   },
   "how": {
    "q": "Comment le crime a-t-il été commis ?",
    "o": [
     "Chacun a frappé une fois pour que nul ne puisse être désigné comme le tueur ; ils ont mis la chaîne, brisé la montre et sont sortis par le compartiment voisin",
     "Le contrôleur l'a poignardé une fois avec un passe-partout",
     "Un inconnu est monté à la dernière gare et est reparti par la fenêtre",
     "Du poison dans le vin, puis des coups de couteau pour la forme",
     "Il s'est donné la mort"
    ],
    "h": "Si tous partagent le crime, nul ne peut être condamné. Que feraient-ils alors pour simplifier l'histoire ?"
   }
  },
  "rec": [
   "Ratchett est en réalité Cassetti, l'homme qui a tué la petite Daisy Armstrong. Douze personnes aimaient cette famille : cuisinière, nurse, précepteur, chauffeur, parents.",
   "Ils retiennent tous les compartiments du wagon et, par une nuit de neige, droguent la boisson de Ratchett.",
   "Un à un, par la porte de communication, chacun porte un seul coup. Fort ou faible, gauche ou droite : nul ne saura jamais de quelle main il vient.",
   "Ils mettent la chaîne, brisent la montre à 1 h 15, laissent une fenêtre ouverte et quelques faux indices, et sortent par le compartiment voisin.",
   "Poirot réunit les douze dans le wagon-restaurant et propose deux solutions : un inconnu commode, ou la vérité. Les autorités yougoslaves choisissent la première."
  ]
 },
 "orange": {
  "n": "Le Mystère de l'orange chinoise",
  "au": "Ellery Queen, 1934",
  "dn": "Ellery Queen",
  "dd": "un jeune écrivain qui résout les affaires par la logique des preuves, et de ce qui manque.",
  "intro": [
   "New York, une suite d'hôtel. Dans le salon privé d'un riche éditeur gît un inconnu mort, la porte fermée de l'intérieur. Tout, dans la pièce, est à l'envers. Tous les tableaux font face au mur, toutes les chaises sont tournées de dos, les tables sont renversées — et les vêtements du mort sont tous enfilés à l'envers.",
   "Un rare timbre chinois, valant une fortune, manque dans la collection du propriétaire, et à la réception de l'hôtel on a annoncé ce soir-là un visiteur en habit ecclésiastique, bien que personne ne l'ait vu repartir. Ellery Queen est prié de lire une énigme écrite en inversions — et de décider laquelle d'entre elles l'auteur de cette mise en scène avait véritablement besoin."
  ],
  "premise": "Crime impossible : une chambre close où tout a été inversé, et un timbre a disparu.",
  "sum": "La solution de Queen : le meurtrier, un collectionneur de timbres, a tué l'ecclésiastique pour l'orange, le timbre rare. La tenue ecclésiastique de la victime, inversée, l'aurait trahi ; il a donc retourné toute la pièce, cachant l'unique inversion importante dans la forêt des autres.",
  "obj": {
   "pic": {
    "l": "Tableau retourné",
    "t": "Les tableaux face au mur",
    "d": "Chaque tableau de la suite a été tourné face au mur. Les tables sont renversées, les chaises dos à la pièce. Comme si quelqu'un avait voulu que chaque chose de la pièce soit son propre contraire."
   },
   "chair": {
    "l": "Chaise retournée",
    "t": "Le mobilier à l'envers",
    "d": "Une chaise face au mur, une lampe renversée, des livres dos à l'intérieur. Le désordre est minutieux et délibéré : si tout est faux, une seule chose fausse ne se distingue plus des autres."
   },
   "body": {
    "l": "La victime",
    "t": "Les vêtements de la victime",
    "d": "Les vêtements du mort sont tous mis à l'envers : même son manteau, même son col. Un manteau qui se boutonne dans le dos. Un col retourné : un col blanc d'ecclésiastique, à l'envers, ressemble à un simple bandeau de chemise."
   },
   "stamp": {
    "l": "Album de timbres",
    "t": "Le timbre rare",
    "d": "Le timbre chinois orange, une rareté valant une fortune, a disparu de la meilleure page de l'album. Un homme qui tuerait pour un pouce carré de papier coloré, puis se donnerait un mal infini pour le protéger."
   },
   "collar": {
    "l": "Col d'ecclésiastique",
    "t": "Un col d'ecclésiastique",
    "d": "Un col blanc d'ecclésiastique gît près de l'âtre, encore plissé par le cou de celui qui le portait. Un homme en tenue ecclésiastique a été annoncé à la réception de l'hôtel ce soir-là, et nul ne l'a vu repartir."
   },
   "door": {
    "l": "Porte verrouillée",
    "t": "La porte verrouillée",
    "d": "Fermée de l'intérieur, clef manquante. Le meurtrier est parti avec la clef et a reverrouillé de l'extérieur avec un passe-partout : une fausse chambre close, mise en scène pour en avoir l'air. La serrure ne cache qu'un fait : quelqu'un détenait une clef."
   }
  },
  "q": {
   "who": {
    "q": "Qui a tué l'homme de la suite ?",
    "o": [
     "Gordon Pryce, un collectionneur de timbres rival",
     "Donald Kirk, l'hôte",
     "Le chef des grooms de l'hôtel",
     "Mme Voss, la secrétaire",
     "L'ecclésiastique, le révérend Alden"
    ],
    "h": "Celui qui a pris le timbre, et pris soin de cacher l'identité de la victime, savait qui elle était, et ce que signifiait le col."
   },
   "how": {
    "q": "Pourquoi toute la pièce a-t-elle été retournée ?",
    "o": [
     "Pour enfouir l'unique détail inversé de la victime, un col d'ecclésiastique porté à l'envers, parmi cent inversions délibérées",
     "Le rituel au hasard d'un fou",
     "La lutte a dévasté la pièce",
     "Pour chercher le timbre disparu",
     "Une porte secrète était dissimulée derrière les meubles"
    ],
    "h": "Une feuille se cache mieux dans une forêt. Laquelle de ces inversions était la vraie, celle que le meurtrier devait cacher ?"
   }
  },
  "rec": [
   "Gordon Pryce, un collectionneur rival, se rend à la suite de l'hôtel après la tombée de la nuit. L'homme qui l'attend, un ecclésiastique, possède ce que Pryce désire désespérément.",
   "Ils se disputent au sujet du rare timbre chinois. Pryce perd son sang-froid, tue l'ecclésiastique et lui arrache le timbre des mains.",
   "Il est horrifié : le col ecclésiastique du mort et le manteau qui se boutonne dans le dos l'identifient au premier coup d'œil, et mèneront la police droit à Pryce.",
   "Pryce inverse les vêtements du mort pour que le col passe pour un simple bandeau, mais alors le manteau paraît à l'envers. Pour cacher cette unique bizarrerie, il retourne tout dans la pièce.",
   "Il ferme la porte avec un passe-partout depuis l'extérieur et s'éloigne. Queen lit la pièce : toutes ces inversions cachent une seule inversion. Le reste n'est qu'arithmétique."
  ]
 }
};
