import { AdminLayout } from "@/components/AdminLayout";
import { useGetAdminChats } from "@workspace/api-client-react";

export default function AdminChats() {
  const { data: chats, isLoading } = useGetAdminChats();

  return (
    <AdminLayout>
      <div className="font-sans">
        <div className="bg-card border-4 border-accent p-6 shadow-[4px_4px_0px_0px_theme(colors.accent.DEFAULT)] mb-8">
          <h2 className="text-4xl font-black uppercase tracking-tight aurora-text">Active Chats & Matches</h2>
        </div>
        
        {isLoading ? (
          <div className="text-2xl font-black uppercase text-foreground">Loading chats...</div>
        ) : (
          <div className="bg-card border-4 border-primary shadow-[8px_8px_0px_0px_theme(colors.primary.DEFAULT)] overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-card border-b-4 border-primary text-primary-foreground font-black uppercase tracking-widest text-sm">
                <tr>
                  <th className="p-4 border-r-4 border-primary">Match ID</th>
                  <th className="p-4 border-r-4 border-primary">Matched At</th>
                  <th className="p-4 border-r-4 border-primary">Last Message</th>
                  <th className="p-4 border-r-4 border-primary">Last Message At</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody className="text-base text-foreground font-bold">
                {Array.isArray(chats) && chats.map((chat: any) => (
                  <tr key={chat.id} className="border-b-4 border-primary last:border-b-0 hover:bg-primary/10 transition-colors">
                    <td className="p-4 border-r-4 border-primary">{chat.id}</td>
                    <td className="p-4 border-r-4 border-primary">{new Date(chat.matchedAt).toLocaleString()}</td>
                    <td className="p-4 border-r-4 border-primary max-w-xs truncate">
                      {chat.lastMessage || <span className="italic text-muted-foreground uppercase tracking-wide text-xs">No messages yet</span>}
                    </td>
                    <td className="p-4 border-r-4 border-primary">
                      {chat.lastMessageAt ? new Date(chat.lastMessageAt).toLocaleString() : '-'}
                    </td>
                    <td className="p-4">
                      <button className="inline-block px-4 py-2 border-2 border-secondary bg-secondary text-secondary-foreground shadow-[2px_2px_0px_0px_theme(colors.primary.DEFAULT)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] text-xs font-black uppercase tracking-wide transition-all">
                        View Chat
                      </button>
                    </td>
                  </tr>
                ))}
                {(!Array.isArray(chats) || chats.length === 0) && (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-muted-foreground font-black uppercase tracking-widest">
                      No matches or chats yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
