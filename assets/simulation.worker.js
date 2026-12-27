/* Worker de simulacao: executa calculos fora da thread visual. */
import init, {
  estimate_energy_kw,
  average_fatigue,
  estimate_daily_bill,
  frame_budget_ms
} from '../wasm/stonestar_engine.js';

let ready = false;
const pending = [];
async function boot() {
  try {
    await init();
    ready = true;
    self.postMessage({ type: 'ready', engine: 'Rust/WebAssembly' });
    while (pending.length) handle(pending.shift());
  } catch (error) {
    self.postMessage({ type: 'error', message: String(error) });
  }
}
function handle(message) {
  if (!ready) { pending.push(message); return; }
  if (message.type === 'simulate-day') {
    const kw = estimate_energy_kw(message.gpus, message.servers, message.office, message.efficiency, message.solar);
    const fatigue = average_fatigue(message.fatigue || []);
    self.postMessage({
      type: 'simulation-result',
      id: message.id,
      kw,
      dailyBill: estimate_daily_bill(kw, message.pricePerKw || 22),
      averageFatigue: fatigue,
      frameBudgetMs: frame_budget_ms(message.targetFps || 30)
    });
  }
}
self.onmessage = event => handle(event.data || {});
boot();
