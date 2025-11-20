
const LoadingSpinner = () => {
  return (
    <div className="flex flex-col justify-center items-center min-h-[70vh] bg-base-100 fade-in">
      <span className="loading loading-ring loading-lg text-primary scale-125"></span>
      <p className="mt-3 text-gray-500 font-medium tracking-wide animate-pulse">
        Please wait, loading content...
      </p>
    </div>
  );
};

export default LoadingSpinner;
