import { useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function SessionTracker() {
  useEffect(() => {
    const createAppSession = async () => {
      // Get the logged-in user (if any)
      const {
        data: { user },
        error: userError
      } = await supabase.auth.getUser();

      if (userError) {
        console.error("Error getting user:", userError.message);
      }

      // Insert a new session row
      const { data, error } = await supabase
        .from("app_sessions")
        .insert({
          user_id: user?.id ?? null, // allow null for guests
        });

      if (error) {
        console.error("Session insert error:", error.message);
      } else {
        console.log("App session created:", data);
      }
    };

    createAppSession();
  }, []);

  return null; // This component does not render anything
}
