import clsx from "clsx";

const Bg = () => {
  const containerClasses = clsx(
    "absolute inset-0 -z-10 h-full w-full bg-white",
    "bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)]",
    "bg-[size:6rem_4rem]",
  );

  const overlayClasses = clsx(
    "absolute inset-0",
    "bg-[radial-gradient(circle_800px_at_100%_200px,#d5c5ff,transparent)]",
  );
  
  return (
    <div className={containerClasses}>
      <div className={overlayClasses}></div>
    </div>
  );
};

export default Bg;
