export const AuthDivider = ({ text = 'Or continue with' }: { text?: string }) => (
  <div className="relative">
    <div className="absolute inset-0 flex items-center">
      <div className="w-full border-t border-slate-200 dark:border-white/10" />
    </div>
    <div className="relative flex justify-center text-xs uppercase">
      <span className="bg-white/80 dark:bg-slate-900/80 px-2 text-slate-500 dark:text-slate-400 backdrop-blur-sm">
        {text}
      </span>
    </div>
  </div>
);