import type { CalibreId } from '../../types/calibre'
import { getMovement } from '../movements'
import { buildStages, type AssemblyStage, type AssemblyStageDef } from './engine'

/**
 * Étapes du jeu de montage. Le découpage suit l'ordre d'assemblage de référence de chaque
 * mouvement (communications techniques ETA, voir `assemblyNote`) : six étapes pour le 2824-2
 * et huit pour le 7750, comme dans leurs documents ; cinq pour le 6497, dont les listes ne
 * sont pas découpées aussi finement.
 */

const UNITAS_6497: readonly AssemblyStageDef[] = [
  {
    id: 'mise-a-l-heure',
    title: 'La mise à l’heure',
    from: 'platine',
    goal: 'Côté cadran : la tige, ses deux pignons et les leviers qui changent sa fonction.',
    learned: 'Quand on tire la tige, la tirette pousse la bascule, qui déplace le pignon coulant. Enfoncée, la tige remonte le ressort ; tirée, elle règle les aiguilles.',
  },
  {
    id: 'rouage',
    title: 'Le rouage et le barillet',
    from: 'amortisseur-dessous',
    goal: 'On retourne le mouvement. Côté ponts : les roues, le barillet, et les deux ponts qui tiennent leurs pivots.',
    learned: 'Du barillet à la roue d’échappement, chaque roue mène le pignon de la suivante : les mobiles tournent de plus en plus vite, avec de moins en moins de force.',
  },
  {
    id: 'balancier',
    title: 'L’échappement et le balancier',
    from: 'ancre',
    goal: 'Les pièces les plus fragiles : l’ancre, le balancier et leurs ponts.',
    learned: 'L’ancre retient puis libère la roue d’échappement, et donne au passage une impulsion au balancier. Le balancier et son spiral règlent la cadence.',
  },
  {
    id: 'remontage',
    title: 'Le remontage',
    from: 'bague-roue-couronne',
    goal: 'Sur le pont de barillet : la roue de couronne, le rochet et le cliquet.',
    learned: 'La roue de couronne mène le rochet, qui arme le ressort. Le cliquet l’empêche de se détendre. Attention, la vis de la roue de couronne a un pas à gauche.',
  },
  {
    id: 'minuterie',
    title: 'La minuterie',
    from: 'chaussee',
    goal: 'On revient côté cadran pour les deux dernières pièces : celles qui porteront les aiguilles.',
    learned: 'La chaussée fait un tour par heure et porte l’aiguille des minutes. Par la roue de minuterie, elle mène la roue des heures, douze fois plus lente.',
  },
]

const ETA_2824: readonly AssemblyStageDef[] = [
  {
    id: 'mise-a-l-heure',
    title: 'La mise à l’heure',
    from: 'platine',
    goal: 'Côté cadran : la tige, ses pignons et les leviers de mise à l’heure et de correction.',
    learned: 'Le sautoir de tirette marque les positions de la tige : remontage, correction de la date, mise à l’heure. À chacune, la bascule place le pignon coulant en face du bon mobile.',
  },
  {
    id: 'rouage',
    title: 'Le rouage',
    from: 'roue-echappement',
    goal: 'On retourne le mouvement. Côté ponts : quatre roues, puis le pont qui tient leurs pivots.',
    learned: 'Les quatre pivots doivent être engagés dans leurs rubis avant de serrer le pont : c’est le moment le plus délicat du montage du rouage.',
  },
  {
    id: 'remontage',
    title: 'Le barillet et le remontage',
    from: 'barillet',
    goal: 'La source d’énergie, son pont, et les roues qui arment le ressort à la main.',
    learned: 'Même automatique, ce mouvement se remonte aussi à la couronne : la roue de couronne mène le rochet, et le cliquet retient le ressort.',
  },
  {
    id: 'balancier',
    title: 'L’échappement et le balancier',
    from: 'ancre',
    goal: 'Les pièces les plus fragiles : l’ancre, le balancier et leurs ponts.',
    learned: 'L’ancre retient puis libère la roue d’échappement, et donne au passage une impulsion au balancier. À 28 800 alternances par heure, cela se produit huit fois par seconde.',
  },
  {
    id: 'automatique',
    title: 'Le remontage automatique',
    from: 'bati-automatique',
    goal: 'Un étage de plus : le bâti automatique, ses roues d’inversion et la masse oscillante.',
    learned: 'La masse tourne au gré des mouvements du poignet. Les roues d’inversion redressent sa rotation : dans un sens comme dans l’autre, le rochet arme le ressort.',
  },
  {
    id: 'quantieme',
    title: 'La minuterie et la date',
    from: 'renvoi',
    goal: 'On revient côté cadran : les mobiles des aiguilles, puis le disque des dates.',
    learned: 'La roue des heures fait avancer la roue entraîneuse, qui pousse le disque d’une date par jour. Le sautoir maintient le disque bien centré dans le guichet.',
  },
]

const VALJOUX_7750: readonly AssemblyStageDef[] = [
  {
    id: 'mise-a-l-heure',
    title: 'La mise à l’heure',
    from: 'platine',
    goal: 'Côté cadran : la tige, ses pignons et les leviers de mise à l’heure.',
    learned: 'La tirette et la bascule changent la fonction de la tige ; le sautoir maintient chaque position.',
  },
  {
    id: 'rouage',
    title: 'Le barillet et le rouage',
    from: 'barillet',
    goal: 'On retourne le mouvement. Un seul pont couvre le barillet et tout le rouage.',
    learned: 'Tous les pivots doivent trouver leur rubis en même temps sous le pont de barillet. Le levier stop, lui, arrêtera le balancier pendant la mise à l’heure.',
  },
  {
    id: 'balancier',
    title: 'Le remontage et le balancier',
    from: 'roue-entraineuse-compteur',
    goal: 'Les roues de remontage, puis l’échappement et le balancier.',
    learned: 'Le mouvement de base est complet : il pourrait déjà donner l’heure. Tout ce qui suit est ajouté par-dessus, ou côté cadran.',
  },
  {
    id: 'commande-chronographe',
    title: 'La commande du chronographe',
    from: 'sautoir-came',
    goal: 'La came, ses leviers et le pont de chronographe.',
    learned: 'La came garde en mémoire l’état du chronographe : en marche, arrêté ou à zéro. Les leviers lisent sa position. D’autres chronographes confient ce rôle à une roue à colonnes.',
  },
  {
    id: 'compteurs',
    title: 'Les compteurs et l’automatique',
    from: 'roue-chronographe',
    goal: 'Les roues du chronographe, le marteau, puis le pont du dispositif automatique.',
    learned: 'Au départ, le pignon oscillant bascule et relie le rouage à la roue de chronographe. Au retour à zéro, le marteau frappe les cœurs et ramène les aiguilles.',
  },
  {
    id: 'masse',
    title: 'La masse oscillante',
    from: 'masse-oscillante',
    goal: 'Deux pièces, pour finir le côté ponts.',
    learned: 'Sur ce calibre, la masse n’arme le ressort que dans un sens ; dans l’autre, elle tourne librement.',
  },
  {
    id: 'compteur-heures',
    title: 'La minuterie et le compteur d’heures',
    from: 'chaussee-entraineuse',
    goal: 'On revient côté cadran : les mobiles des aiguilles et le compteur d’heures, sous la planche de calendrier.',
    learned: 'Le compteur d’heures est logé côté cadran, loin des autres compteurs. Il a donc son propre marteau et son propre bloqueur.',
  },
  {
    id: 'calendrier',
    title: 'Le jour et la date',
    from: 'indicateur-quantieme',
    goal: 'Les deux disques du calendrier, leurs sautoirs et le correcteur.',
    learned: 'Chaque disque est tenu par son sautoir. Le correcteur double règle séparément la date et le jour. Le mouvement est complet.',
  },
]

const STAGES: Record<CalibreId, readonly AssemblyStageDef[]> = {
  'unitas-6497': UNITAS_6497,
  'eta-2824-2': ETA_2824,
  'valjoux-7750': VALJOUX_7750,
}

/** Étapes du jeu de montage d'un calibre, s'il est documenté. */
export function getAssemblyStages(calibreId: string): AssemblyStage[] | undefined {
  const movement = getMovement(calibreId)
  const defs = STAGES[calibreId as CalibreId]
  return movement && defs ? buildStages(movement, defs) : undefined
}
