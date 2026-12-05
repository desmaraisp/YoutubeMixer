import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, type User } from "@firebase/auth";
import { auth } from "./firebase-auth";
import { flushSync } from "react-dom";


type AuthContextValue = {
	user: User | null,
	isInitialLoading: boolean,
	reload: () => void
};

const AuthContext = createContext<AuthContextValue | null>(null);

export const useAuth = () => useContext(AuthContext);

export function AuthProviderContext({ children }: { children: React.ReactNode }) {
	const [user, setUser] = useState<User | null>(null);
	const [isInitialLoading, setIsInitialLoading] = useState(true)

	useEffect(() => {
		const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
			flushSync(() => {
				setUser(firebaseUser);
				setIsInitialLoading(false)
			})
		});
		return unsubscribe;
	}, []);

	const reload = useCallback(async () => {
		if (!auth.currentUser){
			return;
		}
		setUser({...auth.currentUser});
	}, [])

	return <AuthContext.Provider value={{ user, isInitialLoading, reload }}>{children}</AuthContext.Provider>;
};