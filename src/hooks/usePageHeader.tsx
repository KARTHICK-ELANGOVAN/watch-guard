import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface PageHeaderConfig {
  description?: string;
  actions?: ReactNode;
}

interface PageHeaderContextValue {
  config: PageHeaderConfig;
  setConfig: (config: PageHeaderConfig) => void;
}

const PageHeaderContext = createContext<PageHeaderContextValue | null>(null);

export function PageHeaderProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<PageHeaderConfig>({});

  const value = useMemo(() => ({ config, setConfig }), [config]);

  return (
    <PageHeaderContext.Provider value={value}>
      {children}
    </PageHeaderContext.Provider>
  );
}

export function usePageHeader(config: PageHeaderConfig) {
  const context = useContext(PageHeaderContext);

  useEffect(() => {
    context?.setConfig(config);
    return () => context?.setConfig({});
  }, [config, context]);
}

export function usePageHeaderState() {
  const context = useContext(PageHeaderContext);

  if (!context) {
    throw new Error("usePageHeaderState must be used within PageHeaderProvider");
  }

  return context.config;
}
