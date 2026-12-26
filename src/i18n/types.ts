import type { ru } from './ru';

type DeepWiden<T> = T extends string
  ? string
  : T extends readonly [string, ...string[]]
    ? { readonly [K in keyof T]: string }
    : T extends ReadonlyArray<infer U>
      ? ReadonlyArray<DeepWiden<U>>
      : T extends object
        ? { readonly [K in keyof T]: DeepWiden<T[K]> }
        : T;

export type TranslationDict = DeepWiden<typeof ru>;
