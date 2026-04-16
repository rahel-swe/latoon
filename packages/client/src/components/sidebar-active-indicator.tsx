import { motion } from 'framer-motion';

const SidebarActiveIndicator = ({ isActive }: { isActive: boolean }) => {
   if (!isActive) return null;

   return (
      <motion.span
         layoutId="sidebar-indicator"
         className="absolute left-1/2 -translate-x-1/2 -bottom-2.5 size-10 rounded-full bg-primary -z-10"
         transition={{
            type: 'spring',
            stiffness: 700,
            damping: 35,
         }}
      />
   );
};

export default SidebarActiveIndicator;
