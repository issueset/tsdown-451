//#region src/index.d.ts
type ClassProp = {
  class?: string;
};
type Props<T> = T & ClassProp;
declare function func1<T>(config: T): (props: Props<T>) => string;
//#endregion
export { ClassProp, Props, func1 };