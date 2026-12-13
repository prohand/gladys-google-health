// -----------------------------------------------------------------------------
// The Gladys device of a Google Health account.
//
// One linked account = one device, whose features are the health metrics. Its
// external id is built from the `healthUserId` Google gives the account: it is
// stable, so the history follows the user even if the account is linked again.
//
// The feature keys below are forever (Gladys keys the history, the scenes and
// the dashboards on them): add features, never rename one.
// -----------------------------------------------------------------------------

import {
  DEVICE_FEATURE_CATEGORIES,
  DEVICE_FEATURE_TYPES,
  DEVICE_FEATURE_UNITS,
  DEVICE_TRANSPORTS,
} from '@gladysassistant/integration-sdk';
import { pick } from '../i18n.js';

const DEVICE_TYPE = 'account';

const { COUNTER_SENSOR, DISTANCE_SENSOR, DURATION, UNKNOWN } = DEVICE_FEATURE_CATEGORIES;
const { INTEGER, DECIMAL } = DEVICE_FEATURE_TYPES.SENSOR;

// Gladys has no health category yet: counts go to `counter-sensor`, times to
// `duration`, distances to `distance-sensor`. Units Gladys does not know (bpm,
// kcal, kg) are written in the feature name. `key` is also the key of the
// value in a snapshot (src/health/snapshot.js).
//
// Gladys stores a feature name as plain text, in one language: the names are
// written in the four languages and the `device_language` setting picks one
// when the device is published.
export const FEATURES = [
  {
    key: 'steps',
    name: { en: 'Steps today', fr: "Pas aujourd'hui", de: 'Schritte heute', es: 'Pasos hoy' },
    category: COUNTER_SENSOR,
    type: INTEGER,
    max: 200000,
  },
  {
    key: 'distance',
    name: {
      en: 'Distance today',
      fr: "Distance aujourd'hui",
      de: 'Strecke heute',
      es: 'Distancia hoy',
    },
    category: DISTANCE_SENSOR,
    type: DECIMAL,
    unit: DEVICE_FEATURE_UNITS.KM,
    max: 500,
  },
  {
    key: 'active_calories',
    name: {
      en: 'Active calories today (kcal)',
      fr: "Calories actives aujourd'hui (kcal)",
      de: 'Aktive Kalorien heute (kcal)',
      es: 'Calorías activas hoy (kcal)',
    },
    category: COUNTER_SENSOR,
    type: INTEGER,
    max: 20000,
  },
  {
    key: 'total_calories',
    name: {
      en: 'Total calories today (kcal)',
      fr: "Calories totales aujourd'hui (kcal)",
      de: 'Kalorien gesamt heute (kcal)',
      es: 'Calorías totales hoy (kcal)',
    },
    category: COUNTER_SENSOR,
    type: INTEGER,
    max: 30000,
  },
  {
    key: 'floors',
    name: { en: 'Floors today', fr: "Étages aujourd'hui", de: 'Stockwerke heute', es: 'Pisos hoy' },
    category: COUNTER_SENSOR,
    type: INTEGER,
    max: 2000,
  },
  {
    key: 'active_zone_minutes',
    name: {
      en: 'Active zone minutes today',
      fr: "Minutes en zone active aujourd'hui",
      de: 'Aktivzonenminuten heute',
      es: 'Minutos en zona activa hoy',
    },
    category: DURATION,
    type: DEVICE_FEATURE_TYPES.DURATION.INTEGER,
    unit: DEVICE_FEATURE_UNITS.MINUTES,
    max: 1440,
  },
  {
    key: 'heart_rate',
    name: {
      en: 'Heart rate (bpm)',
      fr: 'Fréquence cardiaque (bpm)',
      de: 'Herzfrequenz (bpm)',
      es: 'Frecuencia cardíaca (lpm)',
    },
    category: COUNTER_SENSOR,
    type: INTEGER,
    max: 250,
  },
  {
    key: 'resting_heart_rate',
    name: {
      en: 'Resting heart rate (bpm)',
      fr: 'Fréquence cardiaque au repos (bpm)',
      de: 'Ruheherzfrequenz (bpm)',
      es: 'Frecuencia cardíaca en reposo (lpm)',
    },
    category: COUNTER_SENSOR,
    type: INTEGER,
    max: 250,
  },
  {
    key: 'sleep_duration',
    name: {
      en: 'Sleep duration',
      fr: 'Durée de sommeil',
      de: 'Schlafdauer',
      es: 'Duración del sueño',
    },
    category: DURATION,
    type: DEVICE_FEATURE_TYPES.DURATION.INTEGER,
    unit: DEVICE_FEATURE_UNITS.MINUTES,
    max: 1440,
  },
  {
    key: 'sleep_deep',
    name: { en: 'Deep sleep', fr: 'Sommeil profond', de: 'Tiefschlaf', es: 'Sueño profundo' },
    category: DURATION,
    type: DEVICE_FEATURE_TYPES.DURATION.INTEGER,
    unit: DEVICE_FEATURE_UNITS.MINUTES,
    max: 1440,
  },
  {
    key: 'sleep_rem',
    name: { en: 'REM sleep', fr: 'Sommeil paradoxal', de: 'REM-Schlaf', es: 'Sueño REM' },
    category: DURATION,
    type: DEVICE_FEATURE_TYPES.DURATION.INTEGER,
    unit: DEVICE_FEATURE_UNITS.MINUTES,
    max: 1440,
  },
  {
    key: 'sleep_light',
    name: { en: 'Light sleep', fr: 'Sommeil léger', de: 'Leichtschlaf', es: 'Sueño ligero' },
    category: DURATION,
    type: DEVICE_FEATURE_TYPES.DURATION.INTEGER,
    unit: DEVICE_FEATURE_UNITS.MINUTES,
    max: 1440,
  },
  {
    key: 'sleep_awake',
    name: {
      en: 'Time awake during sleep',
      fr: 'Temps éveillé pendant le sommeil',
      de: 'Wachzeit im Schlaf',
      es: 'Tiempo despierto durante el sueño',
    },
    category: DURATION,
    type: DEVICE_FEATURE_TYPES.DURATION.INTEGER,
    unit: DEVICE_FEATURE_UNITS.MINUTES,
    max: 1440,
  },
  {
    key: 'weight',
    name: { en: 'Weight (kg)', fr: 'Poids (kg)', de: 'Gewicht (kg)', es: 'Peso (kg)' },
    category: COUNTER_SENSOR,
    type: DECIMAL,
    max: 500,
  },
  {
    key: 'body_fat',
    name: { en: 'Body fat', fr: 'Masse grasse', de: 'Körperfett', es: 'Grasa corporal' },
    category: UNKNOWN,
    type: DEVICE_FEATURE_TYPES.UNKNOWN.UNKNOWN,
    unit: DEVICE_FEATURE_UNITS.PERCENT,
    max: 100,
  },
  {
    key: 'oxygen_saturation',
    name: {
      en: 'Oxygen saturation (SpO2)',
      fr: 'Saturation en oxygène (SpO2)',
      de: 'Sauerstoffsättigung (SpO2)',
      es: 'Saturación de oxígeno (SpO2)',
    },
    category: UNKNOWN,
    type: DEVICE_FEATURE_TYPES.UNKNOWN.UNKNOWN,
    unit: DEVICE_FEATURE_UNITS.PERCENT,
    max: 100,
  },
  {
    key: 'heart_rate_variability',
    name: {
      en: 'Heart rate variability',
      fr: 'Variabilité de la fréquence cardiaque',
      de: 'Herzfrequenzvariabilität',
      es: 'Variabilidad de la frecuencia cardíaca',
    },
    category: DURATION,
    type: DEVICE_FEATURE_TYPES.DURATION.DECIMAL,
    unit: DEVICE_FEATURE_UNITS.MILLISECONDS,
    max: 1000,
  },
  {
    key: 'respiratory_rate',
    name: {
      en: 'Respiratory rate (breaths/min)',
      fr: 'Fréquence respiratoire (resp./min)',
      de: 'Atemfrequenz (Atemzüge/min)',
      es: 'Frecuencia respiratoria (resp./min)',
    },
    category: COUNTER_SENSOR,
    type: DECIMAL,
    max: 100,
  },
];

export const FEATURE_KEYS = FEATURES.map((feature) => feature.key);

/** External ids of the account device (`.device`, `.feature(key)`). */
export function accountIds(gladys, healthUserId) {
  return gladys.externalIds(DEVICE_TYPE, healthUserId);
}

/**
 * The discovery payload of a linked account.
 * @param {object} gladys SDK client
 * @param {string} healthUserId
 * @param {string} [language] language of the feature names (English otherwise)
 */
export function buildDevice(gladys, healthUserId, language = 'en') {
  const ids = accountIds(gladys, healthUserId);
  return {
    name: 'Google Health',
    external_id: ids.device,
    // No `poll_frequency`: the integration reads the API on its own timer,
    // at the interval of the configuration, device created or not (the
    // widgets and the scene triggers need the data too).
    should_poll: false,
    features: FEATURES.map((feature) => ({
      name: pick(language, feature.name),
      external_id: ids.feature(feature.key),
      category: feature.category,
      type: feature.type,
      ...(feature.unit ? { unit: feature.unit } : {}),
      min: 0,
      max: feature.max,
      read_only: true,
      has_feedback: false,
      keep_history: true,
    })),
  };
}

/** The devices to publish: none until an account is linked. */
export function buildDiscoveredDevices(gladys, healthUserId, language = 'en') {
  return healthUserId ? [buildDevice(gladys, healthUserId, language)] : [];
}

/**
 * The states of a snapshot, for the features the user created in Gladys.
 * @param {object} gladys SDK client (`gladys.devices`: the created devices)
 * @param {string} healthUserId
 * @param {Record<string, number>} values `snapshot.values`
 */
export function buildStates(gladys, healthUserId, values) {
  const ids = accountIds(gladys, healthUserId);
  const created = new Set(
    (gladys.devices ?? [])
      .filter((device) => device.external_id === ids.device)
      .flatMap((device) => (device.features ?? []).map((feature) => feature.external_id)),
  );
  return FEATURES.filter(
    (feature) => values[feature.key] !== undefined && created.has(ids.feature(feature.key)),
  ).map((feature) => ({
    device_feature_external_id: ids.feature(feature.key),
    state: values[feature.key],
  }));
}

/** The transport badge of the account device: cloud, or unreachable. */
export function buildTransports(gladys, healthUserId, reachable) {
  if (!healthUserId) return [];
  return [
    {
      external_id: accountIds(gladys, healthUserId).device,
      transport: reachable ? DEVICE_TRANSPORTS.CLOUD : DEVICE_TRANSPORTS.UNREACHABLE,
    },
  ];
}
