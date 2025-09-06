export type ClassProp = {
  class?: string;
};

export type Props<T> = T & ClassProp;

export function func1<T>(config: T) {
  return (props: Props<T>): string => {
    return String(props) + String(config);
  };
}
