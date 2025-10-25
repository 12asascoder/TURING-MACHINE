import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { 
  Brain, 
  Play, 
  Settings, 
  BarChart3, 
  HelpCircle,
  Github,
  Zap
} from 'lucide-react';

interface HeaderProps {
  className?: string;
}

export default function Header({ className = '' }: HeaderProps) {
  const router = useRouter();

    const navigation = [
      { name: 'Simulator', href: '/', icon: Play },
      { name: 'Problem Solver', href: '/problem-solver', icon: Brain },
      { name: 'Designer', href: '/designer', icon: Settings },
      { name: 'Analytics', href: '/analytics', icon: BarChart3 },
      { name: 'Help', href: '/help', icon: HelpCircle },
    ];

  return (
    <header className={`bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                TuringMind
              </span>
            </Link>
            <div className="hidden sm:flex items-center space-x-1 text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
              <Zap className="w-3 h-3" />
              <span>AI-Powered</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-1">
            {navigation.map((item) => {
              const isActive = router.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            <a
              href="https://github.com/turingmind/turingmind"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            
            <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-sm hover:shadow-md">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
