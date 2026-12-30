import { useSettingsStore } from '@/state/useSettingsStore';
import { en } from './en';
import { nl } from './nl';

type Dictionary = typeof en;
type TranslationKey = {
  [Section in keyof Dictionary]: {
    [Key in keyof Dictionary[Section]]: `${Section}.${Key & string}`;
  }[keyof Dictionary[Section]];
}[keyof Dictionary];

type TranslationValue<Key extends TranslationKey> =
  Key extends `${infer Section}.${infer Item}`
    ? Section extends keyof Dictionary
      ? Item extends keyof Dictionary[Section]
        ? Dictionary[Section][Item]
        : never
      : never
    : never;

export const dictionaries = { en, nl };

export function useT() {
  const language = useSettingsStore((state) => state.language);
  return <Key extends TranslationKey>(key: Key): TranslationValue<Key> => {
    const [section, item] = key.split('.');
    const dictionary: object = dictionaries[language];
    const group: object = Reflect.get(dictionary, section);
    return Reflect.get(group, item) as TranslationValue<Key>;
  };
}
