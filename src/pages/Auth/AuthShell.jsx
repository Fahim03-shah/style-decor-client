import { motion } from "framer-motion";

const AuthShell = ({ title, subtitle, children, image }) => (
  <div className="container-x grid min-h-[calc(100vh-4rem)] items-center gap-10 py-12 lg:grid-cols-2">
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="relative hidden h-[560px] overflow-hidden rounded-3xl lg:block"
    >
      <img src={image} alt="" className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-neutral/80 to-transparent" />
      <div className="absolute bottom-8 left-8 right-8 text-neutral-content">
        <p className="font-display text-3xl">“Good decor makes a room feel like a celebration.”</p>
        <p className="mt-2 text-sm text-neutral-content/70">The StyleDecor team</p>
      </div>
    </motion.div>
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mx-auto w-full max-w-md">
      <h1 className="text-3xl font-semibold md:text-4xl">{title}</h1>
      <p className="mt-2 text-base-content/70">{subtitle}</p>
      <div className="mt-8">{children}</div>
    </motion.div>
  </div>
);

export default AuthShell;
