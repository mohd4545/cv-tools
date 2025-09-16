export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gradient-to-b from-zinc-900 to-zinc-800 text-white">
      <div className="max-w-5xl w-full space-y-8">
        <h1 className="text-5xl font-bold text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
          Welcome to Next.js with Tailwind CSS v4!
        </h1>
        
        <p className="text-center text-zinc-300 text-lg">
          Get started by editing{' '}
          <code className="font-mono bg-zinc-700 px-2 py-1 rounded">app/page.tsx</code>
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="p-6 bg-zinc-800 rounded-lg border border-zinc-700 hover:border-zinc-600 transition-colors">
            <h2 className="text-xl font-semibold mb-2">Docs</h2>
            <p className="text-zinc-400">Find in-depth information about Next.js features and API.</p>
          </div>
          
          <div className="p-6 bg-zinc-800 rounded-lg border border-zinc-700 hover:border-zinc-600 transition-colors">
            <h2 className="text-xl font-semibold mb-2">Templates</h2>
            <p className="text-zinc-400">Explore starter templates for Next.js.</p>
          </div>
          
          <div className="p-6 bg-zinc-800 rounded-lg border border-zinc-700 hover:border-zinc-600 transition-colors">
            <h2 className="text-xl font-semibold mb-2">Deploy</h2>
            <p className="text-zinc-400">Instantly deploy your Next.js site to a shareable URL.</p>
          </div>
        </div>
      </div>
    </main>
  )
}