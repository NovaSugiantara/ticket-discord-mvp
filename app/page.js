
import TicketForm from '@/components/TicketForm';
import { DiscordAuthButton } from '@/components/DiscordAuthButton';
import { getUser } from '@/app/actions/auth';

export default async function Home() {
  const user = await getUser();

  return (
    <main className="min-h-screen relative flex flex-col">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1672928226429-0a77ce2084be?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwzfHxzb2Z0JTIwYmx1ZSUyMGdyYWRpZW50fGVufDB8fHx8MTc2NjczNDEyMHww&ixlib=rb-4.1.0&q=85')`,
        }}
      >
        <div className="absolute inset-0 bg-white/30 backdrop-blur-[2px]"></div>
      </div>

      {/* Header with Auth */}
      <header className="relative z-20 w-full p-4 flex justify-end">
        <DiscordAuthButton user={user} />
      </header>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-md mx-auto flex-1 flex flex-col justify-center p-4">
        <div className="mb-8 text-center space-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">
            Support Center
          </h1>
          <p className="text-slate-600 font-medium">
            We're here to help. Select a category below.
          </p>
        </div>
        
        <TicketForm user={user} />
        
        <div className="mt-8 text-center text-sm text-slate-500">
          <p>Powered by Next.js, Supabase & Discord</p>
        </div>
      </div>
    </main>
  );
}
