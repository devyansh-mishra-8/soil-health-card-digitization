/**
 * 🔹 Unit Conversion Utilities
 */

// Conversion constants
const KG_HA_TO_KG_ACRE = 0.404686;

/**
 * Convert kg/ha → kg/acre
 */
export const kgHaToKgAcre = (value) => {
  if (value == null || isNaN(value)) return 0;
  return Number((value * KG_HA_TO_KG_ACRE).toFixed(2));
};

/**
 * Normalize nutrient value based on unit
 */
export const normalizeValue = (value, unit) => {
  if (value == null || isNaN(value)) return 0;

  const cleanedUnit = unit?.toLowerCase().trim();

  switch (cleanedUnit) {
    case "kg/ha":
    case "kg per ha":
    case "kg/hectare":
      return kgHaToKgAcre(value);

    case "ppm":
      // ppm generally kept as-is
      return value;

    case "%":
      // percentage values kept as-is
      return value;

    case "ds/m":
      return value;

    default:
      // unknown unit → return raw
      return value;
  }
};

/**
 * Normalize entire soil data object
 */
export const normalizeSoilData = (data) => {
  const normalized = {};

  for (const key in data) {
    const item = data[key];

    if (typeof item === "object" && item.value !== undefined) {
      normalized[key] = normalizeValue(item.value, item.unit);
    } else {
      normalized[key] = item;
    }
  }

  return normalized;
};