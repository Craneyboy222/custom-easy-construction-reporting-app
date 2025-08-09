/* Object utilities */

// Deep clone an object
type AnyObject = { [key: string]: any };

export function deepClone<T extends AnyObject>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

// Merge two objects deeply
export function deepMerge<T extends AnyObject, U extends AnyObject>(target: T, source: U): T & U {
  for (const key in source) {
    if (source[key] instanceof Object && key in target) {
      Object.assign(source[key], deepMerge(target[key], source[key]));
    }
  }
  return { ...target, ...source };
}

// Check if two objects are deeply equal
export function deepEqual(obj1: AnyObject, obj2: AnyObject): boolean {
  return JSON.stringify(obj1) === JSON.stringify(obj2);
}
