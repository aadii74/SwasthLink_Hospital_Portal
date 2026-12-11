"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  getHospitalProfile,
  logoutHospital,
} from "@/services/hospitalAuthService";

const HospitalAuthContext = createContext(null);

export function HospitalAuthProvider({ children }) {
  const router = useRouter();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = useCallback(async () => {
    try {
      const data = await getHospitalProfile();
      setProfile(data);
      return data;
    } catch (error) {
      if (error.status === 401) {
        router.replace("/auth/login");
      }
      setProfile(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    refreshProfile();
  }, [refreshProfile]);

  const logout = useCallback(async () => {
    try {
      await logoutHospital();
    } catch {
      // The cookie might already be gone; still send the user to login.
    } finally {
      setProfile(null);
      router.replace("/auth/login");
    }
  }, [router]);

  return (
    <HospitalAuthContext.Provider
      value={{ profile, loading, refreshProfile, logout }}
    >
      {children}
    </HospitalAuthContext.Provider>
  );
}

export function useHospitalAuth() {
  const context = useContext(HospitalAuthContext);

  if (!context) {
    throw new Error("useHospitalAuth must be used inside HospitalAuthProvider");
  }

  return context;
}
