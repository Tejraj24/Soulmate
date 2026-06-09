import { AdminLayout } from "@/components/AdminLayout";
import { useGetAdminUsers } from "@workspace/api-client-react";

export default function AdminUsers() {
  const { data: users, isLoading } = useGetAdminUsers();

  return (
    <AdminLayout>
      <div className="font-sans">
        <div className="bg-card border-4 border-secondary p-6 shadow-[4px_4px_0px_0px_theme(colors.secondary.DEFAULT)] mb-8">
          <h2 className="text-4xl font-black uppercase tracking-tight aurora-text">Registered Users</h2>
        </div>
        
        {isLoading ? (
          <div className="text-2xl font-black uppercase text-foreground">Loading users...</div>
        ) : (
          <div className="bg-card border-4 border-accent shadow-[8px_8px_0px_0px_theme(colors.accent.DEFAULT)] overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-card border-b-4 border-accent text-accent-foreground font-black uppercase tracking-widest text-sm">
                <tr>
                  <th className="p-4 border-r-4 border-accent">ID</th>
                  <th className="p-4 border-r-4 border-accent">Name</th>
                  <th className="p-4 border-r-4 border-accent">Age / Gender</th>
                  <th className="p-4 border-r-4 border-accent">Joined</th>
                  <th className="p-4 border-r-4 border-accent">Last Active</th>
                  <th className="p-4">Verified</th>
                </tr>
              </thead>
              <tbody className="text-base text-foreground font-bold">
                {Array.isArray(users) && users.map((user: any) => (
                  <tr key={user.id} className="border-b-4 border-accent last:border-b-0 hover:bg-accent/10 transition-colors">
                    <td className="p-4 border-r-4 border-accent">{user.id}</td>
                    <td className="p-4 border-r-4 border-accent">{user.displayName}</td>
                    <td className="p-4 border-r-4 border-accent">{user.age} • <span className="uppercase">{user.gender}</span></td>
                    <td className="p-4 border-r-4 border-accent">{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td className="p-4 border-r-4 border-accent">{user.lastActiveAt ? new Date(user.lastActiveAt).toLocaleString() : 'Never'}</td>
                    <td className="p-4">
                      {user.verified ? (
                        <span className="inline-block px-3 py-1 border-2 border-primary bg-primary text-primary-foreground shadow-[2px_2px_0px_0px_theme(colors.primary.DEFAULT)] text-xs font-black uppercase tracking-wide">Yes</span>
                      ) : (
                        <span className="inline-block px-3 py-1 border-2 border-muted bg-muted text-muted-foreground shadow-[2px_2px_0px_0px_theme(colors.muted.foreground)] text-xs font-black uppercase tracking-wide">No</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
