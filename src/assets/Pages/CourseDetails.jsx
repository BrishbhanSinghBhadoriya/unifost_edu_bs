// CourseDetails.jsx
import { useParams } from "react-router-dom";

const CourseDetails = () => {
  const { slug } = useParams();
  return <h1 className="p-6 text-xl font-bold">Course: {slug.replaceAll('-', ' ')}</h1>;
};

export default CourseDetails;
