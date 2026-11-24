import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "My Profile — 321 Chess Academy" },
      { name: "description", content: "Manage your chess academy profile." },
    ],
  }),
  component: ProfilePage,
});

type Profile = {
  display_name: string | null;
  avatar_url: string | null;
  country: string | null;
  chess_rating: number | null;
};

function ProfilePage() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile>({
    display_name: "",
    avatar_url: "",
    country: "",
    chess_rating: null,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) navigate({ to: "/login" });
  }, [authLoading, user, navigate]);

  useEffect(() => {
    if (!user) return;
    supabase
      .from("profiles")
      .select("display_name, avatar_url, country, chess_rating")
      .eq("user_id", user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (data) setProfile(data);
        setLoading(false);
      });
  }, [user]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    const { error } = await supabase
      .from("profiles")
      .upsert(
        {
          user_id: user.id,
          display_name: profile.display_name,
          avatar_url: profile.avatar_url,
          country: profile.country,
          chess_rating: profile.chess_rating,
        },
        { onConflict: "user_id" }
      );
    setSaving(false);
    if (error) toast.error(error.message);
    else toast.success("Profile saved");
  }

  if (authLoading || loading) {
    return <main className="min-h-screen flex items-center justify-center text-muted-foreground">Loading…</main>;
  }

  const initials = (profile.display_name || user?.email || "?").slice(0, 2).toUpperCase();

  return (
    <main className="min-h-screen px-4 py-24 bg-background">
      <div className="mx-auto max-w-2xl">
        <Link to="/" className="text-xs text-muted-foreground hover:text-foreground">← Back to site</Link>
        <div className="mt-6 glass-strong rounded-2xl p-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary to-[color:var(--glow)] flex items-center justify-center text-primary-foreground font-display font-bold text-xl glow-ring overflow-hidden">
              {profile.avatar_url ? (
                <img src={profile.avatar_url} alt="" className="h-full w-full object-cover" />
              ) : initials}
            </div>
            <div>
              <h1 className="font-display text-2xl font-semibold">My Profile</h1>
              <p className="text-sm text-muted-foreground">{user?.email}</p>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <Field label="Display name">
              <input
                type="text"
                value={profile.display_name ?? ""}
                onChange={(e) => setProfile({ ...profile, display_name: e.target.value })}
                className="input"
              />
            </Field>
            <Field label="Avatar URL">
              <input
                type="url"
                placeholder="https://…"
                value={profile.avatar_url ?? ""}
                onChange={(e) => setProfile({ ...profile, avatar_url: e.target.value })}
                className="input"
              />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Country">
                <input
                  type="text"
                  placeholder="e.g. India"
                  value={profile.country ?? ""}
                  onChange={(e) => setProfile({ ...profile, country: e.target.value })}
                  className="input"
                />
              </Field>
              <Field label="Chess rating">
                <input
                  type="number"
                  placeholder="1200"
                  value={profile.chess_rating ?? ""}
                  onChange={(e) =>
                    setProfile({ ...profile, chess_rating: e.target.value ? Number(e.target.value) : null })
                  }
                  className="input"
                />
              </Field>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground glow-ring disabled:opacity-50"
              >
                {saving ? "Saving…" : "Save changes"}
              </button>
              <button
                type="button"
                onClick={async () => {
                  await supabase.auth.signOut();
                  navigate({ to: "/" });
                }}
                className="rounded-full border border-white/10 px-6 py-2.5 text-sm hover:bg-white/5"
              >
                Sign out
              </button>
            </div>
          </form>
        </div>
      </div>

      <style>{`
        .input {
          width: 100%;
          border-radius: 0.5rem;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          padding: 0.75rem 1rem;
          font-size: 0.875rem;
          color: inherit;
        }
        .input:focus { outline: none; box-shadow: 0 0 0 2px hsl(var(--primary)); }
      `}</style>
    </main>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5">{label}</span>
      {children}
    </label>
  );
}
