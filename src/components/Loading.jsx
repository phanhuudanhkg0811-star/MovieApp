const Loading = () => {
  return (
    <div className="flex h-40 items-center justify-center absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%]">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-900 border-t-slate-200"></div>
    </div>
  );
};
export default Loading;
