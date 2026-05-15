import type { TimingVariables } from './timing'

export { TimingVariables }
export { endTime, setMetric, startTime, timing, wrapTime } from './timing'

declare module '../..' {
  interface ContextVariableMap extends TimingVariables {}
}
