import React from "react";
import { useParams } from "react-router-dom";

const UniversityDetails = () => {
  const { slug } = useParams();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-blue-700 mb-2">University Page</h1>
      <p className="text-lg">You selected: <strong>{slug.replaceAll("-", " ")}</strong></p>
    </div>
  );
};

export default UniversityDetails;
