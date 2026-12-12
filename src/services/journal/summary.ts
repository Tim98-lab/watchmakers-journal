import type { InterventionReport } from '../../simulation/engine/report'
import type { InterventionSummary } from '../storage/records'

/** Résumé d'un bilan d'intervention, figé pour l'historique du Journal. */
export function summarizeReport(report: InterventionReport, score?: number): InterventionSummary {
  return {
    ...(score === undefined ? {} : { score }),
    findings: report.initial.map((f) => ({
      componentName: f.componentName,
      defectLabel: f.defectLabel,
      origin: f.origin,
      discovered: f.discovered,
      resolved: f.resolved,
    })),
    caused: report.caused.map((f) => ({ componentName: f.componentName, defectLabel: f.defectLabel, resolved: f.resolved })),
    errors: report.errors.map((e) => ({ text: e.text })),
    missingParts: report.missingParts,
    rate: report.flat.running ? Math.round(report.flat.rate * 10) / 10 : null,
    amplitude: report.flat.running ? Math.round(report.flat.amplitude) : null,
  }
}
