import { AdminLayout } from "@/components/AdminLayout";
import { useGetAdminStats } from "@workspace/api-client-react";
import { Users, Activity, MessageSquare, Heart } from "lucide-react";

export default function AdminDashboard() {
  const { data: stats, isLoading, error } = useGetAdminStats();

  if (isLoading) return <AdminLayout><div className="p-8">Loading...</div></AdminLayout>;
  if (error || !stats) return <AdminLayout><div className="p-8 text-red-500">Error loading stats. Note: Are you an admin?</div></AdminLayout>;

  return (
    <AdminLayout>
      <div className="space-y-8 font-sans">
        <div className="bg-card border-4 border-primary p-6 shadow-[4px_4px_0px_0px_theme(colors.primary.DEFAULT)]">
          <h2 className="text-4xl font-black uppercase tracking-tight aurora-text">Dashboard</h2>
          <p className="text-muted-foreground font-bold mt-2 text-lg">Overview of website activity and statistics.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Total Users" value={stats.totalUsers} icon={Users} color="bg-primary text-primary-foreground border-primary shadow-[4px_4px_0px_0px_theme(colors.primary.DEFAULT)]" />
          <StatCard title="Total Matches" value={stats.totalMatches} icon={Heart} color="bg-secondary text-secondary-foreground border-secondary shadow-[4px_4px_0px_0px_theme(colors.secondary.DEFAULT)]" />
          <StatCard title="Total Messages" value={stats.totalMessages} icon={MessageSquare} color="bg-accent text-accent-foreground border-accent shadow-[4px_4px_0px_0px_theme(colors.accent.DEFAULT)]" />
          <StatCard title="Visits (24h)" value={stats.recentVisits} icon={Activity} color="bg-primary text-primary-foreground border-primary shadow-[4px_4px_0px_0px_theme(colors.primary.DEFAULT)]" />
        </div>
      </div>
    </AdminLayout>
  );
}

function StatCard({ title, value, icon: Icon, color }: any) {
  // Extract border and shadow colors from the 'color' string by using it in the wrapper
  return (
    <div className={`bg-card border-4 ${color.split(' ').filter((c: string) => c.startsWith('border') || c.startsWith('shadow')).join(' ')} p-0 flex items-stretch hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_var(--tw-shadow-color)] transition-all rounded-none`} style={{ '--tw-shadow-color': 'inherit' } as any}>
      <div className={`p-6 border-r-4 ${color.split(' ').find((c: string) => c.startsWith('border'))} flex items-center justify-center ${color.split(' ').find((c: string) => c.startsWith('bg'))} ${color.split(' ').find((c: string) => c.startsWith('text'))}`}>
        <Icon className="w-8 h-8" strokeWidth={3} />
      </div>
      <div className="p-4 flex flex-col justify-center flex-1">
        <p className="text-muted-foreground text-sm font-bold uppercase tracking-wider">{title}</p>
        <h3 className="text-4xl font-black mt-1 text-foreground">{value}</h3>
      </div>
    </div>
  );
}
