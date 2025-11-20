import { Link } from "react-router";
import ErrorImage from '../../assets/App-Error.png'

const ErrorPage = () => {
  return (
    <div className="flex flex-col justify-center items-center min-h-[80vh] text-center px-6">
      <img
        src={ErrorImage}
        alt="No Results Found"
        className="w-40 mb-6 animate-bounce"
      />
      <h1 className="text-3xl font-bold text-primary mb-3">
        Oops! No Apps Found 😢
      </h1>
      <p className="text-gray-600 mb-6">
        We couldn’t find any apps matching your search.  
        Try using a different keyword or browse all apps again.
      </p>
      <Link to="/" className="btn btn-primary">
        Back to Go Home
      </Link>
    </div>
  );
};

export default ErrorPage;
