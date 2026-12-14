import type { ComponentType } from 'react'
import type { FigureId } from '../../types/editorial'
import { BalancierAmplitudeFigure } from './BalancierAmplitudeFigure'
import { BalourdAmplitudeFigure } from './BalourdAmplitudeFigure'
import { CoupleBarilletFigure } from './CoupleBarilletFigure'
import { DiviseurQuartzFigure } from './DiviseurQuartzFigure'
import { EchappementAncreFigure } from './EchappementAncreFigure'
import { GmtFigure } from './GmtFigure'
import { TrotteusesFigure } from './TrotteusesFigure'
import { OrganesFigure } from './OrganesFigure'
import { PhaseLuneFigure } from './PhaseLuneFigure'
import { RouageFigure } from './RouageFigure'
import { TourbillonFigure } from './TourbillonFigure'
import { TraceChronoFigure } from './TraceChronoFigure'

/** Correspondance entre les identifiants de figure des contenus et leurs composants. */
export const FIGURES: Record<FigureId, ComponentType> = {
  organes: OrganesFigure,
  rouage: RouageFigure,
  'couple-barillet': CoupleBarilletFigure,
  'echappement-ancre': EchappementAncreFigure,
  'balancier-amplitude': BalancierAmplitudeFigure,
  'trace-chrono': TraceChronoFigure,
  'balourd-amplitude': BalourdAmplitudeFigure,
  'phase-lune': PhaseLuneFigure,
  tourbillon: TourbillonFigure,
  'diviseur-quartz': DiviseurQuartzFigure,
  trotteuses: TrotteusesFigure,
  gmt: GmtFigure,
}
