// import { createContext, useContext, useEffect, useState, ReactNode, useRef } from 'react';
// import { User, Session } from '@supabase/supabase-js';
// import { supabase, UserProfile } from '../lib/supabaseClient';

// // ============================================
// // TYPES
// // ============================================

// interface AuthContextType {
//   user: User | null;
//   profile: UserProfile | null;
//   session: Session | null;
//   sessionId: string | null;
//   loading: boolean;
//   signIn: (email: string, password: string, role: 'admin' | 'teacher' | 'student') => Promise<void>;
//   signOut: () => Promise<void>;
//   updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
//   refreshProfile: () => Promise<void>;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// // ============================================
// // UTILITY FUNCTIONS
// // ============================================

// function getDeviceInfo(): string {
//   const ua = navigator.userAgent;
//   let browser = "Unknown";
//   let os = "Unknown";

//   // Detect browser
//   if (ua.indexOf("Firefox") > -1) browser = "Firefox";
//   else if (ua.indexOf("Opera") > -1 || ua.indexOf("OPR") > -1) browser = "Opera";
//   else if (ua.indexOf("Trident") > -1) browser = "IE";
//   else if (ua.indexOf("Edge") > -1) browser = "Edge";
//   else if (ua.indexOf("Chrome") > -1) browser = "Chrome";
//   else if (ua.indexOf("Safari") > -1) browser = "Safari";

//   // Detect OS
//   if (ua.indexOf("Win") > -1) os = "Windows";
//   else if (ua.indexOf("Mac") > -1) os = "MacOS";
//   else if (ua.indexOf("Linux") > -1) os = "Linux";
//   else if (ua.indexOf("Android") > -1) os = "Android";
//   else if (ua.indexOf("iOS") > -1) os = "iOS";

//   return `${browser} on ${os}`;
// }

// async function getClientIp(): Promise<string | null> {
//   try {
//     const res = await fetch("https://api.ipify.org?format=json");
//     const json = await res.json();
//     return json.ip as string;
//   } catch {
//     return null;
//   }
// }

// // ============================================
// // SESSION STORAGE KEYS
// // ============================================
// const SESSION_ID_KEY = 'nafeesathul_session_id';

// // ============================================
// // AUTH PROVIDER
// // ============================================

// export function AuthProvider({ children }: { children: ReactNode }) {
//   const [user, setUser] = useState<User | null>(null);
//   const [profile, setProfile] = useState<UserProfile | null>(null);
//   const [session, setSession] = useState<Session | null>(null);
//   const [sessionId, setSessionId] = useState<string | null>(null);
//   const [loading, setLoading] = useState(true);
  
//   // Ref to store heartbeat interval
//   const heartbeatIntervalRef = useRef<NodeJS.Timeout | null>(null);

//   // ============================================
//   // FETCH USER PROFILE
//   // ============================================
//   const fetchProfile = async (userId: string): Promise<UserProfile | null> => {
//     try {
//       console.log('[Auth] Fetching profile for user:', userId);
      
//       const { data, error } = await supabase
//         .from('user_profiles')
//         .select('*')
//         .eq('id', userId)
//         .single();

//       if (error) {
//         console.error('[Auth] Profile fetch error:', error);
//         return null;
//       }
      
//       console.log('[Auth] ✓ Profile fetched:', data.role);
//       return data;
//     } catch (error) {
//       console.error('[Auth] Profile fetch exception:', error);
//       return null;
//     }
//   };

//   // ============================================
//   // CREATE SESSION RECORD
//   // ============================================
//   const createSessionRecord = async (userId: string): Promise<string | null> => {
//     try {
//       const deviceInfo = getDeviceInfo();
//       const ipAddress = await getClientIp();
      
//       console.log('[Auth] Creating session record...');
      
//       // Delete any existing session from this device first
//       await supabase
//         .from('active_sessions')
//         .delete()
//         .eq('user_id', userId)
//         .eq('device_info', deviceInfo);
      
//       // Create new session
//       const { data, error } = await supabase
//         .from('active_sessions')
//         .insert({
//           user_id: userId,
//           device_info: deviceInfo,
//           ip_address: ipAddress,
//           user_agent: navigator.userAgent,
//           browser: deviceInfo.split(' on ')[0],
//           os: deviceInfo.split(' on ')[1],
//           expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() // 7 days
//         })
//         .select()
//         .single();

//       if (error) {
//         console.error('[Auth] Session creation error:', error);
//         return null;
//       }

//       console.log('[Auth] ✓ Session created:', data.id);
//       return data.id;
//     } catch (error) {
//       console.error('[Auth] Session creation exception:', error);
//       return null;
//     }
//   };

//   // ============================================
//   // VERIFY SESSION
//   // ============================================
//   const verifySession = async (sessionIdToVerify: string): Promise<{ valid: boolean; profile?: UserProfile }> => {
//     try {
//       console.log('[Auth] Verifying session:', sessionIdToVerify);
      
//       // Query the session
//       const { data: sessionData, error: sessionError } = await supabase
//         .from('active_sessions')
//         .select('*')
//         .eq('id', sessionIdToVerify)
//         .eq('is_active', true)
//         .single();

//       if (sessionError || !sessionData) {
//         console.log('[Auth] ✗ Session not found or inactive');
//         return { valid: false };
//       }

//       // Check if expired
//       if (new Date(sessionData.expires_at) < new Date()) {
//         console.log('[Auth] ✗ Session expired');
//         await supabase.from('active_sessions').delete().eq('id', sessionIdToVerify);
//         return { valid: false };
//       }

//       // Fetch user profile
//       const profileData = await fetchProfile(sessionData.user_id);
      
//       if (!profileData) {
//         console.log('[Auth] ✗ Profile not found');
//         await supabase.from('active_sessions').delete().eq('id', sessionIdToVerify);
//         return { valid: false };
//       }

//       // Update last_seen
//       await supabase
//         .from('active_sessions')
//         .update({ last_seen: new Date().toISOString() })
//         .eq('id', sessionIdToVerify);

//       console.log('[Auth] ✓ Session valid');
//       return { valid: true, profile: profileData };
      
//     } catch (error) {
//       console.error('[Auth] Session verification error:', error);
//       return { valid: false };
//     }
//   };

//   // ============================================
//   // HEARTBEAT - Update last_seen every 5 minutes
//   // ============================================
//   const startHeartbeat = (sessionIdForHeartbeat: string) => {
//     // Clear any existing heartbeat
//     if (heartbeatIntervalRef.current) {
//       clearInterval(heartbeatIntervalRef.current);
//     }

//     console.log('[Auth] Starting heartbeat for session:', sessionIdForHeartbeat);

//     heartbeatIntervalRef.current = setInterval(async () => {
//       try {
//         console.log('[Auth] Heartbeat ping...');
        
//         const { data, error } = await supabase
//           .from('active_sessions')
//           .update({ last_seen: new Date().toISOString() })
//           .eq('id', sessionIdForHeartbeat)
//           .select()
//           .single();

//         if (error || !data) {
//           console.log('[Auth] ✗ Heartbeat failed - session deleted or inactive');
//           // Session was deleted (admin killed it or user logged out elsewhere)
//           stopHeartbeat();
//           await handleInvalidSession();
//         } else {
//           console.log('[Auth] ✓ Heartbeat successful');
//         }
//       } catch (error) {
//         console.error('[Auth] Heartbeat error:', error);
//       }
//     }, 5 * 60 * 1000); // Every 5 minutes
//   };

//   const stopHeartbeat = () => {
//     if (heartbeatIntervalRef.current) {
//       clearInterval(heartbeatIntervalRef.current);
//       heartbeatIntervalRef.current = null;
//       console.log('[Auth] Heartbeat stopped');
//     }
//   };

//   // ============================================
//   // HANDLE INVALID SESSION
//   // ============================================
//   const handleInvalidSession = async () => {
//     console.log('[Auth] Handling invalid session - logging out');
    
//     // Clear local state
//     setUser(null);
//     setProfile(null);
//     setSession(null);
//     setSessionId(null);
    
//     // Clear stored session ID
//     localStorage.removeItem(SESSION_ID_KEY);
    
//     // Sign out from Supabase
//     await supabase.auth.signOut();
    
//     // Stop heartbeat
//     stopHeartbeat();
    
//     // Redirect to login
//     window.location.href = '/login';
//   };

//   // ============================================
//   // INITIALIZE AUTH - Runs once on app load
//   // ============================================
//   useEffect(() => {
//     let isMounted = true;

//     async function initAuth() {
//       try {
//         console.log('[Auth] ===== Initializing Auth =====');
//         setLoading(true);

//         // Step 1: Check if we have a stored session ID
//         const storedSessionId = localStorage.getItem(SESSION_ID_KEY);
        
//         if (!storedSessionId) {
//           console.log('[Auth] No stored session ID found');
//           if (isMounted) {
//             setLoading(false);
//           }
//           return;
//         }

//         console.log('[Auth] Found stored session ID:', storedSessionId);

//         // Step 2: Verify session with database
//         const verification = await verifySession(storedSessionId);

//         if (!isMounted) return;

//         if (!verification.valid || !verification.profile) {
//           console.log('[Auth] Session validation failed');
//           localStorage.removeItem(SESSION_ID_KEY);
//           setLoading(false);
//           return;
//         }

//         // Step 3: Get Supabase auth session
//         const { data: { session: supabaseSession }, error } = await supabase.auth.getSession();

//         if (error || !supabaseSession) {
//           console.log('[Auth] No Supabase session found');
//           localStorage.removeItem(SESSION_ID_KEY);
//           if (isMounted) {
//             setLoading(false);
//           }
//           return;
//         }

//         // Step 4: Set state
//         if (isMounted) {
//           setUser(supabaseSession.user);
//           setSession(supabaseSession);
//           setProfile(verification.profile);
//           setSessionId(storedSessionId);
          
//           // Start heartbeat
//           startHeartbeat(storedSessionId);
          
//           console.log('[Auth] ✓ Session restored successfully');
//         }

//       } catch (error) {
//         console.error('[Auth] Init error:', error);
//         if (isMounted) {
//           localStorage.removeItem(SESSION_ID_KEY);
//         }
//       } finally {
//         if (isMounted) {
//           setLoading(false);
//           console.log('[Auth] ===== Auth Initialized =====');
//         }
//       }
//     }

//     initAuth();

//     // Cleanup
//     return () => {
//       isMounted = false;
//       stopHeartbeat();
//     };
//   }, []);

//   // ============================================
//   // SIGN IN
//   // ============================================
//   const signIn = async (email: string, password: string, role: 'admin' | 'teacher' | 'student') => {
//     try {
//       setLoading(true);
//       console.log(`[Auth] Signing in as ${role}:`, email);

//       // Step 1: Authenticate with Supabase
//       const { data, error } = await supabase.auth.signInWithPassword({
//         email: email.trim(),
//         password: password,
//       });

//       if (error) throw error;
//       if (!data.user) throw new Error('Login failed');

//       console.log('[Auth] ✓ Authentication successful');

//       // Step 2: Fetch user profile
//       const userProfile = await fetchProfile(data.user.id);

//       if (!userProfile) {
//         await supabase.auth.signOut();
//         throw new Error('User profile not found. Contact administrator.');
//       }

//       // Step 3: Verify role
//       if (userProfile.role !== role) {
//         await supabase.auth.signOut();
//         throw new Error(`Invalid credentials for ${role} role`);
//       }

//       console.log('[Auth] ✓ Role verified:', userProfile.role);

//       // Step 4: Create session record in database
//       const newSessionId = await createSessionRecord(data.user.id);

//       if (!newSessionId) {
//         await supabase.auth.signOut();
//         throw new Error('Failed to create session');
//       }

//       // Step 5: Store session ID in localStorage
//       localStorage.setItem(SESSION_ID_KEY, newSessionId);

//       // Step 6: Set state
//       setUser(data.user);
//       setSession(data.session);
//       setProfile(userProfile);
//       setSessionId(newSessionId);

//       // Step 7: Start heartbeat
//       startHeartbeat(newSessionId);

//       console.log('[Auth] ✓ Sign in complete');
//     } catch (error) {
//       console.error('[Auth] Sign in error:', error);
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ============================================
//   // SIGN OUT
//   // ============================================
//   const signOut = async () => {
//     try {
//       console.log('[Auth] Signing out...');

//       // Delete session from database
//       if (sessionId) {
//         await supabase
//           .from('active_sessions')
//           .delete()
//           .eq('id', sessionId);
//       }

//       // Clear localStorage
//       localStorage.removeItem(SESSION_ID_KEY);

//       // Sign out from Supabase
//       await supabase.auth.signOut();

//       // Clear state
//       setUser(null);
//       setProfile(null);
//       setSession(null);
//       setSessionId(null);

//       // Stop heartbeat
//       stopHeartbeat();

//       console.log('[Auth] ✓ Signed out successfully');
//     } catch (error) {
//       console.error('[Auth] Sign out error:', error);
//       throw error;
//     }
//   };

//   // ============================================
//   // UPDATE PROFILE
//   // ============================================
//   const updateProfile = async (updates: Partial<UserProfile>) => {
//     if (!user) throw new Error('No user logged in');

//     try {
//       const { data, error } = await supabase
//         .from('user_profiles')
//         .update(updates)
//         .eq('id', user.id)
//         .select()
//         .single();

//       if (error) throw error;
//       setProfile(data);
//       console.log('[Auth] ✓ Profile updated');
//     } catch (error) {
//       console.error('[Auth] Update profile error:', error);
//       throw error;
//     }
//   };

//   // ============================================
//   // REFRESH PROFILE
//   // ============================================
//   const refreshProfile = async () => {
//     if (!user) return;

//     const profileData = await fetchProfile(user.id);
//     if (profileData) {
//       setProfile(profileData);
//       console.log('[Auth] ✓ Profile refreshed');
//     }
//   };

//   const value = {
//     user,
//     profile,
//     session,
//     sessionId,
//     loading,
//     signIn,
//     signOut,
//     updateProfile,
//     refreshProfile,
//   };

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// }

// // ============================================
// // CUSTOM HOOK
// // ============================================
// export function useAuth() {
//   const context = useContext(AuthContext);
//   if (context === undefined) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// }

// src/contexts/AuthContext.tsx

import { createContext, useContext, useEffect, useState, ReactNode, useRef } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase, UserProfile } from '../lib/supabaseClient';

// ============================================
// TYPES
// ============================================

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  session: Session | null;
  sessionId: string | null;
  loading: boolean;
  signIn: (email: string, password: string, role: 'admin' | 'teacher' | 'student') => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ============================================
// UTILITY FUNCTIONS
// ============================================

function getDeviceInfo(): string {
  const ua = navigator.userAgent;
  let browser = "Unknown";
  let os = "Unknown";

  if (ua.indexOf("Firefox") > -1) browser = "Firefox";
  else if (ua.indexOf("Opera") > -1 || ua.indexOf("OPR") > -1) browser = "Opera";
  else if (ua.indexOf("Trident") > -1) browser = "IE";
  else if (ua.indexOf("Edge") > -1) browser = "Edge";
  else if (ua.indexOf("Chrome") > -1) browser = "Chrome";
  else if (ua.indexOf("Safari") > -1) browser = "Safari";

  if (ua.indexOf("Win") > -1) os = "Windows";
  else if (ua.indexOf("Mac") > -1) os = "MacOS";
  else if (ua.indexOf("Linux") > -1) os = "Linux";
  else if (ua.indexOf("Android") > -1) os = "Android";
  else if (ua.indexOf("iOS") > -1) os = "iOS";

  return `${browser} on ${os}`;
}

async function getClientIp(): Promise<string | null> {
  try {
    const res = await fetch("https://api.ipify.org?format=json");
    const json = await res.json();
    return json.ip as string;
  } catch {
    return null;
  }
}

// ============================================
// SESSION STORAGE KEYS
// ============================================
const SESSION_ID_KEY = 'nafeesathul_session_id';

// ============================================
// AUTH PROVIDER
// ============================================

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const heartbeatIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Helper to add cache-busting to avatar_url
  const withAvatarCacheBust = (p: UserProfile | null): UserProfile | null => {
    if (!p || !p.avatar_url) return p;
    return {
      ...p,
      avatar_url: `${p.avatar_url}?t=${Date.now()}`, // <<< only change
    };
  };

  // ============================================
  // FETCH USER PROFILE
  // ============================================
  const fetchProfile = async (userId: string): Promise<UserProfile | null> => {
    try {
      console.log('[Auth] Fetching profile for user:', userId);

      const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) {
        console.error('[Auth] Profile fetch error:', error);
        return null;
      }

      console.log('[Auth] ✓ Profile fetched:', data.role);

      // add cache-busting before returning
      return withAvatarCacheBust(data as UserProfile); // <<< only change
    } catch (error) {
      console.error('[Auth] Profile fetch exception:', error);
      return null;
    }
  };

  // ============================================
  // CREATE SESSION RECORD
  // ============================================
  const createSessionRecord = async (userId: string): Promise<string | null> => {
    try {
      const deviceInfo = getDeviceInfo();
      const ipAddress = await getClientIp();

      console.log('[Auth] Creating session record...');

      await supabase
        .from('active_sessions')
        .delete()
        .eq('user_id', userId)
        .eq('device_info', deviceInfo);

      const { data, error } = await supabase
        .from('active_sessions')
        .insert({
          user_id: userId,
          device_info: deviceInfo,
          ip_address: ipAddress,
          user_agent: navigator.userAgent,
          browser: deviceInfo.split(' on ')[0],
          os: deviceInfo.split(' on ')[1],
          expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
        })
        .select()
        .single();

      if (error) {
        console.error('[Auth] Session creation error:', error);
        return null;
      }

      console.log('[Auth] ✓ Session created:', data.id);
      return data.id;
    } catch (error) {
      console.error('[Auth] Session creation exception:', error);
      return null;
    }
  };

  // ============================================
  // VERIFY SESSION
  // ============================================
  const verifySession = async (sessionIdToVerify: string): Promise<{ valid: boolean; profile?: UserProfile }> => {
    try {
      console.log('[Auth] Verifying session:', sessionIdToVerify);

      const { data: sessionData, error: sessionError } = await supabase
        .from('active_sessions')
        .select('*')
        .eq('id', sessionIdToVerify)
        .eq('is_active', true)
        .single();

      if (sessionError || !sessionData) {
        console.log('[Auth] ✗ Session not found or inactive');
        return { valid: false };
      }

      if (new Date(sessionData.expires_at) < new Date()) {
        console.log('[Auth] ✗ Session expired');
        await supabase.from('active_sessions').delete().eq('id', sessionIdToVerify);
        return { valid: false };
      }

      const profileData = await fetchProfile(sessionData.user_id);

      if (!profileData) {
        console.log('[Auth] ✗ Profile not found');
        await supabase.from('active_sessions').delete().eq('id', sessionIdToVerify);
        return { valid: false };
      }

      await supabase
        .from('active_sessions')
        .update({ last_seen: new Date().toISOString() })
        .eq('id', sessionIdToVerify);

      console.log('[Auth] ✓ Session valid');
      return { valid: true, profile: profileData };

    } catch (error) {
      console.error('[Auth] Session verification error:', error);
      return { valid: false };
    }
  };

  // ============================================
  // HEARTBEAT
  // ============================================
  const startHeartbeat = (sessionIdForHeartbeat: string) => {
    if (heartbeatIntervalRef.current) {
      clearInterval(heartbeatIntervalRef.current);
    }

    console.log('[Auth] Starting heartbeat for session:', sessionIdForHeartbeat);

    heartbeatIntervalRef.current = setInterval(async () => {
      try {
        console.log('[Auth] Heartbeat ping...');

        const { data, error } = await supabase
          .from('active_sessions')
          .update({ last_seen: new Date().toISOString() })
          .eq('id', sessionIdForHeartbeat)
          .select()
          .single();

        if (error || !data) {
          console.log('[Auth] ✗ Heartbeat failed - session deleted or inactive');
          stopHeartbeat();
          await handleInvalidSession();
        } else {
          console.log('[Auth] ✓ Heartbeat successful');
        }
      } catch (error) {
        console.error('[Auth] Heartbeat error:', error);
      }
    }, 5 * 60 * 1000);
  };

  const stopHeartbeat = () => {
    if (heartbeatIntervalRef.current) {
      clearInterval(heartbeatIntervalRef.current);
      heartbeatIntervalRef.current = null;
      console.log('[Auth] Heartbeat stopped');
    }
  };

  // ============================================
  // HANDLE INVALID SESSION
  // ============================================
  const handleInvalidSession = async () => {
    console.log('[Auth] Handling invalid session - logging out');

    setUser(null);
    setProfile(null);
    setSession(null);
    setSessionId(null);

    localStorage.removeItem(SESSION_ID_KEY);

    await supabase.auth.signOut();

    stopHeartbeat();

    window.location.href = '/login';
  };

  // ============================================
  // INITIALIZE AUTH
  // ============================================
  useEffect(() => {
    let isMounted = true;

    async function initAuth() {
      try {
        console.log('[Auth] ===== Initializing Auth =====');
        setLoading(true);

        const storedSessionId = localStorage.getItem(SESSION_ID_KEY);

        if (!storedSessionId) {
          console.log('[Auth] No stored session ID found');
          if (isMounted) {
            setLoading(false);
          }
          return;
        }

        console.log('[Auth] Found stored session ID:', storedSessionId);

        const verification = await verifySession(storedSessionId);

        if (!isMounted) return;

        if (!verification.valid || !verification.profile) {
          console.log('[Auth] Session validation failed');
          localStorage.removeItem(SESSION_ID_KEY);
          setLoading(false);
          return;
        }

        const { data: { session: supabaseSession }, error } = await supabase.auth.getSession();

        if (error || !supabaseSession) {
          console.log('[Auth] No Supabase session found');
          localStorage.removeItem(SESSION_ID_KEY);
          if (isMounted) {
            setLoading(false);
          }
          return;
        }

        if (isMounted) {
          setUser(supabaseSession.user);
          setSession(supabaseSession);
          // cache-busted profile already from verifySession/fetchProfile
          setProfile(verification.profile); // <<< unchanged but now already has ?t=
          setSessionId(storedSessionId);

          startHeartbeat(storedSessionId);

          console.log('[Auth] ✓ Session restored successfully');
        }

      } catch (error) {
        console.error('[Auth] Init error:', error);
        if (isMounted) {
          localStorage.removeItem(SESSION_ID_KEY);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
          console.log('[Auth] ===== Auth Initialized =====');
        }
      }
    }

    initAuth();

    return () => {
      isMounted = false;
      stopHeartbeat();
    };
  }, []);

  // ============================================
  // SIGN IN
  // ============================================
  const signIn = async (email: string, password: string, role: 'admin' | 'teacher' | 'student') => {
    try {
      setLoading(true);
      console.log(`[Auth] Signing in as ${role}:`, email);

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password,
      });

      if (error) throw error;
      if (!data.user) throw new Error('Login failed');

      console.log('[Auth] ✓ Authentication successful');

      const userProfile = await fetchProfile(data.user.id);

      if (!userProfile) {
        await supabase.auth.signOut();
        throw new Error('User profile not found. Contact administrator.');
      }

      if (userProfile.role !== role) {
        await supabase.auth.signOut();
        throw new Error(`Invalid credentials for ${role} role`);
      }

      console.log('[Auth] ✓ Role verified:', userProfile.role);

      const newSessionId = await createSessionRecord(data.user.id);

      if (!newSessionId) {
        await supabase.auth.signOut();
        throw new Error('Failed to create session');
      }

      localStorage.setItem(SESSION_ID_KEY, newSessionId);

      setUser(data.user);
      setSession(data.session);
      setProfile(userProfile); // already cache-busted from fetchProfile
      setSessionId(newSessionId);

      startHeartbeat(newSessionId);

      console.log('[Auth] ✓ Sign in complete');
    } catch (error) {
      console.error('[Auth] Sign in error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // SIGN OUT
  // ============================================
  const signOut = async () => {
    try {
      console.log('[Auth] Signing out...');

      if (sessionId) {
        await supabase
          .from('active_sessions')
          .delete()
          .eq('id', sessionId);
      }

      localStorage.removeItem(SESSION_ID_KEY);

      await supabase.auth.signOut();

      setUser(null);
      setProfile(null);
      setSession(null);
      setSessionId(null);

      stopHeartbeat();

      console.log('[Auth] ✓ Signed out successfully');
    } catch (error) {
      console.error('[Auth] Sign out error:', error);
      throw error;
    }
  };

  // ============================================
  // UPDATE PROFILE
  // ============================================
  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!user) throw new Error('No user logged in');

    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .update(updates)
        .eq('id', user.id)
        .select()
        .single();

      if (error) throw error;

      // cache-bust avatar_url when local state is updated
      setProfile(withAvatarCacheBust(data as UserProfile)); // <<< only change
      console.log('[Auth] ✓ Profile updated');
    } catch (error) {
      console.error('[Auth] Update profile error:', error);
      throw error;
    }
  };

  // ============================================
  // REFRESH PROFILE
  // ============================================
  const refreshProfile = async () => {
    if (!user) return;

    const profileData = await fetchProfile(user.id);
    if (profileData) {
      setProfile(profileData); // already cache-busted
      console.log('[Auth] ✓ Profile refreshed');
    }
  };

  const value = {
    user,
    profile,
    session,
    sessionId,
    loading,
    signIn,
    signOut,
    updateProfile,
    refreshProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// ============================================
// CUSTOM HOOK
// ============================================
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
