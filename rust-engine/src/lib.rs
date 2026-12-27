use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn estimate_energy_kw(gpus: f64, servers: f64, office: f64, efficiency: f64, solar: f64) -> f64 {
    let raw = (gpus.max(0.0) * 0.38 + servers.max(0.0) * 2.4 + office.max(0.0) * 1.5).max(0.2);
    let reduction = (1.0 - efficiency.clamp(0.0, 5.0) * 0.07 - solar.clamp(0.0, 5.0) * 0.11).max(0.2);
    raw * reduction
}

#[wasm_bindgen]
pub fn average_fatigue(values: &[f64]) -> f64 {
    if values.is_empty() { return 0.0; }
    values.iter().map(|v| v.clamp(0.0, 100.0)).sum::<f64>() / values.len() as f64
}

#[wasm_bindgen]
pub fn estimate_daily_bill(kw: f64, price_per_kw: f64) -> f64 {
    kw.max(0.0) * price_per_kw.max(0.0)
}

#[wasm_bindgen]
pub fn frame_budget_ms(target_fps: f64) -> f64 {
    1000.0 / target_fps.clamp(1.0, 240.0)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn energy_estimate_respects_efficiency() {
        let base = estimate_energy_kw(4.0, 1.0, 2.0, 0.0, 0.0);
        let efficient = estimate_energy_kw(4.0, 1.0, 2.0, 2.0, 1.0);
        assert!(efficient < base);
    }

    #[test]
    fn empty_team_has_zero_average_fatigue() {
        assert_eq!(average_fatigue(&[]), 0.0);
    }

    #[test]
    fn frame_budget_is_bounded() {
        assert_eq!(frame_budget_ms(30.0), 1000.0 / 30.0);
        assert_eq!(frame_budget_ms(0.0), 1000.0);
    }
}
