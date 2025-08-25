/* Common types */

/**
 * Represents a dictionary of string keys to values of type T.
 */
export type Dictionary<T> = { [key: string]: T };

/**
 * Represents a generic function type.
 */
export type FunctionType = (...args: any[]) => any;

/**
 * Represents a key-value pair.
 */
export interface KeyValuePair<K, V> {
  key: K;
  value: V;
}
