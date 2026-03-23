import { createContext, useContext, useState, ReactNode } from "react";

export type Role = "user" | "manager";

interface RoleContextType {
  role: Role;
  setRole: (role: Role) => void;
  isManager: boolean;
}

const RoleContext = createContext<RoleContextType>({
  role: "user",
  setRole: () => {},
  isManager: false,
});

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>("user");

  return (
    <RoleContext.Provider value={{ role, setRole, isManager: role === "manager" }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  return useContext(RoleContext);
}
