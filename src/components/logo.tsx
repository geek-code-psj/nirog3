import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const Logo = ({ className }: { className?: string }) => {
  return (
    <Link
      href="/"
      className={cn(
        'flex items-center transition-transform hover:scale-105',
        className
      )}
      aria-label="Nirog - Back to Homepage"
    >
      <div className="relative w-[100px] h-[33px] md:w-[150px] md:h-[50px]">
        <Image 
          src='/nirog-logo.svg' 
          alt='Nirog – Healthy Life Logo'
          fill
          className="object-contain"
          priority
        />
      </div>
    </Link>
  );
};

export default Logo;
