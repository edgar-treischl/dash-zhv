type ShellRole = 'stmuk' | 'regierung' | 'schulamt' | 'fachadmin' | 'isb' | 'schule' | 'admin';

export type ShellContext = {
  readonly user: {
    readonly id: string;
    readonly username: string;
    readonly name: string;
    readonly displayName?: string;
    readonly email: string;
    readonly roles: readonly ShellRole[];
    readonly defaultRole: ShellRole;
    readonly regbez: readonly string[] | null;
    readonly samt: readonly string[] | null;
  };
  readonly activeRole: ShellRole;
};

export type ShellAppProps = {
  readonly shellContext?: ShellContext;
};

// Development flag to temporarily disable shell context
// Set to true to use shell context from parent app
// Set to false to work without shell context (independent development)
export const USE_SHELL_CONTEXT = false;
