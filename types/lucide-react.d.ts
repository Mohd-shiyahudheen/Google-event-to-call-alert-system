declare module 'lucide-react' {
  import { ComponentType, SVGProps } from 'react';

  export interface LucideProps extends SVGProps<SVGSVGElement> {
    size?: string | number;
    color?: string;
    strokeWidth?: string | number;
  }

  export const Calendar: ComponentType<LucideProps>;
  export const Phone: ComponentType<LucideProps>;
  export const PhoneCall: ComponentType<LucideProps>;
  export const Settings: ComponentType<LucideProps>;
  export const LogOut: ComponentType<LucideProps>;
  export const RefreshCw: ComponentType<LucideProps>;
  export const Timer: ComponentType<LucideProps>;
  export const Shield: ComponentType<LucideProps>;
}
