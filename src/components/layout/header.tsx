'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogOut, User as UserIcon, BookOpen, Stethoscope, HeartPulse, ShieldCheck, FileText } from 'lucide-react';

import Logo from '@/components/logo';
import LanguageSwitcher from '@/components/language-switcher';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import { useTranslation } from '@/hooks/use-translation';
import { useAuth } from '@/context/auth-context';

export default function Header() {
  const { t } = useTranslation();
  const { isAuthenticated, user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Logo />
        </div>
        
        <nav className="flex flex-1 items-center justify-between">
          <div className="md:hidden">
            <Logo />
          </div>
          <div className="flex items-center gap-1 md:gap-4">
             <Button variant="ghost" asChild>
              <Link href="/search"><Stethoscope className="md:mr-2 h-4 w-4"/> <span className="hidden md:inline">{t('findDoctor')}</span></Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/emergency"><HeartPulse className="md:mr-2 h-4 w-4"/> <span className="hidden md:inline">{t('emergency')}</span></Link>
            </Button>
             <Button variant="ghost" asChild>
              <Link href="/learn"><BookOpen className="md:mr-2 h-4 w-4"/> <span className="hidden md:inline">{t('learning')}</span></Link>
            </Button>
            {isAuthenticated && user?.role === 'patient' && (
                <Button variant="ghost" asChild>
                    <Link href="/records"><FileText className="md:mr-2 h-4 w-4"/> <span className="hidden md:inline">{t('records')}</span></Link>
                </Button>
            )}
             {isAuthenticated && user?.role === 'doctor' && (
                <Button variant="ghost" asChild>
                    <Link href="/verify/doctor"><ShieldCheck className="md:mr-2 h-4 w-4"/> <span className="hidden md:inline">{t('verifyAccount')}</span></Link>
                </Button>
            )}
          </div>

          <div className="flex items-center justify-end gap-2">
            <LanguageSwitcher />
            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={`https://api.dicebear.com/8.x/initials/svg?seed=${user.name}`} alt={user.name} />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user.name}</p>
                      <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => router.push('/dashboard')}>
                    <UserIcon className="mr-2 h-4 w-4" />
                    <span>{t('dashboard')}</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>{t('logout')}</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button asChild>
                <Link href="/auth">{t('loginSignup')}</Link>
              </Button>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
