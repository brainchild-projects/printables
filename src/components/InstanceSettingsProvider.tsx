import { createContext, ReactNode, use, useMemo, useState, JSX, } from 'react';
import LocalStore from '../lib/LocalStore.js';

/// These are options for this specific printable app instance
interface InstanceOptions {
  // Has the user printed before?
  hasAlreadyPrinted: boolean;
}

type UpdateInstanceOptions = (options: InstanceOptions) => void;

interface InstanceOptionsData {
  options: InstanceOptions;
  setOptions: UpdateInstanceOptions;
}

const defaultInstanceOptions: InstanceOptions = {
  hasAlreadyPrinted: false,
};

const noop = () => { };

const InstanceOptionsContext = createContext<InstanceOptionsData>({
  options: defaultInstanceOptions,
  setOptions: noop,
});

export function useInstanceOptions(): InstanceOptionsData {
  return use<InstanceOptionsData>(InstanceOptionsContext);
}

interface InstanceProps {
  children: ReactNode;
  hasAlreadyPrinted?: boolean;
}

const optionsStore = LocalStore.create<InstanceOptions>({ key: 'instanceOptions' });

function InstanceOptionsProvider({
  children,
  hasAlreadyPrinted = false,
}: InstanceProps): JSX.Element {
  const [instanceOptions, setInstanceOptions] = useState<InstanceOptions>(() => (
    optionsStore.get() ?? {
      ...defaultInstanceOptions,
      hasAlreadyPrinted,
    }
  ));

  const instanceOptionsValue = useMemo(() => {
    const setOptions = (options: InstanceOptions) => {
      const updated = {
        ...instanceOptions,
        ...options,
      };
      optionsStore.set(updated);
      setInstanceOptions(updated);
    };
    return {
      options: instanceOptions, setOptions,
    };
  }, [instanceOptions]);

  return (
    <InstanceOptionsContext
      value={instanceOptionsValue}
    >
      {children}
    </InstanceOptionsContext>
  );
}

export default InstanceOptionsProvider;
