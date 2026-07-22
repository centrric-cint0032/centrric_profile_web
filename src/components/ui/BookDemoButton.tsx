import { ArrowRight } from 'lucide-react';
import { useModal } from '../../hooks/useModal';
import { Button } from './Button';

interface BookDemoButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showIcon?: boolean;
}

export function BookDemoButton({ 
  variant = 'primary', 
  size = 'md', 
  className = '',
  showIcon = true
}: BookDemoButtonProps) {
  const { openModal } = useModal();

  return (
    <Button 
      variant={variant} 
      size={size} 
      className={className} 
      onClick={openModal}
    >
      Book a Free Demo
      {showIcon && (
        <span className='pl-2'>
          <ArrowRight size={size === 'sm' ? 15 : 20} className="transform group-hover:translate-x-1 transition-transform" />
        </span>
      )}
    </Button>
  );
}
