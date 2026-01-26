import { PlaceholderValues } from '../types';

export function fillTemplate(template: string, values: PlaceholderValues): string {
  let result = template;
  Object.entries(values).forEach(([key, value]) => {
    const regex = new RegExp(`\\{${key}\\}`, 'g');
    result = result.replace(regex, value || `[${key}]`);
  });
  return result;
}

export function getDefaultPlaceholders(): PlaceholderValues {
  return {
    NAME: '',
    CITY: '',
    ASK: '',
    DATE: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    INCIDENT: '',
  };
}

export function copyToClipboard(text: string): Promise<boolean> {
  return navigator.clipboard.writeText(text)
    .then(() => true)
    .catch(() => false);
}
